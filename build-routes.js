const fs = require('node:fs');
const path = require('node:path');

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchOsrmRoute(lonLatPairs) {
  const coordStr = lonLatPairs.map(([lon, lat]) => `${lon},${lat}`).join(';');
  const url = `https://router.project-osrm.org/route/v1/driving/${coordStr}?overview=full&geometries=geojson`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`OSRM HTTP ${res.status} for ${coordStr}`);
  }
  const data = await res.json();
  if (data.code !== 'Ok' || !data.routes || !data.routes[0]) {
    throw new Error(`OSRM error ${data.code} for ${coordStr}`);
  }
  return data.routes[0].geometry.coordinates.map(([lon, lat]) => [
    Number(lat.toFixed(5)),
    Number(lon.toFixed(5))
  ]);
}

async function fetchFootRoute(lonLatPairs) {
  const coordStr = lonLatPairs.map(([lon, lat]) => `${lon},${lat}`).join(';');
  try {
    const url = `https://routing.openstreetmap.de/routed-foot/route/v1/foot/${coordStr}?overview=full&geometries=geojson`;
    const res = await fetch(url);
    if (res.ok) {
      const data = await res.json();
      if (data.code === 'Ok' && data.routes && data.routes[0]) {
        return data.routes[0].geometry.coordinates.map(([lon, lat]) => [
          Number(lat.toFixed(5)),
          Number(lon.toFixed(5))
        ]);
      }
    }
  } catch {}
  return fetchOsrmRoute(lonLatPairs);
}

const METRO_STATIONS = [
  { id: 'm_momysh', coord: [43.21640, 76.83790], name: { kk: 'Б. Момышұлы', ru: 'Б. Момышұлы', en: 'B. Momyshuly' } },
  { id: 'm_saryarka', coord: [43.22350, 76.85800], name: { kk: 'Сарыарқа', ru: 'Сарыарка', en: 'Saryarka' } },
  { id: 'm_moskva', coord: [43.22850, 76.86850], name: { kk: 'Мәскеу', ru: 'Москва', en: 'Moskva' } },
  { id: 'm_sairan', coord: [43.23550, 76.87680], name: { kk: 'Сайран', ru: 'Сайран', en: 'Sairan' } },
  { id: 'm_alatau', coord: [43.23850, 76.89800], name: { kk: 'Алатау', ru: 'Алатау', en: 'Alatau' } },
  { id: 'm_auezov', coord: [43.24000, 76.91750], name: { kk: 'М. Әуезов театры', ru: 'Театр им. Ауэзова', en: 'Auezov Theater' } },
  { id: 'm_baikonur', coord: [43.24080, 76.92950], name: { kk: 'Байқоңыр', ru: 'Байконур', en: 'Baikonur' } },
  { id: 'm_abay', coord: [43.24220, 76.94940], name: { kk: 'Абай', ru: 'Абай', en: 'Abay' } },
  { id: 'm_almaly', coord: [43.24980, 76.94670], name: { kk: 'Алмалы', ru: 'Алмалы', en: 'Almaly' } },
  { id: 'm_zhibek', coord: [43.26190, 76.94580], name: { kk: 'Жібек Жолы (Арбат)', ru: 'Жибек Жолы (Арбат)', en: 'Zhibek Zholy (Arbat)' } },
  { id: 'm_raiymbek', coord: [43.27120, 76.94520], name: { kk: 'Райымбек батыр', ru: 'Райымбек батыра', en: 'Raiymbek Batyr' } }
];

function projectPointOnSegment(p, a, b) {
  const dx = b[1] - a[1];
  const dy = b[0] - a[0];
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) return { pt: a, distSq: (p[0] - a[0]) ** 2 + (p[1] - a[1]) ** 2 };
  let t = ((p[1] - a[1]) * dx + (p[0] - a[0]) * dy) / lenSq;
  t = Math.max(0, Math.min(1, t));
  const proj = [a[0] + t * dy, a[1] + t * dx];
  const distSq = (p[0] - proj[0]) ** 2 + (p[1] - proj[1]) ** 2;
  return { pt: [Number(proj[0].toFixed(5)), Number(proj[1].toFixed(5))], distSq };
}

function snapToPolyline(polyline, targetLatLon) {
  let bestPt = polyline[0];
  let bestDist = Infinity;
  let bestSegIdx = 0;

  for (let i = 0; i < polyline.length - 1; i++) {
    const res = projectPointOnSegment(targetLatLon, polyline[i], polyline[i + 1]);
    if (res.distSq < bestDist) {
      bestDist = res.distSq;
      bestPt = res.pt;
      bestSegIdx = i;
    }
  }
  return { coord: bestPt, segIdx: bestSegIdx };
}

function snapStops(polyline, stopDefs) {
  return stopDefs.map((s) => {
    const snapped = snapToPolyline(polyline, s.approx);
    return {
      coord: snapped.coord,
      segIdx: snapped.segIdx,
      name: s.name,
      etaMin: s.etaMin,
      isHub: Boolean(s.isHub)
    };
  });
}

function splitPolylineByFractions(coords, f1, f2) {
  const n = coords.length;
  const i1 = Math.max(2, Math.min(n - 3, Math.floor(n * f1)));
  const i2 = Math.max(i1 + 2, Math.min(n - 2, Math.floor(n * f2)));
  return [
    { role: 'upstream', coords: coords.slice(0, i1 + 1) },
    { role: 'bottleneck', coords: coords.slice(i1, i2 + 1) },
    { role: 'downstream', coords: coords.slice(i2) }
  ];
}

function splitArteryIntoSegments(coords, specs) {
  const count = specs.length;
  const n = coords.length;
  const segments = [];
  for (let i = 0; i < count; i++) {
    const startIdx = Math.floor((i * (n - 1)) / count);
    const endIdx = i === count - 1 ? n - 1 : Math.floor(((i + 1) * (n - 1)) / count);
    segments.push({
      coords: coords.slice(startIdx, endIdx + 1),
      baseLoad: specs[i].baseLoad,
      growth: specs[i].growth
    });
  }
  return segments;
}

async function main() {
  console.log('Fetching citywide Almaty traffic arteries...');

  const arteryDefs = [
    {
      id: 'raiymbek',
      pts: [[76.7000, 43.2165], [76.9450, 43.2705]],
      specs: [
        { baseLoad: 0.48, growth: 0.36 },
        { baseLoad: 0.72, growth: 0.30 },
        { baseLoad: 0.58, growth: 0.36 },
        { baseLoad: 0.62, growth: 0.32 }
      ]
    },
    {
      id: 'abay',
      pts: [[76.86875, 43.23167], [76.95651, 43.24310]],
      specs: [
        { baseLoad: 0.46, growth: 0.36 },
        { baseLoad: 0.56, growth: 0.38 },
        { baseLoad: 0.52, growth: 0.36 }
      ]
    },
    {
      id: 'alfarabi_voad',
      pts: [[76.8745, 43.1920], [76.9580, 43.2245], [76.9850, 43.2520]],
      specs: [
        { baseLoad: 0.44, growth: 0.38 },
        { baseLoad: 0.68, growth: 0.32 },
        { baseLoad: 0.62, growth: 0.34 },
        { baseLoad: 0.38, growth: 0.28 }
      ]
    },
    {
      id: 'sain',
      pts: [[76.8565, 43.2501], [76.8745, 43.1920]],
      specs: [
        { baseLoad: 0.58, growth: 0.34 },
        { baseLoad: 0.48, growth: 0.34 },
        { baseLoad: 0.36, growth: 0.30 }
      ]
    },
    {
      id: 'ryskulov',
      pts: [[76.8150, 43.2620], [76.9355, 43.2685]],
      specs: [
        { baseLoad: 0.38, growth: 0.32 },
        { baseLoad: 0.45, growth: 0.35 },
        { baseLoad: 0.42, growth: 0.34 }
      ]
    },
    {
      id: 'tolebi',
      pts: [[76.8440, 43.2375], [76.9520, 43.2555]],
      specs: [
        { baseLoad: 0.46, growth: 0.32 },
        { baseLoad: 0.54, growth: 0.36 },
        { baseLoad: 0.50, growth: 0.34 }
      ]
    },
    {
      id: 'seifullin',
      pts: [[76.9355, 43.2685], [76.9365, 43.2148]],
      specs: [
        { baseLoad: 0.44, growth: 0.30 },
        { baseLoad: 0.52, growth: 0.34 },
        { baseLoad: 0.48, growth: 0.30 }
      ]
    },
    {
      id: 'timiryazev',
      pts: [[76.8675, 43.2075], [76.9295, 43.2285]],
      specs: [
        { baseLoad: 0.34, growth: 0.25 },
        { baseLoad: 0.42, growth: 0.28 },
        { baseLoad: 0.40, growth: 0.28 }
      ]
    },
    {
      id: 'abay_west',
      pts: [[76.8050, 43.2145], [76.86875, 43.23167]],
      specs: [
        { baseLoad: 0.48, growth: 0.32 },
        { baseLoad: 0.54, growth: 0.34 },
        { baseLoad: 0.46, growth: 0.34 }
      ]
    },
    {
      id: 'rozybakiev',
      pts: [[76.8923, 43.1960], [76.8908, 43.2550]],
      specs: [
        { baseLoad: 0.44, growth: 0.30 },
        { baseLoad: 0.52, growth: 0.34 },
        { baseLoad: 0.46, growth: 0.32 }
      ]
    },
    {
      id: 'dostyk',
      pts: [[76.9580, 43.2245], [76.9565, 43.2680]],
      specs: [
        { baseLoad: 0.46, growth: 0.32 },
        { baseLoad: 0.56, growth: 0.34 },
        { baseLoad: 0.48, growth: 0.30 }
      ]
    },
    {
      id: 'nazarbayev',
      pts: [[76.9488, 43.2220], [76.9452, 43.2740]],
      specs: [
        { baseLoad: 0.45, growth: 0.30 },
        { baseLoad: 0.54, growth: 0.34 },
        { baseLoad: 0.46, growth: 0.30 }
      ]
    },
    {
      id: 'momyshuly',
      pts: [[76.8396, 43.2140], [76.8396, 43.2580]],
      specs: [
        { baseLoad: 0.42, growth: 0.32 },
        { baseLoad: 0.50, growth: 0.34 }
      ]
    },
    {
      id: 'zhandosov',
      pts: [[76.8380, 43.2120], [76.9045, 43.2290]],
      specs: [
        { baseLoad: 0.44, growth: 0.32 },
        { baseLoad: 0.50, growth: 0.34 }
      ]
    },
    {
      id: 'satpayev',
      pts: [[76.8548, 43.2210], [76.9565, 43.2375]],
      specs: [
        { baseLoad: 0.42, growth: 0.32 },
        { baseLoad: 0.52, growth: 0.34 },
        { baseLoad: 0.48, growth: 0.32 }
      ]
    },
    {
      id: 'gogol',
      pts: [[76.8908, 43.2550], [76.9680, 43.2625]],
      specs: [
        { baseLoad: 0.44, growth: 0.32 },
        { baseLoad: 0.54, growth: 0.34 }
      ]
    },
    {
      id: 'makatayev',
      pts: [[76.9150, 43.2630], [76.9680, 43.2670]],
      specs: [
        { baseLoad: 0.46, growth: 0.30 },
        { baseLoad: 0.52, growth: 0.34 }
      ]
    },
    {
      id: 'shevchenko',
      pts: [[76.9045, 43.2415], [76.9565, 43.2470]],
      specs: [
        { baseLoad: 0.40, growth: 0.30 },
        { baseLoad: 0.46, growth: 0.32 }
      ]
    },
    {
      id: 'kabanbay',
      pts: [[76.8908, 43.2435], [76.9580, 43.2515]],
      specs: [
        { baseLoad: 0.42, growth: 0.30 },
        { baseLoad: 0.48, growth: 0.32 }
      ]
    },
    {
      id: 'baitursynov',
      pts: [[76.9295, 43.2240], [76.9295, 43.2680]],
      specs: [
        { baseLoad: 0.44, growth: 0.32 },
        { baseLoad: 0.50, growth: 0.34 }
      ]
    },
    {
      id: 'auezov',
      pts: [[76.9098, 43.2190], [76.9098, 43.2560]],
      specs: [
        { baseLoad: 0.42, growth: 0.30 },
        { baseLoad: 0.48, growth: 0.32 }
      ]
    },
    {
      id: 'gagarin',
      pts: [[76.8980, 43.2030], [76.8980, 43.2480]],
      specs: [
        { baseLoad: 0.40, growth: 0.32 },
        { baseLoad: 0.46, growth: 0.32 }
      ]
    },
    {
      id: 'altynsarin',
      pts: [[76.8580, 43.2140], [76.8685, 43.2440]],
      specs: [
        { baseLoad: 0.48, growth: 0.32 },
        { baseLoad: 0.52, growth: 0.34 }
      ]
    },
    {
      id: 'suyunbay',
      pts: [[76.9452, 43.2712], [76.9680, 43.3100]],
      specs: [
        { baseLoad: 0.52, growth: 0.34 },
        { baseLoad: 0.46, growth: 0.32 }
      ]
    }
  ];

  const trafficArteries = [];
  for (const a of arteryDefs) {
    const coords = await fetchOsrmRoute(a.pts);
    trafficArteries.push({
      id: a.id,
      segments: splitArteryIntoSegments(coords, a.specs)
    });
    await sleep(160);
  }

  console.log('Snapping Metro Line 1 stations strictly onto Abay Ave axis...');
  const abayAxis = await fetchOsrmRoute([
    [76.83784, 43.21640],
    [76.86876, 43.23168],
    [76.94940, 43.24220]
  ]);
  await sleep(140);

  const abaySnappedTargets = [
    [43.21640, 76.83784], // B. Momyshuly (verified OSM on Abay Ave)
    [43.22550, 76.85800], // Saryarka (Abay / Altynsarin)
    [43.23168, 76.86876], // Moskva (verified OSM)
    [43.23699, 76.87738], // Sairan (verified OSM)
    [43.23920, 76.89800], // Alatau (Abay / Gagarin)
    [43.24030, 76.91750], // Auezov Theater
    [43.24120, 76.92950], // Baikonur
    [43.24230, 76.94940]  // Abay (Abay / Nazarbayev)
  ];
  for (let i = 0; i < abaySnappedTargets.length; i++) {
    METRO_STATIONS[i].coord = snapToPolyline(abayAxis, abaySnappedTargets[i]).coord;
  }
  METRO_STATIONS[8].coord = [43.25040, 76.94610];  // Almaly
  METRO_STATIONS[9].coord = [43.26145, 76.94530];  // Zhibek Zholy (Arbat)
  METRO_STATIONS[10].coord = [43.27158, 76.94453]; // Raiymbek Batyr (verified OSM)

  console.log('Fetching real Almaty bus & car corridors...');

  // 1. SDU -> Abay / Dostyk (Bus 230 -> Tole Bi/Sain -> Trolleybus #5 / Bus #118 down Sain to Saryarka Metro -> Metro along Abay)
  const sduBusRelay = await fetchOsrmRoute([
    [76.67160, 43.20635],
    [76.78931, 43.23236],
    [76.85510, 43.24965],
    [76.85480, 43.23715]
  ]);
  await sleep(160);

  // Straight Metro Line 1 along Abay Ave (Saryarka -> Abay)
  const sduMetroLeg = METRO_STATIONS.slice(1, 8).map((s) => s.coord);

  // Short feeder bus/trolleybus (#5 / #118) from Tole Bi/Sain down to Saryarka Metro (4 min instead of long walk!)
  const rawSduTransferBus = await fetchOsrmRoute([
    [sduBusRelay[sduBusRelay.length - 1][1], sduBusRelay[sduBusRelay.length - 1][0]],
    [sduMetroLeg[0][1], sduMetroLeg[0][0]]
  ]);
  const sduTransferBusLeg = [sduBusRelay[sduBusRelay.length - 1], ...rawSduTransferBus, sduMetroLeg[0]];
  await sleep(140);

  // Legal pedestrian walks strictly stitched to bus & metro endpoints (zero gap)
  const rawSduWalkStart = await fetchFootRoute([
    [76.66895, 43.20814],
    [sduBusRelay[0][1], sduBusRelay[0][0]]
  ]);
  const sduWalkStart = [...rawSduWalkStart, sduBusRelay[0]];
  await sleep(140);

  const metroAbayEnd = sduMetroLeg[sduMetroLeg.length - 1];
  const rawSduWalkEnd = await fetchFootRoute([
    [metroAbayEnd[1], metroAbayEnd[0]],
    [76.95651, 43.24310]
  ]);
  const sduWalkEnd = [metroAbayEnd, ...rawSduWalkEnd];
  await sleep(140);

  // True SDU-originating Alternative 1 (via Abay #118) & Alternative 2 (via Tole Bi #65)
  const sduBusAlt = await fetchOsrmRoute([
    [76.67160, 43.20635],
    [76.78931, 43.23236],
    [76.83880, 43.21940],
    [76.89800, 43.23920],
    [76.94940, 43.24230]
  ]);
  await sleep(140);

  const sduBusAlt2 = await fetchOsrmRoute([
    [76.67160, 43.20635],
    [76.78931, 43.23236],
    [76.85480, 43.23715],
    [76.90980, 43.24850],
    [76.94940, 43.24230]
  ]);
  await sleep(140);

  const sduBusDirect = await fetchOsrmRoute([
    [76.67160, 43.20635],
    [76.78931, 43.23236],
    [76.87680, 43.23670],
    [76.95651, 43.24310]
  ]);
  await sleep(160);

  const sduCarPrimary = await fetchOsrmRoute([
    [76.66895, 43.20814],
    [76.78931, 43.23236],
    [76.86875, 43.23167],
    [76.95651, 43.24310]
  ]);
  await sleep(160);

  // Smooth loop-free northern bypass via Ryskulov Ave -> Seifullin -> Abay/Dostyk
  const sduCarDetour = await fetchOsrmRoute([
    [76.66895, 43.20814],
    [76.81500, 43.26200],
    [76.93550, 43.26850],
    [76.95651, 43.24310]
  ]);
  await sleep(160);

  // 2. Altyn Orda -> Sairan (Bus 112 + Metro vs Bus 459)
  const altynBusRelay = await fetchOsrmRoute([
    [76.78931, 43.23236],
    [76.83962, 43.21956]
  ]);
  await sleep(160);

  // Straight Metro Line 1 for Altyn Orda -> Sairan (Momyshuly -> Saryarka -> Moskva -> Sairan)
  const altynMetroLeg = METRO_STATIONS.slice(0, 4).map((s) => s.coord);
  const rawAltynWalkStart = await fetchFootRoute([
    [76.78850, 43.23350],
    [altynBusRelay[0][1], altynBusRelay[0][0]]
  ]);
  const altynWalkStart = [...rawAltynWalkStart, altynBusRelay[0]];
  await sleep(140);

  const rawAltynWalkTransfer = await fetchFootRoute([
    [altynBusRelay[altynBusRelay.length - 1][1], altynBusRelay[altynBusRelay.length - 1][0]],
    [altynMetroLeg[0][1], altynMetroLeg[0][0]]
  ]);
  const altynWalkTransfer = [altynBusRelay[altynBusRelay.length - 1], ...rawAltynWalkTransfer, altynMetroLeg[0]];
  await sleep(140);

  const altynMetroEnd = altynMetroLeg[altynMetroLeg.length - 1];
  const rawAltynWalkEnd = await fetchFootRoute([
    [altynMetroEnd[1], altynMetroEnd[0]],
    [76.89022, 43.23742]
  ]);
  const altynWalkEnd = [altynMetroEnd, ...rawAltynWalkEnd];
  await sleep(140);

  const altynBusDirect = await fetchOsrmRoute([
    [76.78931, 43.23236],
    [76.88550, 43.23700]
  ]);
  await sleep(160);

  const altynCarPrimary = altynBusDirect;

  const altynCarDetour = await fetchOsrmRoute([
    [76.78931, 43.23236],
    [76.81650, 43.21650],
    [76.86150, 43.21850],
    [76.88550, 43.23700]
  ]);
  await sleep(160);

  // 3. First President Park -> Esentai / Dostyk (Bus 32 via Timiryazev BRT vs Bus 38 via Al-Farabi)
  const alfarabiBusRelay = await fetchOsrmRoute([
    [76.88149, 43.19450],
    [76.89350, 43.22550],
    [76.92950, 43.22850],
    [76.95800, 43.22450]
  ]);
  await sleep(160);

  const alfarabiBusDirect = await fetchOsrmRoute([
    [76.88149, 43.19450],
    [76.95800, 43.22450]
  ]);
  await sleep(160);

  const alfarabiCarPrimary = alfarabiBusDirect;

  const alfarabiCarDetour = await fetchOsrmRoute([
    [76.88149, 43.19450],
    [76.89150, 43.21600],
    [76.90447, 43.23942],
    [76.94200, 43.23850],
    [76.95800, 43.22450]
  ]);
  await sleep(140);

  const rawAlfarabiWalkStart = await fetchFootRoute([
    [76.88565, 43.19285],
    [alfarabiBusRelay[0][1], alfarabiBusRelay[0][0]]
  ]);
  const alfarabiWalkStart = [...rawAlfarabiWalkStart, alfarabiBusRelay[0]];
  await sleep(140);
  const brtLast = alfarabiBusRelay[alfarabiBusRelay.length - 1];
  const rawAlfarabiWalkEnd = await fetchFootRoute([
    [brtLast[1], brtLast[0]],
    [76.95920, 43.22560]
  ]);
  const alfarabiWalkEnd = [brtLast, ...rawAlfarabiWalkEnd];
  await sleep(140);

  console.log('Fetching citywide Almaty bus network (37 real routes, all <= 270)...');
  const busSpecs = [
    { num: '2', title: { kk: '№2 · Көк базар - Әл-Фараби', ru: '№2 · Зелёный базар - Аль-Фараби', en: '#2 · Green Bazaar - Al-Farabi' }, color: '#0F766E', pts: [[76.95410, 43.26345], [76.95651, 43.24310], [76.95800, 43.22450]] },
    { num: '5', title: { kk: '№5 · Достық - Медеу бағыты', ru: '№5 · Достык - Медеу', en: '#5 · Dostyk - Medeu dir.' }, color: '#B45309', pts: [[76.95651, 43.24310], [76.95800, 43.22450], [76.97625, 43.23355]] },
    { num: '12', title: { kk: '№12 · Алматы-2 - Медеу', ru: '№12 · Алматы-2 - Медеу', en: '#12 · Almaty-2 - Medeu' }, color: '#0369A1', pts: [[76.93955, 43.27425], [76.95651, 43.24310], [76.97625, 43.23355]] },
    { num: '18', title: { kk: '№18 · Саяхат - Орбита', ru: '№18 · Саяхат - Орбита', en: '#18 · Sayakhat - Orbita' }, color: '#2563EB', pts: [[76.94500, 43.27050], [76.92285, 43.22485], [76.88565, 43.19285]] },
    { num: '19', title: { kk: '№19 · Саин - Сәтбаев - Достық', ru: '№19 · Саина - Сатпаева - Достык', en: '#19 · Sain - Satpayev - Dostyk' }, color: '#047857', pts: [[76.85480, 43.23715], [76.89022, 43.23742], [76.93155, 43.23715], [76.95651, 43.24310]] },
    { num: '25', title: { kk: '№25 · Ақсай - Абай - Орталық', ru: '№25 · Аксай - Абая - Центр', en: '#25 · Aksay - Abay - Center' }, color: '#4F46E5', pts: [[76.83784, 43.21640], [76.87680, 43.23670], [76.94940, 43.24220]] },
    { num: '29', title: { kk: '№29 · Сейфуллин - Алматы-2', ru: '№29 · Сейфуллина - Алматы-2', en: '#29 · Seifullin - Almaty-2' }, color: '#6D28D9', pts: [[76.92790, 43.21763], [76.93550, 43.23565], [76.93955, 43.27425]] },
    { num: '30', title: { kk: '№30 · Алматы-1 - Сейфуллин - Мега', ru: '№30 · Алматы-1 - Сейфуллина - Mega', en: '#30 · Almaty-1 - Seifullin - Mega' }, color: '#0284C7', pts: [[76.93550, 43.26850], [76.93550, 43.23565], [76.89232, 43.20165]] },
    { num: '32', title: { kk: '№32 BRT · Орбита - Самал', ru: '№32 BRT · Орбита - Самал', en: '#32 BRT · Orbita - Samal' }, color: '#2563EB', pts: [[76.88149, 43.19450], [76.89350, 43.22550], [76.92950, 43.22850], [76.95800, 43.22450]] },
    { num: '34', title: { kk: '№34 · Ақсай - Тимирязев - Саяхат', ru: '№34 · Аксай - Тимирязева - Саяхат', en: '#34 · Aksay - Timiryazev - Sayakhat' }, color: '#0D9488', pts: [[76.83784, 43.21640], [76.89350, 43.22550], [76.94500, 43.27050]] },
    { num: '37', title: { kk: '№37 · Сайран - Төле би - Көк базар', ru: '№37 · Сайран - Толе би - Зелёный базар', en: '#37 · Sairan - Tole Bi - Green Bazaar' }, color: '#059669', pts: [[76.87260, 43.24195], [76.91200, 43.25350], [76.95410, 43.26345]] },
    { num: '38', title: { kk: '№38 · Әл-Фараби - Достық', ru: '№38 · Аль-Фараби - Достык', en: '#38 · Al-Farabi - Dostyk' }, color: '#D97706', pts: [[76.88149, 43.19450], [76.92790, 43.21763], [76.95800, 43.22450]] },
    { num: '45', title: { kk: '№45 · Орбита - Сәтбаев - Самал', ru: '№45 · Орбита - Сатпаева - Самал', en: '#45 · Orbita - Satpayev - Samal' }, color: '#1D4ED8', pts: [[76.88565, 43.19285], [76.89022, 43.23742], [76.95645, 43.23345]] },
    { num: '48', title: { kk: '№48 · Саяхат - Mega Alma-Ata', ru: '№48 · Саяхат - Mega Alma-Ata', en: '#48 · Sayakhat - Mega Alma-Ata' }, color: '#1D4ED8', pts: [[76.94500, 43.27050], [76.90980, 43.24140], [76.89232, 43.20165]] },
    { num: '50', title: { kk: '№50 · Райымбек - Сейфуллин - Алматы-2', ru: '№50 · Райымбека - Сейфуллина - Алматы-2', en: '#50 · Raiymbek - Seifullin - Almaty-2' }, color: '#0369A1', pts: [[76.85485, 43.24985], [76.93550, 43.26850], [76.93955, 43.27425]] },
    { num: '56', title: { kk: '№56 · Саин - Сәтбаев - Байтұрсынов', ru: '№56 · Саина - Сатпаева - Байтурсынова', en: '#56 · Sain - Satpayev - Baitursynov' }, color: '#047857', pts: [[76.85480, 43.23715], [76.90447, 43.23942], [76.93155, 43.23715]] },
    { num: '57', title: { kk: '№57 · Абай - Алатау - Көктөбе', ru: '№57 · Абая - Алатау - Кок-Тобе', en: '#57 · Abay - Alatau - Kok-Tobe' }, color: '#B45309', pts: [[76.86850, 43.22850], [76.90447, 43.23942], [76.97625, 43.23355]] },
    { num: '63', title: { kk: '№63 · Орбита - Forum - Райымбек', ru: '№63 · Орбита - Forum - Райымбека', en: '#63 · Orbita - Forum - Raiymbek' }, color: '#BE185D', pts: [[76.88565, 43.19285], [76.89232, 43.20165], [76.93550, 43.23565], [76.94520, 43.27120]] },
    { num: '65', title: { kk: '№65 · Төле би - Достық', ru: '№65 · Толе би - Достык', en: '#65 · Tole Bi - Dostyk' }, color: '#059669', pts: [[76.83962, 43.23610], [76.89090, 43.24640], [76.94880, 43.25550], [76.95651, 43.24310]] },
    { num: '70', title: { kk: '№70 · ҚазҰУ - Абай - Алматы-2', ru: '№70 · КазНУ - Абая - Алматы-2', en: '#70 · KazNU - Abay - Almaty-2' }, color: '#0284C7', pts: [[76.92285, 43.22485], [76.92950, 43.24080], [76.93955, 43.27425]] },
    { num: '79', title: { kk: '№79 · ҚазҰУ - Орталық', ru: '№79 · КазНУ - Центр', en: '#79 · KazNU - Center' }, color: '#0E7490', pts: [[76.92285, 43.22485], [76.94305, 43.25545], [76.95410, 43.26345]] },
    { num: '81', title: { kk: '№81 · Ақсай - Сайран - Орталық', ru: '№81 · Аксай - Сайран - Центр', en: '#81 · Aksay - Sairan - Center' }, color: '#2563EB', pts: [[76.83510, 43.22290], [76.87260, 43.24195], [76.94305, 43.25545]] },
    { num: '86', title: { kk: '№86 · Mega - Сәтбаев - Алматы-2', ru: '№86 · Mega - Сатпаева - Алматы-2', en: '#86 · Mega - Satpayev - Almaty-2' }, color: '#4338CA', pts: [[76.89232, 43.20165], [76.93155, 43.23715], [76.93955, 43.27425]] },
    { num: '92', title: { kk: '№92 · Сайран - Достық/Абай', ru: '№92 · Сайран - Достык/Абая', en: '#92 · Sairan - Dostyk/Abay' }, color: '#0D9488', pts: [[76.87260, 43.24195], [76.87680, 43.23550], [76.94940, 43.24220]] },
    { num: '95', title: { kk: '№95 · Саин - Абай - Самал', ru: '№95 · Саина - Абая - Самал', en: '#95 · Sain - Abay - Samal' }, color: '#0F766E', pts: [[76.85800, 43.22350], [76.91220, 43.23985], [76.95645, 43.23345]] },
    { num: '98', title: { kk: '№98 · Орбита - Розыбакиев - Көк базар', ru: '№98 · Орбита - Розыбакиева - Зелёный базар', en: '#98 · Orbita - Rozybakiev - Green Bazaar' }, color: '#D97706', pts: [[76.88565, 43.19285], [76.89080, 43.23770], [76.95410, 43.26345]] },
    { num: '99', title: { kk: '№99 · Алматы-2 - Абай/Достық', ru: '№99 · Алматы-2 - Абая/Достык', en: '#99 · Almaty-2 - Abay/Dostyk' }, color: '#DB2777', pts: [[76.93955, 43.27425], [76.94880, 43.25550], [76.95651, 43.24310]] },
    { num: '112', title: { kk: '№112 · Алтын Орда - Саин/Абай', ru: '№112 · Алтын Орда - Саина/Абая', en: '#112 · Altyn Orda - Sain/Abay' }, color: '#0284C7', pts: [[76.78931, 43.23236], [76.83784, 43.21640], [76.85800, 43.22350]] },
    { num: '118', title: { kk: '№118 · Момышұлы - Достық (Абай)', ru: '№118 · Момышұлы - Достык (Абая)', en: '#118 · Momyshuly - Dostyk (Abay)' }, color: '#4F46E5', pts: [[76.83784, 43.21640], [76.86850, 43.22850], [76.91220, 43.23985], [76.94940, 43.24220]] },
    { num: '120', title: { kk: '№120 · Саяхат - Абай - Орбита', ru: '№120 · Саяхат - Абая - Орбита', en: '#120 · Sayakhat - Abay - Orbita' }, color: '#059669', pts: [[76.94500, 43.27050], [76.90980, 43.24140], [76.88565, 43.19285]] },
    { num: '121', title: { kk: '№121 · Саин - Абай - Назарбаев', ru: '№121 · Саина - Абая - Назарбаева', en: '#121 · Sain - Abay - Nazarbayev' }, color: '#4338CA', pts: [[76.85800, 43.22350], [76.90447, 43.23942], [76.94940, 43.24220]] },
    { num: '128', title: { kk: '№128 · Алтын Орда - Төле би - Орталық', ru: '№128 · Алтын Орда - Толе би - Центр', en: '#128 · Altyn Orda - Tole Bi - Center' }, color: '#0E7490', pts: [[76.78931, 43.23236], [76.85480, 43.23715], [76.94305, 43.25545]] },
    { num: '135', title: { kk: '№135 · Апорт - Момышұлы - Mega', ru: '№135 · Апорт - Момышұлы - Mega', en: '#135 · Aport - Momyshuly - Mega' }, color: '#1D4ED8', pts: [[76.76245, 43.23146], [76.83784, 43.21640], [76.89232, 43.20165]] },
    { num: '201', title: { kk: '№201 · Алматы-1 - Сайран', ru: '№201 · Алматы-1 - Сайран', en: '#201 · Almaty-1 - Sairan' }, color: '#0369A1', pts: [[76.93550, 43.26850], [76.89080, 43.24640], [76.87260, 43.24195]] },
    { num: '205', title: { kk: '№205 · Апорт - Райымбек - Саяхат', ru: '№205 · Апорт - Райымбека - Саяхат', en: '#205 · Aport - Raiymbek - Sayakhat' }, color: '#6D28D9', pts: [[76.76245, 43.23146], [76.85485, 43.24985], [76.94500, 43.27050]] },
    { num: '224', title: { kk: '№224 · Қаскелең - Алтын Орда - Сайран', ru: '№224 · Каскелен - Алтын Орда - Сайран', en: '#224 · Kaskelen - Altyn Orda - Sairan' }, color: '#0D9488', pts: [[76.67160, 43.20635], [76.78931, 43.23236], [76.87260, 43.24195]] },
    { num: '230', title: { kk: '№230 · Қаскелең - Төле би/Саин', ru: '№230 · Каскелен - Толе би/Саина', en: '#230 · Kaskelen - Tole Bi/Sain' }, color: '#2563EB', pts: [[76.67160, 43.20635], [76.78931, 43.23236], [76.85510, 43.24965], [76.85480, 43.23715]] }
  ];

  const allBuses = [];
  for (const b of busSpecs) {
    const coords = await fetchOsrmRoute(b.pts);
    allBuses.push({ num: b.num, title: b.title, color: b.color, coords });
    await sleep(140);
  }

  const sduHubCoord = METRO_STATIONS[1].coord;
  const altynHubCoord = METRO_STATIONS[0].coord;
  const brtHubCoord = snapToPolyline(alfarabiBusRelay, [43.22550, 76.89350]).coord;

  const routesData = {
    sdu_dostyk: {
      origin: [43.20814, 76.66895],
      dest: [43.24310, 76.95651],
      originName: { ru: 'Университет СДУ', en: 'SDU University' },
      destName: { ru: 'пр. Абая / Достык', en: 'Abay / Dostyk' },
      walkStart: sduWalkStart,
      transferBusLeg: sduTransferBusLeg,
      walkEnd: sduWalkEnd,
      bus: {
        altCoords: sduBusAlt,
        alt2Coords: sduBusAlt2,
        relay: {
          badge: { ru: '230 + Метро', en: '230 + Metro' },
          busLeg: sduBusRelay,
          metroLeg: sduMetroLeg,
          hubCoord: sduHubCoord,
          hubBadge: 'M',
          stops: [
            ...snapStops(sduBusRelay, [
              { approx: [43.20814, 76.66895], name: { ru: 'Университет СДУ', en: 'SDU University' }, etaMin: 0 },
              { approx: [43.21506, 76.69401], name: { ru: 'Поворот Каскелен', en: 'Kaskelen Turn' }, etaMin: 5 },
              { approx: [43.22850, 76.75500], name: { ru: 'Молл Апорт', en: 'Aport Mall' }, etaMin: 12 },
              { approx: [43.23236, 76.78931], name: { ru: 'Рынок Алтын Орда', en: 'Altyn Orda Market' }, etaMin: 15 },
              { approx: [43.24266, 76.82545], name: { ru: 'Городская больница №7', en: 'City Hospital #7' }, etaMin: 20 },
              { approx: [43.21956, 76.83962], name: { ru: 'ст. м. Бауыржан Момышұлы', en: 'B. Momyshuly Metro' }, etaMin: 26, isHub: true }
            ]),
            ...snapStops(sduMetroLeg, [
              { approx: [43.23167, 76.86875], name: { ru: 'ст. м. Москва', en: 'Moskva Metro' }, etaMin: 31 },
              { approx: [43.23670, 76.87680], name: { ru: 'ст. м. Сайран', en: 'Sairan Metro' }, etaMin: 34 },
              { approx: [43.23942, 76.90447], name: { ru: 'ст. м. Алатау', en: 'Alatau Metro' }, etaMin: 37 },
              { approx: [43.24119, 76.92850], name: { ru: 'ст. м. Байконур', en: 'Baikonur Metro' }, etaMin: 40 },
              { approx: [43.24310, 76.95651], name: { ru: 'ст. м. Абай (Достык)', en: 'Abay Metro (Dostyk)' }, etaMin: 43 }
            ])
          ],
          baseMin: 43,
          peakAddMin: 6
        },
        direct: {
          badge: { ru: '224 → 92', en: '224 → 92' },
          busLeg: sduBusDirect,
          metroLeg: [],
          stops: snapStops(sduBusDirect, [
            { approx: [43.20814, 76.66895], name: { ru: 'Университет СДУ', en: 'SDU University' }, etaMin: 0 },
            { approx: [43.23236, 76.78931], name: { ru: 'Рынок Алтын Орда (затор)', en: 'Altyn Orda (jam)' }, etaMin: 35 },
            { approx: [43.24750, 76.84200], name: { ru: 'ул. Момышұлы / Райымбека', en: 'Momyshuly / Raiymbek' }, etaMin: 48 },
            { approx: [43.25200, 76.87200], name: { ru: 'Автовокзал Сайран', en: 'Sairan Bus Station' }, etaMin: 56 },
            { approx: [43.25350, 76.91200], name: { ru: 'Толе би / Гагарина', en: 'Tole Bi / Gagarin' }, etaMin: 64 },
            { approx: [43.24310, 76.95651], name: { ru: 'пр. Абая / Достык', en: 'Abay / Dostyk' }, etaMin: 72 }
          ]),
          baseMin: 72,
          peakAddMin: 24
        }
      },
      car: {
        primary: {
          coords: sduCarPrimary,
          segments: splitPolylineByFractions(sduCarPrimary, 0.25, 0.45),
          stops: snapStops(sduCarPrimary, [
            { approx: [43.20814, 76.66895], name: { ru: 'Университет СДУ', en: 'SDU University' }, etaMin: 0 },
            { approx: [43.23236, 76.78931], name: { ru: 'Рынок Алтын Орда', en: 'Altyn Orda' }, etaMin: 14 },
            { approx: [43.22540, 76.85415], name: { ru: 'ул. Саина / пр. Абая', en: 'Sain / Abay' }, etaMin: 24 },
            { approx: [43.24310, 76.95651], name: { ru: 'пр. Абая / Достык', en: 'Abay / Dostyk' }, etaMin: 36 }
          ]),
          shockPoint: snapToPolyline(sduCarPrimary, [43.23236, 76.78931]).coord,
          baseMin: 36,
          laterMin: 64
        },
        detour: {
          coords: sduCarDetour,
          stops: snapStops(sduCarDetour, [
            { approx: [43.20814, 76.66895], name: { ru: 'Университет СДУ', en: 'SDU University' }, etaMin: 0 },
            { approx: [43.26200, 76.81500], name: { ru: 'пр. Рыскулова (развязка)', en: 'Ryskulov Interchange' }, etaMin: 17 },
            { approx: [43.26850, 76.93550], name: { ru: 'Рыскулова / Сейфуллина', en: 'Ryskulov / Seifullin' }, etaMin: 31 },
            { approx: [43.24310, 76.95651], name: { ru: 'пр. Абая / Достык', en: 'Abay / Dostyk' }, etaMin: 42 }
          ]),
          baseMin: 42,
          peakMin: 46
        }
      },
      coffeeSpot: {
        coord: [sduHubCoord[0] + 0.0007, sduHubCoord[1] + 0.0008],
        brand: 'Zebra Coffee',
        distance: { ru: '40 м от ст. м. Момышұлы', en: '40 m from Momyshuly Metro' },
        promo: { ru: 'Горячий раф или чай −20% по коду JEDEL', en: 'Hot raf or tea −20% with code JEDEL' }
      },
      allBounds: [[43.204, 76.665], [43.274, 76.962]]
    },

    altyn_metro: {
      origin: [43.23236, 76.78931],
      dest: [43.23742, 76.89022],
      originName: { ru: 'Рынок Алтын Орда', en: 'Altyn Orda Market' },
      destName: { ru: 'Сайран / пр. Абая', en: 'Sairan / Abay' },
      walkStart: altynWalkStart,
      walkTransfer: altynWalkTransfer,
      walkEnd: altynWalkEnd,
      bus: {
        relay: {
          badge: { ru: '112 + Метро', en: '112 + Metro' },
          busLeg: altynBusRelay,
          metroLeg: altynMetroLeg,
          hubCoord: altynHubCoord,
          hubBadge: 'M',
          stops: [
            ...snapStops(altynBusRelay, [
              { approx: [43.23236, 76.78931], name: { ru: 'Рынок Алтын Орда', en: 'Altyn Orda Market' }, etaMin: 0 },
              { approx: [43.24266, 76.82545], name: { ru: 'Городская больница №7', en: 'City Hospital #7' }, etaMin: 6 },
              { approx: [43.21956, 76.83962], name: { ru: 'ст. м. Бауыржан Момышұлы', en: 'B. Momyshuly Metro' }, etaMin: 12, isHub: true }
            ]),
            ...snapStops(altynMetroLeg, [
              { approx: [43.23167, 76.86875], name: { ru: 'ст. м. Москва', en: 'Moskva Metro' }, etaMin: 17 },
              { approx: [43.23700, 76.88550], name: { ru: 'ст. м. Сайран', en: 'Sairan Metro' }, etaMin: 21 }
            ])
          ],
          baseMin: 21,
          peakAddMin: 4
        },
        direct: {
          badge: { ru: '128', en: '128' },
          busLeg: altynBusDirect,
          metroLeg: [],
          stops: snapStops(altynBusDirect, [
            { approx: [43.23236, 76.78931], name: { ru: 'Рынок Алтын Орда', en: 'Altyn Orda Market' }, etaMin: 0 },
            { approx: [43.24750, 76.84200], name: { ru: 'пр. Райымбека / Момышұлы', en: 'Raiymbek / Momyshuly' }, etaMin: 24 },
            { approx: [43.25200, 76.87200], name: { ru: 'ул. Утеген батыра', en: 'Utegen Batyr St' }, etaMin: 37 },
            { approx: [43.23700, 76.88550], name: { ru: 'Автовокзал Сайран', en: 'Sairan Station' }, etaMin: 46 }
          ]),
          baseMin: 46,
          peakAddMin: 18
        }
      },
      car: {
        primary: {
          coords: altynCarPrimary,
          segments: splitPolylineByFractions(altynCarPrimary, 0.25, 0.55),
          stops: snapStops(altynCarPrimary, [
            { approx: [43.23236, 76.78931], name: { ru: 'Рынок Алтын Орда', en: 'Altyn Orda Market' }, etaMin: 0 },
            { approx: [43.24750, 76.84200], name: { ru: 'Ашимова / Райымбека', en: 'Ashimov / Raiymbek' }, etaMin: 9 },
            { approx: [43.24500, 76.86800], name: { ru: 'ул. Утеген батыра', en: 'Utegen Batyr St' }, etaMin: 16 },
            { approx: [43.23700, 76.88550], name: { ru: 'Сайран / Абая', en: 'Sairan / Abay' }, etaMin: 22 }
          ]),
          shockPoint: snapToPolyline(altynCarPrimary, [43.24200, 76.82000]).coord,
          baseMin: 22,
          laterMin: 44
        },
        detour: {
          coords: altynCarDetour,
          stops: snapStops(altynCarDetour, [
            { approx: [43.23236, 76.78931], name: { ru: 'Рынок Алтын Орда', en: 'Altyn Orda Market' }, etaMin: 0 },
            { approx: [43.21650, 76.81650], name: { ru: 'ул. Шаляпина / Ашимова', en: 'Shalyapin / Ashimov' }, etaMin: 10 },
            { approx: [43.21850, 76.86150], name: { ru: 'Жандосова / Саина', en: 'Jandosov / Sain' }, etaMin: 18 },
            { approx: [43.23700, 76.88550], name: { ru: 'Сайран / Абая', en: 'Sairan / Abay' }, etaMin: 25 }
          ]),
          baseMin: 25,
          peakMin: 28
        }
      },
      coffeeSpot: {
        coord: [altynHubCoord[0] + 0.0006, altynHubCoord[1] + 0.0007],
        brand: 'Qaimaq',
        distance: { ru: '50 м от ст. м. Момышұлы', en: '50 m from Momyshuly Metro' },
        promo: { ru: 'Свежий чай и выпечка −20% по коду JEDEL', en: 'Fresh tea & pastry −20% code JEDEL' }
      },
      allBounds: [[43.213, 76.784], [43.256, 76.892]]
    },

    alfarabi_esentai: {
      origin: [43.19450, 76.88149],
      originName: { ru: 'Парк Первого Президента', en: 'First President Park' },
      destName: { ru: 'Esentai / пр. Достык', en: 'Esentai / Dostyk' },
      bus: {
        relay: {
          badge: { ru: '32 BRT', en: '32 BRT' },
          busLeg: alfarabiBusRelay,
          metroLeg: [],
          hubCoord: brtHubCoord,
          hubBadge: 'BRT',
          stops: snapStops(alfarabiBusRelay, [
            { approx: [43.19450, 76.88149], name: { ru: 'Парк Первого Президента', en: 'First President Park' }, etaMin: 0 },
            { approx: [43.21000, 76.89000], name: { ru: 'мкр. Орбита-3', en: 'Orbita-3' }, etaMin: 6 },
            { approx: [43.22550, 76.89350], name: { ru: 'Тимирязева / Розыбакиева (BRT)', en: 'Timiryazev / Rozybakiev BRT' }, etaMin: 12, isHub: true },
            { approx: [43.22750, 76.91500], name: { ru: 'КазНУ им. аль-Фараби (BRT)', en: 'KazNU BRT Hub' }, etaMin: 17 },
            { approx: [43.22850, 76.92950], name: { ru: 'ул. Маркова (BRT)', en: 'Markov St BRT' }, etaMin: 21 },
            { approx: [43.22450, 76.95800], name: { ru: 'Аль-Фараби / Достык', en: 'Al-Farabi / Dostyk' }, etaMin: 26 }
          ]),
          baseMin: 26,
          peakAddMin: 5
        },
        direct: {
          badge: { ru: '38', en: '38' },
          busLeg: alfarabiBusDirect,
          metroLeg: [],
          stops: snapStops(alfarabiBusDirect, [
            { approx: [43.19450, 76.88149], name: { ru: 'Парк Первого Президента', en: 'First President Park' }, etaMin: 0 },
            { approx: [43.20120, 76.89550], name: { ru: 'Mega Alma-Ata', en: 'Mega Alma-Ata' }, etaMin: 13 },
            { approx: [43.21659, 76.92837], name: { ru: 'Esentai Mall (переполнен)', en: 'Esentai Mall (crowded)' }, etaMin: 32 },
            { approx: [43.22450, 76.95800], name: { ru: 'Аль-Фараби / Достык', en: 'Al-Farabi / Dostyk' }, etaMin: 48 }
          ]),
          baseMin: 48,
          peakAddMin: 20
        }
      },
      car: {
        primary: {
          coords: alfarabiCarPrimary,
          segments: splitPolylineByFractions(alfarabiCarPrimary, 0.25, 0.58),
          stops: snapStops(alfarabiCarPrimary, [
            { approx: [43.19450, 76.88149], name: { ru: 'Парк Президента', en: 'President Park' }, etaMin: 0 },
            { approx: [43.20120, 76.89550], name: { ru: 'Mega / Розыбакиева', en: 'Mega / Rozybakiev' }, etaMin: 6 },
            { approx: [43.21659, 76.92837], name: { ru: 'Esentai Mall', en: 'Esentai Mall' }, etaMin: 14 },
            { approx: [43.22450, 76.95800], name: { ru: 'Аль-Фараби / Достык', en: 'Al-Farabi / Dostyk' }, etaMin: 21 }
          ]),
          shockPoint: snapToPolyline(alfarabiCarPrimary, [43.20120, 76.89550]).coord,
          baseMin: 21,
          laterMin: 41
        },
        detour: {
          coords: alfarabiCarDetour,
          stops: snapStops(alfarabiCarDetour, [
            { approx: [43.19450, 76.88149], name: { ru: 'Парк Президента', en: 'President Park' }, etaMin: 0 },
            { approx: [43.21600, 76.89150], name: { ru: 'Жандосова / Розыбакиева', en: 'Jandosov / Rozybakiev' }, etaMin: 8 },
            { approx: [43.23942, 76.90447], name: { ru: 'Абая / Гагарина', en: 'Abay / Gagarin' }, etaMin: 14 },
            { approx: [43.23850, 76.94200], name: { ru: 'Сатпаева / Назарбаева', en: 'Satpayev / Nazarbayev' }, etaMin: 20 },
            { approx: [43.22450, 76.95800], name: { ru: 'Аль-Фараби / Достык', en: 'Al-Farabi / Dostyk' }, etaMin: 24 }
          ]),
          baseMin: 24,
          peakMin: 26
        }
      },
      coffeeSpot: {
        coord: [brtHubCoord[0] + 0.0005, brtHubCoord[1] + 0.0007],
        brand: 'Nedelka',
        distance: { ru: '30 м от остановки BRT', en: '30 m from BRT stop' },
        promo: { ru: 'Латте или американо −20% по коду JEDEL', en: 'Hot latte or americano −20% code JEDEL' }
      },
      allBounds: [[43.192, 76.878], [43.244, 76.962]]
    }
  };

  for (const [k, c] of Object.entries(routesData)) {
    console.log(
      `${k}: busRelay=${c.bus.relay.busLeg.length}+${c.bus.relay.metroLeg.length}, busDirect=${c.bus.direct.busLeg.length}, carPrimary=${c.car.primary.coords.length}, carDetour=${c.car.detour.coords.length}`
    );
  }

  const outPath = path.join(__dirname, 'routes-data.js');
  const content =
    `// Auto-generated from OpenStreetMap road geometry via OSRM + Foot Router\n` +
    `window.JEDEL_TRAFFIC_ARTERIES = ${JSON.stringify(trafficArteries)};\n` +
    `window.JEDEL_METRO_LINE = ${JSON.stringify(METRO_STATIONS)};\n` +
    `window.JEDEL_ALL_BUSES = ${JSON.stringify(allBuses)};\n` +
    `window.JEDEL_ROUTES = ${JSON.stringify(routesData)};\n`;
  fs.writeFileSync(outPath, content, 'utf8');
  console.log('Wrote', outPath, `(${Math.round(content.length / 1024)} KB)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

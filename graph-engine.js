// jedel - Client-side Almaty Road & Transit Graph Engine
// Implements Min-Heap Dijkstra, A* (Haversine heuristic), K-Shortest Penalty Bypass, and DFS Reachability / Isochrone.

(function (global) {
  'use strict';

  function haversineMeters(a, b) {
    const R = 6371000;
    const dLat = ((b[0] - a[0]) * Math.PI) / 180;
    const dLon = ((b[1] - a[1]) * Math.PI) / 180;
    const lat1 = (a[0] * Math.PI) / 180;
    const lat2 = (b[0] * Math.PI) / 180;
    const s = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.atan2(Math.sqrt(s), Math.sqrt(1 - s));
  }

  class MinHeap {
    constructor() {
      this.items = [];
    }
    get size() {
      return this.items.length;
    }
    push(node, priority) {
      this.items.push({ node, priority });
      let i = this.items.length - 1;
      while (i > 0) {
        const p = (i - 1) >> 1;
        if (this.items[p].priority <= this.items[i].priority) break;
        const tmp = this.items[p];
        this.items[p] = this.items[i];
        this.items[i] = tmp;
        i = p;
      }
    }
    pop() {
      if (this.items.length === 0) return null;
      const top = this.items[0];
      const last = this.items.pop();
      if (this.items.length > 0) {
        this.items[0] = last;
        let i = 0;
        const n = this.items.length;
        while (true) {
          let smallest = i;
          const l = (i << 1) + 1;
          const r = l + 1;
          if (l < n && this.items[l].priority < this.items[smallest].priority) smallest = l;
          if (r < n && this.items[r].priority < this.items[smallest].priority) smallest = r;
          if (smallest === i) break;
          const tmp = this.items[i];
          this.items[i] = this.items[smallest];
          this.items[smallest] = tmp;
          i = smallest;
        }
      }
      return top;
    }
  }

  // Build spatial grid-clustered graph from Almaty traffic arteries, bus corridors, and Metro Line 1
  function buildAlmatyGraph(arteries, buses, metroStations) {
    const CELL_DEG = 0.0016; // ~150m spatial intersection snapping
    const cellToNodeId = new Map();
    const nodes = [];
    const adj = new Map();

    function getOrCreateNode(coord, kind = 'road', label = null) {
      const key = `${Math.round(coord[0] / CELL_DEG)}_${Math.round(coord[1] / CELL_DEG)}`;
      if (cellToNodeId.has(key)) {
        const id = cellToNodeId.get(key);
        if (kind === 'metro') nodes[id].isMetro = true;
        if (label && !nodes[id].label) nodes[id].label = label;
        return id;
      }
      const id = nodes.length;
      nodes.push({ id, coord: [coord[0], coord[1]], isMetro: kind === 'metro', label });
      cellToNodeId.set(key, id);
      adj.set(id, []);
      return id;
    }

    function addEdge(u, v, distM, kind, baseLoad, meta = null) {
      if (u === v || distM < 5) return;
      const list = adj.get(u);
      const existing = list.find((e) => e.to === v && e.kind === kind);
      if (existing) {
        if (distM < existing.distM) existing.distM = distM;
        return;
      }
      list.push({ to: v, distM, kind, baseLoad, meta });
    }

    function ingestPolyline(coords, kind, baseLoad, meta, stride = 4) {
      if (!coords || coords.length < 2) return;
      let prevId = getOrCreateNode(coords[0], kind);
      let accDist = 0;
      for (let i = 1; i < coords.length; i++) {
        accDist += haversineMeters(coords[i - 1], coords[i]);
        const isLast = i === coords.length - 1;
        if (isLast || i % stride === 0 || accDist >= 260) {
          const curId = getOrCreateNode(coords[i], kind);
          if (curId !== prevId) {
            addEdge(prevId, curId, accDist, kind, baseLoad, meta);
            addEdge(curId, prevId, accDist, kind, baseLoad, meta);
            prevId = curId;
            accDist = 0;
          }
        }
      }
    }

    (arteries || []).forEach((art) => {
      (art.segments || []).forEach((seg) => {
        ingestPolyline(seg.coords, 'road', seg.baseLoad || 0.45, art.id, 5);
      });
    });

    (buses || []).forEach((bus) => {
      ingestPolyline(bus.coords, 'bus', 0.42, bus.num, 6);
    });

    if (Array.isArray(metroStations) && metroStations.length > 1) {
      for (let i = 0; i < metroStations.length - 1; i++) {
        const u = getOrCreateNode(metroStations[i].coord, 'metro', metroStations[i].name);
        const v = getOrCreateNode(metroStations[i + 1].coord, 'metro', metroStations[i + 1].name);
        const d = haversineMeters(metroStations[i].coord, metroStations[i + 1].coord);
        addEdge(u, v, d, 'metro', 0.1, 'L1');
        addEdge(v, u, d, 'metro', 0.1, 'L1');
      }
    }

    // Bridge nearby disconnected clusters within 420m so routing across Almaty is contiguous
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (Math.abs(nodes[i].coord[0] - nodes[j].coord[0]) > 0.004) continue;
        if (Math.abs(nodes[i].coord[1] - nodes[j].coord[1]) > 0.005) continue;
        const d = haversineMeters(nodes[i].coord, nodes[j].coord);
        if (d <= 420) {
          addEdge(i, j, d, 'walk', 0.15, 'link');
          addEdge(j, i, d, 'walk', 0.15, 'link');
        }
      }
    }

    let edgeCount = 0;
    adj.forEach((list) => { edgeCount += list.length; });

    return { nodes, adj, nodeCount: nodes.length, edgeCount };
  }

  function findNearestNode(graph, coord) {
    let bestId = 0;
    let bestDist = Infinity;
    for (let i = 0; i < graph.nodes.length; i++) {
      const d = haversineMeters(coord, graph.nodes[i].coord);
      if (d < bestDist) {
        bestDist = d;
        bestId = i;
      }
    }
    return { id: bestId, distM: bestDist };
  }

  // Edge travel time in minutes considering traffic multiplier, transport mode, user road incidents, and edge penalties
  function edgeCostMinutes(graph, u, edge, opts) {
    const mode = opts.mode || 'car';
    const trafficMult = opts.trafficMult ?? 0.5;
    const events = opts.events || [];
    const penaltyEdges = opts.penaltyEdges || null;

    let speedKmh = 42;
    if (edge.kind === 'metro') {
      speedKmh = mode === 'bus' ? 46 : 1; // cars cannot use metro
      if (mode === 'car') return Infinity;
    } else if (edge.kind === 'walk') {
      speedKmh = 4.8;
    } else if (edge.kind === 'bus') {
      speedKmh = mode === 'bus' ? 24 : 34;
    } else {
      speedKmh = mode === 'bus' ? 22 : 44;
    }

    // Apply traffic congestion slowdown (except metro & walking)
    if (edge.kind !== 'metro' && edge.kind !== 'walk') {
      const load = Math.min(1, (edge.baseLoad || 0.45) + 0.45 * trafficMult);
      const slowdown = 1 + load * load * 2.4;
      speedKmh = Math.max(7, speedKmh / slowdown);
    }

    let mins = (edge.distM / 1000 / speedKmh) * 60;

    // Penalize edges near user-reported road incidents
    if (events.length > 0 && edge.kind !== 'metro') {
      const mid = [
        (graph.nodes[u].coord[0] + graph.nodes[edge.to].coord[0]) / 2,
        (graph.nodes[u].coord[1] + graph.nodes[edge.to].coord[1]) / 2
      ];
      for (let i = 0; i < events.length; i++) {
        const ev = events[i];
        const evCoord = Array.isArray(ev) ? ev : [ev.lat, ev.lon];
        if (haversineMeters(mid, evCoord) < 350) {
          mins += 8.5;
        }
      }
    }

    if (penaltyEdges) {
      const key = `${u}_${edge.to}`;
      if (penaltyEdges.has(key)) mins *= penaltyEdges.get(key);
    }

    return mins;
  }

  // Dijkstra's Shortest Path (useAStar = false) OR A* Search (useAStar = true)
  function runShortestPath(graph, startId, goalId, opts = {}) {
    const t0 = performance.now();
    const useAStar = Boolean(opts.useAStar);
    const maxSpeedKmh = opts.mode === 'bus' ? 46 : 55;
    const goalCoord = graph.nodes[goalId].coord;

    const dist = new Float64Array(graph.nodes.length);
    dist.fill(Infinity);
    const prev = new Int32Array(graph.nodes.length);
    prev.fill(-1);
    const visited = new Uint8Array(graph.nodes.length);

    dist[startId] = 0;
    const heap = new MinHeap();
    heap.push(startId, 0);
    let explored = 0;

    while (heap.size > 0) {
      const cur = heap.pop();
      const u = cur.node;
      if (visited[u]) continue;
      visited[u] = 1;
      explored += 1;
      if (u === goalId) break;

      const edges = graph.adj.get(u) || [];
      for (let i = 0; i < edges.length; i++) {
        const e = edges[i];
        if (visited[e.to]) continue;
        const w = edgeCostMinutes(graph, u, e, opts);
        if (!Number.isFinite(w)) continue;
        const nd = dist[u] + w;
        if (nd < dist[e.to]) {
          dist[e.to] = nd;
          prev[e.to] = u;
          let prio = nd;
          if (useAStar) {
            const hMin = (haversineMeters(graph.nodes[e.to].coord, goalCoord) / 1000 / maxSpeedKmh) * 60;
            prio = nd + hMin;
          }
          heap.push(e.to, prio);
        }
      }
    }

    const pathIds = [];
    if (Number.isFinite(dist[goalId])) {
      let cur = goalId;
      while (cur !== -1) {
        pathIds.push(cur);
        cur = prev[cur];
      }
      pathIds.reverse();
    }

    const coords = pathIds.map((id) => graph.nodes[id].coord);
    let totalDistM = 0;
    for (let i = 1; i < coords.length; i++) {
      totalDistM += haversineMeters(coords[i - 1], coords[i]);
    }

    return {
      algorithm: useAStar ? 'A*' : 'Dijkstra',
      found: pathIds.length > 1,
      pathIds,
      coords,
      minutes: Number.isFinite(dist[goalId]) ? Math.max(2, Math.round(dist[goalId])) : null,
      distKm: (totalDistM / 1000).toFixed(1),
      explored,
      computeMs: Number((performance.now() - t0).toFixed(2))
    };
  }

  // K-Shortest Distinct Paths via iterative edge penalization (Direct, Backup, Bypass)
  function kShortestPaths(graph, startId, goalId, k = 3, opts = {}) {
    const results = [];
    const penaltyEdges = new Map();

    for (let run = 0; run < k; run++) {
      const res = runShortestPath(graph, startId, goalId, { ...opts, penaltyEdges });
      if (!res.found) break;
      results.push(res);
      for (let i = 0; i < res.pathIds.length - 1; i++) {
        const u = res.pathIds[i];
        const v = res.pathIds[i + 1];
        const key1 = `${u}_${v}`;
        const key2 = `${v}_${u}`;
        penaltyEdges.set(key1, (penaltyEdges.get(key1) || 1) * 2.35);
        penaltyEdges.set(key2, (penaltyEdges.get(key2) || 1) * 2.35);
      }
    }
    return results;
  }

  // Depth-First Search (DFS) with time-budget pruning for Reachability / Isochrone & Connectivity Analysis
  function dfsReachability(graph, startId, maxMinutes = 15, opts = {}) {
    const t0 = performance.now();
    const bestTime = new Float64Array(graph.nodes.length);
    bestTime.fill(Infinity);
    const reachableNodes = [];
    const reachableEdges = [];
    let dfsCalls = 0;
    const MAX_DFS_STEPS = 4500;

    // Iterative DFS stack to avoid call stack overflow on dense graphs
    const stack = [{ id: startId, time: 0, parent: -1 }];
    bestTime[startId] = 0;

    while (stack.length > 0 && dfsCalls < MAX_DFS_STEPS) {
      const { id: u, time, parent } = stack.pop();
      dfsCalls += 1;
      if (time > bestTime[u]) continue;

      if (parent !== -1) {
        reachableEdges.push([graph.nodes[parent].coord, graph.nodes[u].coord]);
      }

      const edges = graph.adj.get(u) || [];
      for (let i = 0; i < edges.length; i++) {
        const e = edges[i];
        const w = edgeCostMinutes(graph, u, e, opts);
        if (!Number.isFinite(w)) continue;
        const nt = time + w;
        if (nt <= maxMinutes && nt + 0.05 < bestTime[e.to]) {
          bestTime[e.to] = nt;
          stack.push({ id: e.to, time: nt, parent: u });
        }
      }
    }

    for (let i = 0; i < graph.nodes.length; i++) {
      if (Number.isFinite(bestTime[i])) {
        reachableNodes.push({ id: i, coord: graph.nodes[i].coord, minutes: Number(bestTime[i].toFixed(1)) });
      }
    }

    return {
      algorithm: 'DFS',
      maxMinutes,
      reachableCount: reachableNodes.length,
      reachableNodes,
      reachableEdges,
      dfsCalls,
      computeMs: Number((performance.now() - t0).toFixed(2))
    };
  }

  global.JedelGraph = {
    haversineMeters,
    buildAlmatyGraph,
    findNearestNode,
    dijkstra: (g, s, t, opts) => runShortestPath(g, s, t, { ...opts, useAStar: false }),
    aStar: (g, s, t, opts) => runShortestPath(g, s, t, { ...opts, useAStar: true }),
    kShortestPaths,
    dfsReachability
  };
})(window);

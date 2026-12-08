// jedel — Competitor-Grade Emerald GIS with Search, Categories, Live Custom OSRM Routing, Animated Buses, Satellite Layer, Road Events & Deep-Link Sharing

const i18n = {
  kk: {
    page_title: 'jedel',
    tab_explore: 'Шолу',
    tab_routes: 'Бағыттар',
    tab_transit: 'Көлік',
    tab_layers: 'Қабаттар',
    dir_title: 'Алматы нысандары',
    nearby_title: 'Жақын нүктелер',
    locate_me_short: 'Мені табу',
    algo_label: 'Граф алгоритмі',
    live_radar_btn: 'Картада көрсету',
    transit_filter_ph: 'Автобус нөмірі немесе көше...',
    follow_bus_btn: 'Камерамен бақылау',
    layers_overlays: 'Карта қабаттары',
    gis_tools_title: 'ГАЖ құралдары',
    measure_btn: 'Сызғыш (қашықтық)',
    measure_clear: 'Сызғышты тазарту',
    dfs_zone_btn: 'DFS 15 мин аймағы',
    legal_offer: 'Оферта',
    legal_privacy: 'Деректер саясаты',
    offer_body: 'Jedel ГАЖ сервисі ақпараттық мақсатта ұсынылады. Маршрут уақыты мен кептеліс болжамы OpenStreetMap, OSRM және жергілікті граф негізінде есептеледі. Жолда ҚР ЖҚЕ талаптарын сақтаңыз.',
    privacy_body: 'GPS координаттары тек браузер ішінде өңделеді және сыртқы серверлерге жіберілмейді. Жол оқиғалары мен іздеу тарихы жергілікті SQLite дерекқорында (jedel.db) сақталады.',
    nav_principles: 'Алгоритмдер',
    nav_business: 'Бизнеске',
    nav_about: 'Жоба туралы',
    share_btn: 'Бөлісу',
    share_copied: 'Сілтеме көшірілді',
    search_placeholder: 'СО, орын, мекенжай іздеу…',
    cat_mall: 'СО',
    cat_coffee: 'Кофе',
    cat_metro: 'Метро',
    cat_pharmacy: 'Дәріхана',
    cat_sergek: 'Сергек',
    build_route_here: 'Осында бағыт салу',
    clear_route_btn: 'Бағытты өшіру',
    no_route_hint: 'Бағытты көру үшін жоғарыдан орын іздеңіз немесе А → Б таңдаңыз',
    cmp_transit: 'Авт+Метро',
    cmp_taxi: 'Такси',
    cmp_save: 'Үнем',
    review_placeholder: 'Пікір жазу…',
    reverse_title: 'Бағытты ауыстыру',
    mode_bus: 'Автобус',
    mode_car: 'Көлік',
    corr_sdu: 'СДУ университеті → Абай / Достық',
    corr_altyn: 'Алтын Орда → Сайран / Абай',
    corr_alfarabi: 'Президент саябағы → Esentai / Достық',
    loc_detecting: 'Геопозиция анықталуда…',
    loc_pick_hint: 'Картадан өз орныңызды басыңыз',
    event_pick_hint: 'Оқиға қою үшін жолды басыңыз',
    time_now: 'Қазір',
    t_15: '15м',
    t_30: '30м',
    t_60: '1 сағ',
    t_120: '2 сағ',
    t_180: '3 сағ',
    t_360: '6 сағ',
    stops_label: 'Аялдамалар',
    waypoints_label: 'Негізгі түйіндер',
    zoom_to_stops: 'Картада',
    promo_cta: 'Картадан',
    weather_label: 'Жабық ауысымдар',
    shock_label: 'Тізбекті кептеліс',
    traffic_label: 'Кептеліс',
    all_buses_btn: 'Автобустар',
    layer_scheme: 'Сызба',
    layer_sat: 'Спутник',
    report_event: '+ Оқиға',
    lg_route: 'Бағыт',
    lg_busy: 'Тығыз',
    lg_jam: 'Кептеліс',
    p1_title: 'Уақыт болжамы (15м…2 сағ)',
    p1_desc: 'Сырғытпаны жылжытыңыз: Алматының негізгі даңғылдарындағы кептеліс уақыт пен бағытқа сай жаңарады.',
    p2_title: 'Тізбекті кептеліс',
    p2_desc: 'Ағын кенет баяулағанда алдыңғы көшелер алдын ала ескертіліп, айналма жол ұсынылады.',
    p3_title: 'Автобус ауысымы',
    p3_desc: 'Тікелей автобус кептелісте тұрса, Jedel №230, №112, №32 BRT және метро арқылы тиімді ауысым құрады.',
    b1_title: 'Аялдама маңындағы бизнеске',
    b1_desc: 'Ауысым кезінде және ауа райына сай жүргіншілерге пайдалы ұсыныстар.',
    b1_price: '30 000 ₸ / ай · 14 күн тест',
    b2_title: 'Жеткізу және жергілікті сервистерге',
    b2_desc: 'Деректері Қазақстанда сақталатын геокодинг және кептеліс болжамы API-і.',
    b2_price: '80 000 ₸ / ай · Серверлер ҚР-да'
  },
  ru: {
    page_title: 'jedel',
    tab_explore: 'Обзор',
    tab_routes: 'Маршруты',
    tab_transit: 'Транспорт',
    tab_layers: 'Слои',
    dir_title: 'Объекты Алматы',
    nearby_title: 'Рядом с вами',
    locate_me_short: 'Найти меня',
    algo_label: 'Алгоритм графа',
    live_radar_btn: 'Показать на карте',
    transit_filter_ph: 'Номер автобуса или улица...',
    follow_bus_btn: 'Следить камерой',
    layers_overlays: 'Слои карты',
    gis_tools_title: 'ГИС инструменты',
    measure_btn: 'Линейка (расстояние)',
    measure_clear: 'Сбросить линейку',
    dfs_zone_btn: 'Зона DFS 15 мин',
    legal_offer: 'Оферта',
    legal_privacy: 'Политика данных',
    offer_body: 'ГИС-сервис Jedel предоставляется в справочных целях. Время в пути и прогноз пробок рассчитываются по графу Алматы, OpenStreetMap и OSRM. На дороге руководствуйтесь ПДД РК и дорожными знаками.',
    privacy_body: 'GPS-координаты обрабатываются локально в браузере и не передаются третьим лицам. Дорожные события и история поиска хранятся в локальной базе SQLite (jedel.db) и могут быть удалены в любой момент.',
    nav_principles: 'Алгоритмы',
    nav_business: 'Для бизнеса',
    nav_about: 'О проекте',
    share_btn: 'Поделиться',
    share_copied: 'Ссылка скопирована',
    search_placeholder: 'Поиск ТЦ, мест, адресов…',
    cat_mall: 'ТЦ',
    cat_coffee: 'Кофе',
    cat_metro: 'Метро',
    cat_pharmacy: 'Аптеки',
    cat_sergek: 'Сергек',
    build_route_here: 'Маршрут сюда',
    clear_route_btn: 'Убрать маршрут',
    no_route_hint: 'Найдите место в поиске выше или выберите коридор А → Б',
    cmp_transit: 'Авт+Метро',
    cmp_taxi: 'Такси',
    cmp_save: 'Экономия',
    review_placeholder: 'Написать отзыв…',
    reverse_title: 'Развернуть направление',
    mode_bus: 'Автобус',
    mode_car: 'Авто',
    corr_sdu: 'Университет СДУ → пр. Абая / Достык',
    corr_altyn: 'Рынок Алтын Орда → Сайран / Абая',
    corr_alfarabi: 'Парк Президента → Esentai / Достык',
    loc_detecting: 'Определяем геопозицию…',
    loc_pick_hint: 'Кликните по карте, где вы находитесь',
    event_pick_hint: 'Кликните по дороге, чтобы отметить событие',
    time_now: 'Сейчас',
    t_15: '15м',
    t_30: '30м',
    t_60: '1 ч',
    t_120: '2 ч',
    t_180: '3 ч',
    t_360: '6 ч',
    stops_label: 'Остановки',
    waypoints_label: 'Ключевые узлы',
    zoom_to_stops: 'На карте',
    promo_cta: 'На карту',
    weather_label: 'Крытые пересадки',
    shock_label: 'Каскадный затор',
    traffic_label: 'Пробки',
    all_buses_btn: 'Все автобусы',
    layer_scheme: 'Схема',
    layer_sat: 'Спутник',
    report_event: '+ Событие',
    lg_route: 'Маршрут',
    lg_busy: 'Плотное движение',
    lg_jam: 'Пробка',
    p1_title: 'Прогноз пробок (15м…2 ч)',
    p1_desc: 'Двигайте ползунок времени: пробки на магистралях Алматы пересчитываются по реальному часу и направлению.',
    p2_title: 'Каскадный затор',
    p2_desc: 'При резком торможении потока улицы выше по течению подсвечиваются заранее и предлагается объезд.',
    p3_title: 'Автобусные пересадки',
    p3_desc: 'Если прямой автобус встал в затор, Jedel строит пересадку на маршруты №230, №112, №32 BRT и метро.',
    b1_title: 'Кофейням и точкам у остановок',
    b1_desc: 'Полезные предложения по пути в момент пересадки или ожидания транспорта.',
    b1_price: '30 000 ₸ / мес · 14 дней тест',
    b2_title: 'Доставке и локальным сервисам',
    b2_desc: 'Казахстанский API геокодинга и прогноза маршрутов с хранением данных внутри страны.',
    b2_price: '80 000 ₸ / мес · Серверы в РК'
  },
  en: {
    page_title: 'jedel',
    tab_explore: 'Explore',
    tab_routes: 'Routes',
    tab_transit: 'Transit',
    tab_layers: 'Layers',
    dir_title: 'Almaty Directory',
    nearby_title: 'Nearby places',
    locate_me_short: 'Locate me',
    algo_label: 'Graph Algorithm',
    live_radar_btn: 'Show on map',
    transit_filter_ph: 'Bus number or street...',
    follow_bus_btn: 'Follow camera',
    layers_overlays: 'Map Overlays',
    gis_tools_title: 'GIS Tools',
    measure_btn: 'Distance Ruler',
    measure_clear: 'Clear ruler',
    dfs_zone_btn: 'DFS 15m Reachability',
    legal_offer: 'Terms / Offer',
    legal_privacy: 'Data Policy',
    offer_body: 'Jedel GIS is provided for informational routing and urban analysis. Travel times and congestion forecasts are computed using the Almaty road graph, OpenStreetMap, and OSRM. Always follow local traffic laws.',
    privacy_body: 'GPS coordinates are processed strictly inside your browser and never sent to third-party servers. Road incidents and search history are stored locally in SQLite (jedel.db) and can be deleted anytime.',
    nav_principles: 'Algorithms',
    nav_business: 'For business',
    nav_about: 'About',
    share_btn: 'Share',
    share_copied: 'Link copied',
    search_placeholder: 'Search malls, places, addresses…',
    cat_mall: 'Malls',
    cat_coffee: 'Coffee',
    cat_metro: 'Metro',
    cat_pharmacy: 'Pharmacies',
    cat_sergek: 'Sergek',
    build_route_here: 'Route here',
    clear_route_btn: 'Clear route',
    no_route_hint: 'Search for a place above or pick an A → B corridor',
    cmp_transit: 'Bus+Metro',
    cmp_taxi: 'Taxi',
    cmp_save: 'Save',
    review_placeholder: 'Write a review…',
    reverse_title: 'Reverse direction',
    mode_bus: 'Bus',
    mode_car: 'Car',
    corr_sdu: 'SDU University → Abay / Dostyk',
    corr_altyn: 'Altyn Orda → Sairan / Abay',
    corr_alfarabi: 'President Park → Esentai / Dostyk',
    loc_detecting: 'Detecting location…',
    loc_pick_hint: 'Click anywhere on the map to set your spot',
    event_pick_hint: 'Click a road to drop an incident pin',
    time_now: 'Now',
    t_15: '15m',
    t_30: '30m',
    t_60: '1h',
    t_120: '2h',
    t_180: '3h',
    t_360: '6h',
    stops_label: 'Stops',
    waypoints_label: 'Key junctions',
    zoom_to_stops: 'On map',
    promo_cta: 'On map',
    weather_label: 'Covered hubs',
    shock_label: 'Cascade jam',
    traffic_label: 'Traffic',
    all_buses_btn: 'All buses',
    layer_scheme: 'Map',
    layer_sat: 'Satellite',
    report_event: '+ Event',
    lg_route: 'Route',
    lg_busy: 'Moderate',
    lg_jam: 'Jam',
    p1_title: 'Traffic Forecast (15m…2h)',
    p1_desc: 'Slide ahead in time: Almaty avenues recalculate based on real hour-of-day and direction.',
    p2_title: 'Cascade Jam',
    p2_desc: 'Detects abrupt flow compression early, highlights upstream streets, and picks a bypass.',
    p3_title: 'Bus Transfers',
    p3_desc: 'When your direct bus stalls, Jedel links passing buses (#230, #112, #32 BRT) and the Metro.',
    b1_title: 'Cafes & transit-hub shops',
    b1_desc: 'Useful cold-weather offers near transfer hubs during delays.',
    b1_price: '30,000 KZT / mo · 14-day trial',
    b2_title: 'Delivery fleets & local apps',
    b2_desc: 'Kazakhstan-hosted geocoding and predictive routing API with local residency.',
    b2_price: '80,000 KZT / mo · Hosted in KZ'
  }
};

// Curated Almaty POI directory (hydrated from SQLite /api/places on boot)
let LOCAL_POIS = [
  { id: 'p_mega', cat: 'mall', coord: [43.20165, 76.89232], title: { ru: 'ТРЦ Mega Alma-Ata', en: 'Mega Alma-Ata Mall' }, sub: { ru: 'ул. Розыбакиева 247А', en: '247A Rozybakiev St' }, meta: { ru: '10:00–22:00 · Паркинг · ТРЦ', en: '10:00–22:00 · Parking · Mall' } },
  { id: 'p_megapark', cat: 'mall', coord: [43.26415, 76.92920], title: { ru: 'ТРЦ Mega Park', en: 'Mega Park Mall' }, sub: { ru: 'ул. Макатаева 127/1', en: '127/1 Makataev St' }, meta: { ru: '10:00–22:00 · Паркинг · ТРЦ', en: '10:00–22:00 · Parking · Mall' } },
  { id: 'p_esentai', cat: 'mall', coord: [43.21763, 76.92790], title: { ru: 'ТРЦ Esentai Mall', en: 'Esentai Mall' }, sub: { ru: 'пр. Аль-Фараби 77/8', en: '77/8 Al-Farabi Ave' }, meta: { ru: '10:00–22:00 · Паркинг · ТРЦ', en: '10:00–22:00 · Parking · Mall' } },
  { id: 'p_dostyk_plaza', cat: 'mall', coord: [43.23345, 76.95645], title: { ru: 'ТРЦ Dostyk Plaza', en: 'Dostyk Plaza' }, sub: { ru: 'мкр. Самал-2, 111', en: '111 Samal-2' }, meta: { ru: '10:00–22:00 · Заезд с Жолдасбекова', en: '10:00–22:00 · Parking' } },
  { id: 'p_forum', cat: 'mall', coord: [43.23565, 76.93550], title: { ru: 'ТРЦ Forum Almaty', en: 'Forum Almaty' }, sub: { ru: 'пр. Сейфуллина 617', en: '617 Seifullin Ave' }, meta: { ru: '10:00–22:00 · Паркинг · ТРЦ', en: '10:00–22:00 · Parking · Mall' } },
  { id: 'p_adk', cat: 'mall', coord: [43.23742, 76.89022], title: { ru: 'ТРК ADK', en: 'ADK Mall' }, sub: { ru: 'ул. Сатпаева 90', en: '90 Satpayev St' }, meta: { ru: '10:00–22:00 · У ст. м. Сайран', en: '10:00–22:00 · Near Sairan' } },
  { id: 'p_moskva_mall', cat: 'mall', coord: [43.23050, 76.86720], title: { ru: 'ТРЦ Moskva Metropolitan', en: 'Moskva Metropolitan' }, sub: { ru: 'пр. Абая / пр. Алтынсарина', en: 'Abay / Altynsarin' }, meta: { ru: '10:00–22:00 · У метро Москва', en: '10:00–22:00 · By Moskva Metro' } },
  { id: 'p_aport', cat: 'mall', coord: [43.23146, 76.76245], title: { ru: 'Молл Апорт (Запад)', en: 'Aport Mall West' }, sub: { ru: 'Ташкентский тракт, 17 км', en: 'Tashkent Tract 17km' }, meta: { ru: '10:00–22:00 · Большая парковка', en: '10:00–22:00 · Free parking' } },
  { id: 'p_sputnik', cat: 'mall', coord: [43.22290, 76.83510], title: { ru: 'ТРК Sputnik Mall', en: 'Sputnik Mall' }, sub: { ru: 'мкр. Мамыр-1, 8А', en: '8A Mamyr-1' }, meta: { ru: '10:00–22:00 · Аксай / Момышұлы', en: '10:00–22:00 · Momyshuly' } },
  { id: 'p_globus', cat: 'mall', coord: [43.24140, 76.90980], title: { ru: 'ТРЦ Globus', en: 'Globus Mall' }, sub: { ru: 'пр. Абая 109В', en: '109V Abay Ave' }, meta: { ru: '10:00–22:00 · У ст. м. Алатау', en: '10:00–22:00 · By Alatau' } },
  { id: 'p_sdu', cat: 'landmark', coord: [43.20814, 76.66895], title: { ru: 'Университет СДУ (SDU)', en: 'SDU University' }, sub: { ru: 'Каскелен, ул. Абылай хана 1/1', en: 'Kaskelen, 1/1 Abylai Khan St' }, meta: { ru: 'Кампус · Парковка у ворот', en: 'Campus · Gate parking' } },
  { id: 'p_kaznu', cat: 'landmark', coord: [43.22485, 76.92285], title: { ru: 'КазНУ им. аль-Фараби', en: 'Al-Farabi KazNU' }, sub: { ru: 'пр. Аль-Фараби 71', en: '71 Al-Farabi Ave' }, meta: { ru: 'Кампус · Выезд на Тимирязева', en: 'Campus · Timiryazev gate' } },
  { id: 'p_kbtu', cat: 'landmark', coord: [43.25545, 76.94305], title: { ru: 'КБТУ (KBTU)', en: 'KBTU University' }, sub: { ru: 'ул. Толе би 59', en: '59 Tole Bi St' }, meta: { ru: 'Старая площадь · Центр', en: 'Old Square · Center' } },
  { id: 'p_satbayev', cat: 'landmark', coord: [43.23715, 76.93155], title: { ru: 'Satbayev University', en: 'Satbayev University' }, sub: { ru: 'ул. Сатпаева 22', en: '22 Satpayev St' }, meta: { ru: 'Кампус · ул. Байтурсынова', en: 'Campus · Baitursynov St' } },
  { id: 'p_sairan_bus', cat: 'landmark', coord: [43.24195, 76.87260], title: { ru: 'Автовокзал Сайран', en: 'Sairan Bus Terminal' }, sub: { ru: 'ул. Толе би 294', en: '294 Tole Bi St' }, meta: { ru: 'Междугородние автобусы · 24/7', en: 'Intercity buses · 24/7' } },
  { id: 'p_almaty2', cat: 'landmark', coord: [43.27425, 76.93955], title: { ru: 'Вокзал Алматы-2', en: 'Almaty-2 Railway Station' }, sub: { ru: 'пр. Абылай хана 1', en: '1 Abylai Khan Ave' }, meta: { ru: 'Ж/д вокзал · Метро Райымбек батыр', en: 'Train station · Raiymbek Metro' } },
  { id: 'p_green_bazaar', cat: 'landmark', coord: [43.26345, 76.95410], title: { ru: 'Зелёный базар', en: 'Green Bazaar' }, sub: { ru: 'ул. Жибек Жолы 53', en: '53 Zhibek Zholy St' }, meta: { ru: '09:00–19:00 · У метро Жибек Жолы', en: '09:00–19:00 · By Metro' } },
  { id: 'p_park_pres', cat: 'landmark', coord: [43.19285, 76.88565], title: { ru: 'Парк Первого Президента', en: 'First President Park' }, sub: { ru: 'пр. Аль-Фараби / Дулати', en: 'Al-Farabi / Dulati' }, meta: { ru: '06:00–23:00 · Начало Аль-Фараби', en: '06:00–23:00 · Al-Farabi start' } },
  { id: 'p_koktobe', cat: 'landmark', coord: [43.23355, 76.97625], title: { ru: 'Кок-Тобе (канатка)', en: 'Kok-Tobe Cable Car' }, sub: { ru: 'пр. Достык 104Б', en: '104B Dostyk Ave' }, meta: { ru: '10:00–23:00 · Дворец Республики', en: '10:00–23:00 · Palace of Republic' } },
  { id: 'p_zebra', cat: 'coffee', coord: [43.22026, 76.84042], title: { ru: 'Zebra Coffee (Момышұлы)', en: 'Zebra Coffee (Momyshuly)' }, sub: { ru: 'пр. Абая / ул. Момышұлы', en: 'Abay / Momyshuly' }, meta: { ru: 'Открыто · −20% по коду JEDEL · У метро', en: 'Open · −20% code JEDEL · By Metro' } },
  { id: 'p_qaimaq', cat: 'coffee', coord: [43.22016, 76.84032], title: { ru: 'Qaimaq Чайхана-Экспресс', en: 'Qaimaq Tea Express' }, sub: { ru: 'ул. Б. Момышұлы, вход в метро', en: 'Momyshuly Metro entrance' }, meta: { ru: 'Открыто до 23:00 · Карман для авто', en: 'Open until 23:00 · Pull-in pocket' } },
  { id: 'p_nedelka', cat: 'coffee', coord: [43.22600, 76.89420], title: { ru: 'Кофейня Nedelka (BRT)', en: 'Nedelka Coffee (BRT)' }, sub: { ru: 'ул. Тимирязева / Розыбакиева', en: 'Timiryazev / Rozybakiev' }, meta: { ru: 'Открыто · 30 м от остановки BRT', en: 'Open · 30 m from BRT stop' } },
  { id: 'p_m_momysh', cat: 'metro', coord: [43.21640, 76.83784], title: { ru: 'ст. м. Бауыржан Момышұлы', en: 'B. Momyshuly Metro' }, sub: { ru: 'пр. Абая / ул. Момышұлы', en: 'Abay / Momyshuly' }, meta: { ru: 'Интервал поездов 4–6 мин · 120 ₸', en: '4–6 min headway · 120 KZT' } },
  { id: 'p_m_moskva', cat: 'metro', coord: [43.23167, 76.86875], title: { ru: 'ст. м. Москва', en: 'Moskva Metro' }, sub: { ru: 'пр. Абая / Утеген батыра', en: 'Abay / Utegen Batyr' }, meta: { ru: 'Открыто 06:20–00:00', en: 'Open 06:20–00:00' } },
  { id: 'p_m_sairan', cat: 'metro', coord: [43.23670, 76.87680], title: { ru: 'ст. м. Сайран', en: 'Sairan Metro' }, sub: { ru: 'пр. Абая / Брусиловского', en: 'Abay / Brusilovsky' }, meta: { ru: 'Пересадка на автобусы Сайрана', en: 'Bus hub connection' } },
  { id: 'p_m_alatau', cat: 'metro', coord: [43.23942, 76.90447], title: { ru: 'ст. м. Алатау', en: 'Alatau Metro' }, sub: { ru: 'пр. Абая / Гагарина', en: 'Abay / Gagarin' }, meta: { ru: 'Открыто 06:20–00:00', en: 'Open 06:20–00:00' } },
  { id: 'p_m_abay', cat: 'metro', coord: [43.24310, 76.95651], title: { ru: 'ст. м. Абай (Достык)', en: 'Abay Metro (Dostyk)' }, sub: { ru: 'пр. Абая / Назарбаева–Достык', en: 'Abay / Dostyk' }, meta: { ru: 'Центральный пересадочный узел', en: 'Central hub' } },
  { id: 'p_ph1', cat: 'pharmacy', coord: [43.23290, 76.79100], title: { ru: 'Аптека Europharma (Алтын Орда)', en: 'Europharma (Altyn Orda)' }, sub: { ru: 'Ташкентский тракт, 16', en: '16 Tashkent Tract' }, meta: { ru: 'Круглосуточно 24/7', en: 'Open 24/7' } },
  { id: 'p_ph2', cat: 'pharmacy', coord: [43.22620, 76.85550], title: { ru: 'Аптека Садыхан (Абая / Саина)', en: 'Sadykhan Pharmacy' }, sub: { ru: 'пр. Абая, 155', en: '155 Abay Ave' }, meta: { ru: 'Открыто до 23:00', en: 'Open until 23:00' } },
  { id: 'p_s1', cat: 'sergek', coord: [43.23236, 76.78931], title: { kk: 'Сергек · Алтын Орда', ru: 'Сергек · Алтын Орда', en: 'Sergek · Altyn Orda' }, sub: { kk: 'Ташкент тракті · А-жолақ', ru: 'Ташкентский тракт · полоса ОТ', en: 'Tashkent Tract · Bus lane' }, meta: { kk: 'Жылдамдық және А-жолақ', ru: 'Скорость и полоса ОТ', en: 'Speed & bus lane' } },
  { id: 'p_s2', cat: 'sergek', coord: [43.20120, 76.89550], title: { kk: 'Сергек · Әл-Фараби / Mega', ru: 'Сергек · Аль-Фараби / Mega', en: 'Sergek · Al-Farabi / Mega' }, sub: { kk: 'пр. Әл-Фараби · 80/60 км/сағ', ru: 'пр. Аль-Фараби · 80/60 км/ч', en: 'Al-Farabi Ave · 80/60 km/h' }, meta: { kk: 'Орташа жылдамдық', ru: 'Средняя скорость', en: 'Average speed' } },
  { id: 'p_s3', cat: 'sergek', coord: [43.22540, 76.85415], title: { kk: 'Сергек · Абай / Саин', ru: 'Сергек · Абая / Саина', en: 'Sergek · Abay / Sain' }, sub: { kk: 'Абай — Саин жолайрығы', ru: 'Развязка Абая — Саина', en: 'Abay — Sain Interchange' }, meta: { kk: 'Қиылыс және А-жолақ', ru: 'Перекрёсток и выделенка', en: 'Junction & bus lane' } },
  { id: 'p_s4', cat: 'sergek', coord: [43.21659, 76.92837], title: { kk: 'Сергек · Esentai', ru: 'Сергек · Esentai', en: 'Sergek · Esentai' }, sub: { kk: 'пр. Әл-Фараби / Сейфуллин', ru: 'пр. Аль-Фараби / Сейфуллина', en: 'Al-Farabi / Seifullin' }, meta: { kk: 'Жылдамдық бақылауы', ru: 'Контроль скорости 60/80', en: 'Speed enforcement' } },
  { id: 'p_s5', cat: 'sergek', coord: [43.24120, 76.93550], title: { kk: 'Сергек · Абай / Сейфуллин', ru: 'Сергек · Абая / Сейфуллина', en: 'Sergek · Abay / Seifullin' }, sub: { kk: 'Абай — Сейфуллин қиылысы', ru: 'Перекрёсток Абая — Сейфуллина', en: 'Abay / Seifullin' }, meta: { kk: 'Бағдаршам және стоп-сызық', ru: 'Светофор и стоп-линия', en: 'Red light & stop line' } },
  { id: 'p_s6', cat: 'sergek', coord: [43.24285, 76.94880], title: { kk: 'Сергек · Абай / Назарбаев', ru: 'Сергек · Абая / Назарбаева', en: 'Sergek · Abay / Nazarbayev' }, sub: { kk: 'Абай — Назарбаев қиылысы', ru: 'Перекрёсток Абая — Назарбаева', en: 'Abay / Nazarbayev' }, meta: { kk: 'Бағдаршам, А-жолақ', ru: 'Светофор, полоса ОТ', en: 'Signal & bus lane' } },
  { id: 'p_s7', cat: 'sergek', coord: [43.23985, 76.91220], title: { kk: 'Сергек · Абай / Байтұрсынов', ru: 'Сергек · Абая / Байтурсынова', en: 'Sergek · Abay / Baitursynov' }, sub: { kk: 'Абай — Байтұрсынов', ru: 'Перекрёсток Абая — Байтурсынова', en: 'Abay / Baitursynov' }, meta: { kk: 'Стоп-сызық және А-жолақ', ru: 'Стоп-линия и выделенка', en: 'Stop line & bus lane' } },
  { id: 'p_s8', cat: 'sergek', coord: [43.23770, 76.89080], title: { kk: 'Сергек · Абай / Розыбакиев', ru: 'Сергек · Абая / Розыбакиева', en: 'Sergek · Abay / Rozybakiev' }, sub: { kk: 'Абай — Розыбакиев', ru: 'Перекрёсток Абая — Розыбакиева', en: 'Abay / Rozybakiev' }, meta: { kk: 'Жылдамдық және стоп-сызық', ru: 'Скорость и стоп-линия', en: 'Speed & stop line' } },
  { id: 'p_s9', cat: 'sergek', coord: [43.22585, 76.95740], title: { kk: 'Сергек · Әл-Фараби / Достық', ru: 'Сергек · Аль-Фараби / Достык', en: 'Sergek · Al-Farabi / Dostyk' }, sub: { kk: 'Көпір асты · Әл-Фараби', ru: 'Под мостом Аль-Фараби — Достык', en: 'Al-Farabi / Dostyk bridge' }, meta: { kk: 'Жылдамдық 60/80 км/сағ', ru: 'Контроль скорости', en: 'Speed control' } },
  { id: 'p_s10', cat: 'sergek', coord: [43.23610, 76.83962], title: { kk: 'Сергек · Төле би / Момышұлы', ru: 'Сергек · Толе би / Момышұлы', en: 'Sergek · Tole Bi / Momyshuly' }, sub: { kk: 'Төле би — Момышұлы', ru: 'Перекрёсток Толе би — Момышұлы', en: 'Tole Bi / Momyshuly' }, meta: { kk: 'Бағдаршам және жолақ', ru: 'Светофор и рядность', en: 'Signal & lanes' } },
  { id: 'p_s11', cat: 'sergek', coord: [43.24985, 76.85485], title: { kk: 'Сергек · Райымбек / Саин', ru: 'Сергек · Райымбека / Саина', en: 'Sergek · Raiymbek / Sain' }, sub: { kk: 'Саин — Райымбек жолайрығы', ru: 'Развязка Саина — Райымбека', en: 'Sain / Raiymbek' }, meta: { kk: 'А-жолақ және жылдамдық', ru: 'Полоса ОТ и скорость', en: 'Bus lane & speed' } },
  { id: 'p_s12', cat: 'sergek', coord: [43.24640, 76.89090], title: { kk: 'Сергек · Төле би / Розыбакиев', ru: 'Сергек · Толе би / Розыбакиева', en: 'Sergek · Tole Bi / Rozybakiev' }, sub: { kk: 'Төле би — Розыбакиев', ru: 'Перекрёсток Толе би — Розыбакиева', en: 'Tole Bi / Rozybakiev' }, meta: { kk: 'Бағдаршам және стоп-сызық', ru: 'Светофор и стоп-линия', en: 'Red light & stop line' } }
];

function pickText(obj) {
  if (!obj) return '';
  if (typeof obj === 'string') return obj;
  return obj[state.lang] || obj.ru || obj.en || '';
}

const corridorText = {
  sdu_dostyk: {
    walkStart: {
      coord: [[43.20814, 76.66895], [43.20645, 76.67085]],
      label: { kk: 'СДУ → аялдама (240 м)', ru: 'СДУ → остановка (240 м)', en: 'SDU → bus stop (240 m)' }
    },
    walkEnd: {
      coord: [[43.24310, 76.95651], [43.24420, 76.95810]],
      label: { kk: 'Абай м. → Достық (160 м)', ru: 'м. Абай → Достык (160 м)', en: 'Abay Metro → Dostyk (160 m)' }
    },
    bus: {
      relayTitle: { kk: 'Ауысып міну', ru: 'Пересадка', en: 'Transfer' },
      steps: [
        { type: 'walk', badge: { kk: 'Жаяу', ru: 'Пешком', en: 'Walk' }, text: { kk: 'СДУ-дан аялдамаға · 3 мин (240 м)', ru: 'От СДУ до остановки · 3 мин (240 м)', en: 'SDU to stop · 3m (240 m)' } },
        { type: 'bus', badge: { kk: '№ 230', ru: '№ 230', en: '#230' }, text: { kk: 'Райымбек → Саин → Төле би/Саин · 20 мин', ru: 'Райымбека → Саина → Толе би/Саина · 20 мин', en: 'Raiymbek → Sain → Tole Bi/Sain · 20m' } },
        { type: 'bus', badge: { kk: 'Тр. 5 / 118', ru: 'Тр. 5 / 118', en: 'Tr. 5 / 118' }, text: { kk: 'Саинмен Абай/Сарыарқа метросына · 4 мин', ru: 'По Саина до м. Сарыарка (вместо пешком) · 4 мин', en: 'Down Sain to Saryarka Metro · 4m' } },
        { type: 'metro', badge: { kk: 'Метро', ru: 'Метро', en: 'Metro' }, text: { kk: 'Сарыарқа → Абай + жаяу 2 мин · 16 мин', ru: 'Сарыарка → Абай + пешком 2 мин · 16 мин', en: 'Saryarka → Abay + 2m walk · 16m' } }
      ],
      directTitle: { kk: 'Тікелей', ru: 'Прямой', en: 'Direct' },
      directMeta: { kk: 'Алтын Орда кептелісі · 120 ₸', ru: 'затор Алтын Орда · 120 ₸', en: 'Altyn Orda jam · 120 KZT' }
    },
    car: {
      primaryName: { kk: 'Негізгі бағыт', ru: 'Основной', en: 'Primary' },
      primaryTag: { kk: 'Алтын Орда арқылы', ru: 'через Алтын Орду', en: 'via Altyn Orda' },
      detourName: { kk: 'Солтүстік айналма', ru: 'Северный объезд', en: 'North bypass' },
      detourMeta: { kk: 'Рысқұлов → Сейфуллин', ru: 'Рыскулова → Сейфуллина', en: 'Ryskulov → Seifullin' }
    },
    promo: {
      title: { kk: '+2°C · Zebra Coffee метро жанында', ru: '+2°C · Zebra Coffee у метро', en: '+2°C · Zebra Coffee by Metro' },
      desc: { kk: 'Ыстық раф −20% · JEDEL коды', ru: 'Горячий раф −20% · код JEDEL', en: 'Hot raf −20% · code JEDEL' }
    }
  },
  altyn_metro: {
    walkStart: {
      coord: [[43.23350, 76.78850], [43.23236, 76.78931]],
      label: { kk: 'Базар → аялдама (140 м)', ru: 'Рынок → остановка (140 м)', en: 'Market → stop (140 m)' }
    },
    walkEnd: {
      coord: [[43.23700, 76.88550], [43.23742, 76.89022]],
      label: { kk: 'Сайран → Абай/ТЦ (220 м)', ru: 'Сайран → Абая (220 м)', en: 'Sairan → Abay (220 m)' }
    },
    bus: {
      relayTitle: { kk: 'Ауысып міну', ru: 'Пересадка', en: 'Transfer' },
      steps: [
        { type: 'walk', badge: { kk: 'Жаяу', ru: 'Пешком', en: 'Walk' }, text: { kk: 'Алтын Орда аялдамасына · 2 мин', ru: 'До остановки Алтын Орда · 2 мин', en: 'To Altyn Orda stop · 2m' } },
        { type: 'bus', badge: { kk: '№ 112', ru: '№ 112', en: '#112' }, text: { kk: 'Б. Момышұлы метросына дейін · 12 мин', ru: 'До ст. м. Момышұлы · 12 мин', en: 'To Momyshuly Metro · 12m' } },
        { type: 'metro', badge: { kk: 'Метро', ru: 'Метро', en: 'Metro' }, text: { kk: 'Сайранға дейін + жаяу 3 мин · 11 мин', ru: 'До Сайрана + пешком 3 мин · 11 мин', en: 'To Sairan + 3m walk · 11m' } }
      ],
      directTitle: { kk: 'Тікелей', ru: 'Прямой', en: 'Direct' },
      directMeta: { kk: 'Райымбек даңғ. · 120 ₸', ru: 'пробки на Райымбека · 120 ₸', en: 'Raiymbek jam · 120 KZT' }
    },
    car: {
      primaryName: { kk: 'Негізгі бағыт', ru: 'Основной', en: 'Primary' },
      primaryTag: { kk: 'Райымбек / Саин', ru: 'Райымбека / Саина', en: 'Raiymbek / Sain' },
      detourName: { kk: 'Оңтүстік айналма', ru: 'Южный объезд', en: 'South bypass' },
      detourMeta: { kk: 'Әшімов → Шаляпин → Жандосов', ru: 'Ашимова → Шаляпина', en: 'Ashimov → Shalyapin' }
    },
    promo: {
      title: { kk: '+2°C · Qaimaq метро кіреберісінде', ru: '+2°C · Qaimaq у входа в метро', en: '+2°C · Qaimaq at Metro' },
      desc: { kk: 'Ыстық шай −20% · JEDEL коды', ru: 'Горячий чай −20% · код JEDEL', en: 'Hot tea −20% · code JEDEL' }
    }
  },
  alfarabi_esentai: {
    walkStart: {
      coord: [[43.19285, 76.88565], [43.19450, 76.88149]],
      label: { kk: 'Саябақ → аялдама (250 м)', ru: 'Парк → остановка (250 м)', en: 'Park → stop (250 m)' }
    },
    walkEnd: {
      coord: [[43.22450, 76.95800], [43.22560, 76.95920]],
      label: { kk: 'BRT → Достық (150 м)', ru: 'BRT → Достык (150 м)', en: 'BRT → Dostyk (150 m)' }
    },
    bus: {
      relayTitle: { kk: 'BRT желісі', ru: 'BRT выделенка', en: 'BRT lane' },
      steps: [
        { type: 'walk', badge: { kk: 'Жаяу', ru: 'Пешком', en: 'Walk' }, text: { kk: 'Саябақтан Тимирязевке · 3 мин', ru: 'От парка до Тимирязева · 3 мин', en: 'Park to Timiryazev · 3m' } },
        { type: 'bus', badge: { kk: '№ 32 BRT', ru: '№ 32 BRT', en: '#32 BRT' }, text: { kk: 'Бөлінген жолақпен · 23 мин · 120 ₸', ru: 'По выделенке Тимирязева · 23 мин', en: 'Dedicated BRT lane · 23m' } }
      ],
      directTitle: { kk: 'Тікелей', ru: 'Прямой', en: 'Direct' },
      directMeta: { kk: 'Әл-Фараби бойымен · 120 ₸', ru: 'по Аль-Фараби · 120 ₸', en: 'via Al-Farabi · 120 KZT' }
    },
    car: {
      primaryName: { kk: 'Әл-Фараби бойымен', ru: 'По Аль-Фараби', en: 'Al-Farabi Ave' },
      primaryTag: { kk: 'тікелей', ru: 'прямой', en: 'direct' },
      detourName: { kk: 'Сәтбаев айналмасы', ru: 'Объезд по Сатпаева', en: 'Satpayev bypass' },
      detourMeta: { kk: 'Жандосов → Абай → Сәтбаев', ru: 'Жандосова → Абая', en: 'Jandosov → Abay' }
    },
    promo: {
      title: { kk: '+2°C · Nedelka (BRT маңында)', ru: '+2°C · Nedelka у BRT', en: '+2°C · Nedelka by BRT' },
      desc: { kk: 'Ыстық латте −20% · JEDEL коды', ru: 'Горячий латте −20% · код JEDEL', en: 'Hot latte −20% · code JEDEL' }
    }
  }
};

const TRAFFIC_ARTERIES = window.JEDEL_TRAFFIC_ARTERIES;
const METRO_LINE = window.JEDEL_METRO_LINE || [];
const ALL_BUSES = window.JEDEL_ALL_BUSES || [];
const ROUTES = window.JEDEL_ROUTES;

const savedLang = localStorage.getItem('jedel_lang');
const state = {
  lang: ['kk', 'ru', 'en'].includes(savedLang) ? savedLang : 'kk',
  activeTab: 'explore',
  routingAlgo: 'dijkstra',
  showDfsZone: false,
  dfsOriginCoord: null,
  followBusNum: null,
  measureMode: false,
  measurePoints: [],
  transitFilter: '',
  lastGraphResult: null,
  mode: 'bus',
  hasActiveRoute: false,
  corridor: 'sdu_dostyk',
  fromPoint: null,
  toPoint: null,
  demoHour: null,
  pendingLocAssign: null,
  direction: 'inbound',
  busChoice: 'relay',
  carChoice: 'primary',
  offsetMin: 0,
  weatherProtected: false,
  shockStage: 0,
  showTraffic: true,
  showAllBuses: false,
  selectedBusNum: null,
  isSatellite: false,
  activeCat: null,
  selectedPoi: null,
  customRoute: null,
  nearestPromoPoi: null,
  nearestPromoDistM: 0,
  userCoord: null,
  userLocLabel: null,
  pickLocationMode: false,
  reportEventMode: false,
  userEvents: []
};

const SLIDER_OFFSETS = [0, 30, 60, 180, 360];
const SLIDER_POSITIONS = [0, 100, 200, 300, 400];

// Exact piece-wise linear mapping so ticks 0, 30m, 1h, 3h, 6h sit directly over 0, 100, 200, 300, 400
function sliderPosToOffset(pos) {
  const clamped = Math.max(0, Math.min(400, Number(pos) || 0));
  const seg = Math.min(3, Math.floor(clamped / 100));
  const frac = (clamped - seg * 100) / 100;
  return Math.round(SLIDER_OFFSETS[seg] + (SLIDER_OFFSETS[seg + 1] - SLIDER_OFFSETS[seg]) * frac);
}

function offsetToSliderPos(offset) {
  const v = Math.max(0, Math.min(360, Number(offset) || 0));
  for (let i = 0; i < SLIDER_OFFSETS.length - 1; i++) {
    if (v <= SLIDER_OFFSETS[i + 1]) {
      const frac = (v - SLIDER_OFFSETS[i]) / (SLIDER_OFFSETS[i + 1] - SLIDER_OFFSETS[i]);
      return Math.round(i * 100 + frac * 100);
    }
  }
  return 400;
}

function snapSliderPos(pos) {
  const idx = Math.max(0, Math.min(4, Math.round((Number(pos) || 0) / 100)));
  return SLIDER_OFFSETS[idx];
}

// Deterministic Almaty bus timetable (06:00 - 22:00, all routes <= 270)
const BUS_TIMETABLE = {
  '2':   { headwayMin: 9,  cycleMin: 34, phaseMin: 1 },
  '5':   { headwayMin: 10, cycleMin: 36, phaseMin: 3 },
  '12':  { headwayMin: 12, cycleMin: 44, phaseMin: 2 },
  '18':  { headwayMin: 9,  cycleMin: 40, phaseMin: 4 },
  '19':  { headwayMin: 10, cycleMin: 38, phaseMin: 5 },
  '25':  { headwayMin: 8,  cycleMin: 36, phaseMin: 2 },
  '29':  { headwayMin: 11, cycleMin: 38, phaseMin: 6 },
  '30':  { headwayMin: 10, cycleMin: 42, phaseMin: 3 },
  '32':  { headwayMin: 7,  cycleMin: 32, phaseMin: 1 },
  '34':  { headwayMin: 9,  cycleMin: 40, phaseMin: 4 },
  '37':  { headwayMin: 8,  cycleMin: 36, phaseMin: 2 },
  '38':  { headwayMin: 11, cycleMin: 40, phaseMin: 4 },
  '45':  { headwayMin: 9,  cycleMin: 38, phaseMin: 5 },
  '48':  { headwayMin: 10, cycleMin: 42, phaseMin: 1 },
  '50':  { headwayMin: 11, cycleMin: 40, phaseMin: 3 },
  '56':  { headwayMin: 10, cycleMin: 34, phaseMin: 6 },
  '57':  { headwayMin: 12, cycleMin: 44, phaseMin: 2 },
  '63':  { headwayMin: 9,  cycleMin: 42, phaseMin: 5 },
  '65':  { headwayMin: 8,  cycleMin: 38, phaseMin: 6 },
  '70':  { headwayMin: 10, cycleMin: 36, phaseMin: 4 },
  '79':  { headwayMin: 9,  cycleMin: 34, phaseMin: 2 },
  '81':  { headwayMin: 10, cycleMin: 38, phaseMin: 1 },
  '86':  { headwayMin: 11, cycleMin: 40, phaseMin: 3 },
  '92':  { headwayMin: 9,  cycleMin: 36, phaseMin: 2 },
  '95':  { headwayMin: 10, cycleMin: 38, phaseMin: 5 },
  '98':  { headwayMin: 11, cycleMin: 42, phaseMin: 4 },
  '99':  { headwayMin: 10, cycleMin: 35, phaseMin: 2 },
  '112': { headwayMin: 10, cycleMin: 34, phaseMin: 5 },
  '118': { headwayMin: 8,  cycleMin: 36, phaseMin: 3 },
  '120': { headwayMin: 9,  cycleMin: 40, phaseMin: 1 },
  '121': { headwayMin: 10, cycleMin: 36, phaseMin: 4 },
  '128': { headwayMin: 11, cycleMin: 44, phaseMin: 6 },
  '135': { headwayMin: 12, cycleMin: 42, phaseMin: 2 },
  '201': { headwayMin: 12, cycleMin: 44, phaseMin: 5 },
  '205': { headwayMin: 13, cycleMin: 46, phaseMin: 3 },
  '224': { headwayMin: 12, cycleMin: 48, phaseMin: 7 },
  '230': { headwayMin: 12, cycleMin: 42, phaseMin: 3 }
};

function getEffectiveDate(offsetMin = state.offsetMin) {
  const now = new Date();
  if (state.demoHour !== null) {
    now.setHours(state.demoHour, 0, 0, 0);
  }
  return new Date(now.getTime() + offsetMin * 60000);
}

function isBusOperatingHour(dateObj) {
  const h = dateObj.getHours() + dateObj.getMinutes() / 60;
  return h >= 6.0 && h < 22.0;
}

function getScheduledBusProgresses(busNum, dateObj) {
  if (!isBusOperatingHour(dateObj)) return [];
  const cfg = BUS_TIMETABLE[busNum] || { headwayMin: 10, cycleMin: 40, phaseMin: 2 };
  const minsSince6 = (dateObj.getHours() - 6) * 60 + dateObj.getMinutes() + dateObj.getSeconds() / 60;
  const count = Math.max(1, Math.min(2, Math.floor(cfg.cycleMin / cfg.headwayMin / 2)));
  const out = [];
  for (let i = 0; i < count; i++) {
    const t = (minsSince6 + cfg.phaseMin + i * (cfg.cycleMin / count)) % cfg.cycleMin;
    out.push(t / cfg.cycleMin);
  }
  return out;
}

function getNextBusMinutes(busNum, dateObj) {
  if (!isBusOperatingHour(dateObj)) return null;
  const cfg = BUS_TIMETABLE[busNum] || { headwayMin: 10, cycleMin: 40, phaseMin: 2 };
  const minsSince6 = (dateObj.getHours() - 6) * 60 + dateObj.getMinutes();
  const rem = cfg.headwayMin - ((minsSince6 + cfg.phaseMin) % cfg.headwayMin);
  return rem === cfg.headwayMin ? 1 : rem;
}

// Restore URL query params if shared
const urlParams = new URLSearchParams(window.location.search);
if (urlParams.get('corridor') && ROUTES[urlParams.get('corridor')]) {
  state.corridor = urlParams.get('corridor');
  state.hasActiveRoute = true;
}
if (urlParams.get('mode') === 'car' || urlParams.get('mode') === 'bus') {
  state.mode = urlParams.get('mode');
}
if (urlParams.has('t') && [0, 15, 30, 60, 120].includes(Number(urlParams.get('t')))) {
  state.offsetMin = Number(urlParams.get('t'));
}

let shockTimer = null;
let trafficLayers = [];
let routeLayers = [];
let stopMarkers = [];
let keyPins = [];
let poiMarkers = [];
let eventMarkers = [];
let busAnimMarkers = [];
let busAnimTimer = null;
let coffeeMarker = null;
let userMarker = null;
let userAccuracyCircle = null;
let shockMarker = null;
let searchTimer = null;

// Initialize Map + Dedicated Z-Index Panes (EPSG:3395 when Yandex JS API is active on localhost -> pixel-perfect sync!)
const wantYandexMap = window.location.hostname === 'localhost' && typeof window.ymaps !== 'undefined';
const map = L.map('map', {
  crs: wantYandexMap ? L.CRS.EPSG3395 : L.CRS.EPSG3857,
  zoomControl: false,
  scrollWheelZoom: true,
  zoomSnap: 1,
  zoomAnimation: !wantYandexMap
}).setView([43.234, 76.890], 12);

map.createPane('trafficPane').style.zIndex = 350;
map.createPane('routePane').style.zIndex = 480;

map.attributionControl.setPrefix(false);
L.control.zoom({ position: 'topright' }).addTo(map);

const osmLayer = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap',
  maxZoom: 19
});
if (!wantYandexMap) osmLayer.addTo(map);

const satLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
  attribution: '&copy; Esri',
  maxZoom: 19
});

const mapEl = document.getElementById('map');
let tileErrorCount = 0;
osmLayer.on('tileerror', () => {
  tileErrorCount += 1;
  if (tileErrorCount >= 4) mapEl.classList.add('tiles-fallback');
});

// Live Yandex Maps 2.1 Underlay + Real Yandex Traffic + Satellite Sync
let ymapsReady = false;
let yandexMap = null;
let yandexMapActive = false;
let yandexTrafficProvider = null;

function syncYandexViewport() {
  if (!yandexMap || !yandexMapActive) return;
  const c = map.getCenter();
  const z = Math.round(map.getZoom());
  yandexMap.setCenter([c.lat, c.lng], z, { duration: 0, checkZoomRange: false });
}

function syncYandexTrafficLayer() {
  if (!yandexTrafficProvider || !yandexMap || !yandexMapActive) return;
  const showRealYandexTraffic = state.showTraffic && state.offsetMin === 0 && state.demoHour === null;
  yandexTrafficProvider.setMap(showRealYandexTraffic ? yandexMap : null);
}

function syncYandexMapType() {
  if (!yandexMap || !yandexMapActive) return;
  yandexMap.setType(state.isSatellite ? 'yandex#hybrid' : 'yandex#map');
}

function initYandexBridge() {
  if (!wantYandexMap || typeof window.ymaps === 'undefined' || !window.ymaps.ready) {
    if (!map.hasLayer(osmLayer)) osmLayer.addTo(map);
    return;
  }
  const fallbackTimer = setTimeout(() => {
    if (!yandexMapActive && !map.hasLayer(osmLayer)) {
      osmLayer.addTo(map);
    }
  }, 4500);

  window.ymaps.ready(() => {
    ymapsReady = true;
    try {
      const c = map.getCenter();
      yandexMap = new window.ymaps.Map('yandexBgMap', {
        center: [c.lat, c.lng],
        zoom: Math.round(map.getZoom()),
        controls: [],
        type: state.isSatellite ? 'yandex#hybrid' : 'yandex#map'
      }, {
        suppressMapOpenBlock: true,
        yandexMapDisablePoiInteractivity: true
      });
      yandexTrafficProvider = new window.ymaps.traffic.provider.Actual({}, { infoLayerShown: true });
      yandexMapActive = true;
      clearTimeout(fallbackTimer);
      mapEl.classList.add('yandex-active');
      if (map.hasLayer(osmLayer)) map.removeLayer(osmLayer);
      syncYandexTrafficLayer();
      syncYandexViewport();
      renderCityTraffic();
    } catch {
      if (!map.hasLayer(osmLayer)) osmLayer.addTo(map);
    }
  });
}

map.on('move zoom moveend zoomend', syncYandexViewport);
window.addEventListener('resize', () => {
  map.invalidateSize();
  if (yandexMap && yandexMapActive) {
    yandexMap.container.fitToViewport();
    syncYandexViewport();
  }
});
initYandexBridge();

function computeAlmatyTraffic(offsetMin = state.offsetMin, direction = state.direction, corridorId = state.corridor) {
  const target = getEffectiveDate(offsetMin);
  const hour = target.getHours() + target.getMinutes() / 60;
  const hh = String(target.getHours()).padStart(2, '0');
  const mm = String(target.getMinutes()).padStart(2, '0');
  const timeStr = `${hh}:${mm}`;

  let base = 4;
  if (hour >= 7.5 && hour < 10.5) {
    base = direction === 'inbound' ? 8 : 4;
  } else if (hour >= 10.5 && hour < 12.0) {
    base = direction === 'inbound' ? 6 : 4;
  } else if (hour >= 12.0 && hour < 16.0) {
    base = 5;
  } else if (hour >= 16.0 && hour < 17.5) {
    base = direction === 'outbound' ? 7 : 5;
  } else if (hour >= 17.5 && hour < 20.5) {
    base = direction === 'outbound' ? 9 : 6;
  } else if (hour >= 20.5 && hour < 22.0) {
    base = direction === 'outbound' ? 5 : 3;
  } else {
    base = 2;
  }

  if (corridorId === 'altyn_metro' && base >= 4 && base < 9) base += 1;
  if (state.shockStage > 0 || state.userEvents.length > 0) base += 1;

  return {
    score: Math.min(10, Math.max(1, base)),
    timeStr,
    hour
  };
}

function getTrafficScore() {
  return computeAlmatyTraffic().score;
}

function getScoreClass(score) {
  if (score <= 4) return 'score-low';
  if (score <= 6) return 'score-med';
  if (score <= 8) return 'score-high';
  return 'score-jam';
}

function getTrafficColor(load) {
  if (load >= 0.85) return '#DC2626';
  if (load >= 0.72) return '#EA580C';
  if (load >= 0.56) return '#EAB308';
  if (load >= 0.42) return '#84CC16';
  return '#16A34A';
}

function distSqCoord(a, b) {
  const dLat = a[0] - b[0];
  const dLon = a[1] - b[1];
  return dLat * dLat + dLon * dLon;
}

function renderCityTraffic() {
  trafficLayers.forEach((l) => map.removeLayer(l));
  trafficLayers = [];
  syncYandexTrafficLayer();
  if (!state.showTraffic) return;
  // When live Yandex Traffic is active for "Now", let real Yandex Traffic shine without doubling lines!
  if (yandexMapActive && state.offsetMin === 0 && state.demoHour === null) return;

  const { score } = computeAlmatyTraffic();
  const tFactor = Math.max(0, (score - 3) / 7);
  TRAFFIC_ARTERIES.forEach((artery) => {
    artery.segments.forEach((seg) => {
      let eventBoost = 0;
      if (state.userEvents.length > 0) {
        const midPt = seg.coords[Math.floor(seg.coords.length / 2)];
        for (const ev of state.userEvents) {
          const evCoord = Array.isArray(ev) ? ev : [ev.lat, ev.lon];
          const dSq = distSqCoord(midPt, evCoord);
          if (dSq < 0.00028) {
            eventBoost = Math.max(eventBoost, 0.46);
          } else if (dSq < 0.0009) {
            eventBoost = Math.max(eventBoost, 0.28);
          }
        }
      }
      const load = Math.min(1, seg.baseLoad * 0.68 + seg.growth * tFactor + eventBoost);
      const color = getTrafficColor(load);
      const line = L.polyline(seg.coords, {
        pane: 'trafficPane',
        color,
        weight: eventBoost > 0 ? 3.2 : 2.1,
        opacity: eventBoost > 0 ? 0.85 : 0.62,
        lineCap: 'round',
        lineJoin: 'round',
        interactive: false
      }).addTo(map);
      trafficLayers.push(line);
    });
  });
}

function drawCasedLine(coords, color, weight, options = {}) {
  const cleanWeight = Math.max(2, Math.min(3.8, weight * 0.82));
  const line = L.polyline(coords, {
    pane: 'routePane',
    color,
    weight: cleanWeight,
    opacity: options.opacity ?? 0.92,
    dashArray: options.dashArray || null,
    lineCap: 'round',
    lineJoin: 'round',
    interactive: Boolean(options.onClick)
  }).addTo(map);

  if (options.onClick) line.on('click', options.onClick);
  routeLayers.push(line);
  return line;
}

function addEndpointPins(originCoord, destCoord) {
  const pinA = L.marker(originCoord, {
    icon: L.divIcon({
      className: 'clean-div-icon',
      html: '<div class="ab-map-pin is-a">А</div>',
      iconSize: [22, 22],
      iconAnchor: [11, 11]
    }),
    zIndexOffset: 700
  }).addTo(map);

  const pinB = L.marker(destCoord, {
    icon: L.divIcon({
      className: 'clean-div-icon',
      html: '<div class="ab-map-pin is-b">Б</div>',
      iconSize: [22, 22],
      iconAnchor: [11, 11]
    }),
    zIndexOffset: 700
  }).addTo(map);

  keyPins.push(pinA, pinB);
}

function addRouteLabelPill(coords, text, isMuted = false, onClick = null, fraction = 0.48) {
  const mid = coords[Math.floor(coords.length * fraction)];
  const pill = L.marker(mid, {
    icon: L.divIcon({
      className: 'clean-div-icon',
      html: `<div class="route-map-pill ${isMuted ? 'is-muted' : ''}">${text}</div>`,
      iconSize: [0, 0]
    }),
    zIndexOffset: isMuted ? 600 : 750,
    interactive: Boolean(onClick)
  }).addTo(map);

  if (onClick) pill.on('click', onClick);
  keyPins.push(pill);
}

function addCoffeePin(cData, meta) {
  const spot = cData.coffeeSpot;
  coffeeMarker = L.marker(spot.coord, {
    icon: L.divIcon({
      className: 'clean-div-icon',
      html: `<div class="coffee-map-pin"><svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M17 8h1a4 4 0 0 1 0 8h-1M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`,
      iconSize: [28, 28],
      iconAnchor: [14, 14]
    }),
    zIndexOffset: 800
  }).addTo(map);

  coffeeMarker.bindPopup(
    `<strong>${spot.brand}</strong><br/>` +
    `<span style="color:#5C5E63">${pickText(spot.distance)}</span><br/>` +
    `<span style="color:#15803D;font-weight:600">${pickText(meta.promo.title)}</span><br/>` +
    `<small>${pickText(spot.promo)}</small>`
  );
  keyPins.push(coffeeMarker);
}

// Realistic scheduled-speed bus indicators (city speed ~18-22 km/h, slower in jams)
function stopBusAnimation() {
  if (busAnimTimer) {
    clearInterval(busAnimTimer);
    busAnimTimer = null;
  }
  busAnimMarkers.forEach((b) => map.removeLayer(b.marker));
  busAnimMarkers = [];
}

function startBusAnimation() {
  stopBusAnimation();
  if (state.mode !== 'bus' || state.customRoute || !state.hasActiveRoute) return;

  const targetDate = getEffectiveDate();
  if (!isBusOperatingHour(targetDate)) return; // Buses operate strictly 06:00 - 22:00

  const cData = ROUTES[state.corridor];
  const relayCoords = dirCoords(cData.bus.relay.busLeg);
  const directCoords = dirCoords(cData.bus.direct.busLeg);
  const relayNum = state.corridor === 'sdu_dostyk' ? '230' : state.corridor === 'altyn_metro' ? '112' : '32';
  const directNum = state.corridor === 'sdu_dostyk' ? '459' : state.corridor === 'altyn_metro' ? '459' : '38';

  const specs = [];
  getScheduledBusProgresses(relayNum, targetDate).forEach((p) => {
    specs.push({ coords: relayCoords, num: relayNum, progress: p });
  });
  getScheduledBusProgresses(directNum, targetDate).forEach((p) => {
    specs.push({ coords: directCoords, num: directNum, progress: p });
  });

  const hh = String(targetDate.getHours()).padStart(2, '0');
  const mm = String(targetDate.getMinutes()).padStart(2, '0');
  const schedNote = state.lang === 'kk'
    ? `Кесте бойынша (${hh}:${mm})`
    : state.lang === 'ru'
      ? `По расписанию (${hh}:${mm})`
      : `Timetable (${hh}:${mm})`;

  specs.forEach((sp) => {
    const idx = Math.floor(sp.progress * (sp.coords.length - 1));
    const marker = L.marker(sp.coords[idx], {
      icon: L.divIcon({
        className: 'clean-div-icon',
        html: `<div class="live-bus-pill"><span>${sp.num}</span></div>`,
        iconSize: [0, 0]
      }),
      zIndexOffset: 770
    }).addTo(map);
    marker.bindTooltip(`№${sp.num} · ${schedNote}`, { className: 'stop-tip', direction: 'top', offset: [0, -8] });
    busAnimMarkers.push({ ...sp, marker });
  });

  // Refresh deterministically from wall clock every 2 seconds (no fake racing speed)
  busAnimTimer = setInterval(() => {
    const dNow = getEffectiveDate();
    if (!isBusOperatingHour(dNow)) {
      stopBusAnimation();
      return;
    }
    const rProgs = getScheduledBusProgresses(relayNum, dNow);
    const dProgs = getScheduledBusProgresses(directNum, dNow);
    let rIdx = 0;
    let dIdx = 0;
    busAnimMarkers.forEach((b) => {
      const p = b.num === relayNum ? (rProgs[rIdx++] ?? b.progress) : (dProgs[dIdx++] ?? b.progress);
      b.progress = p;
      const idx = Math.floor(p * (b.coords.length - 1));
      b.marker.setLatLng(b.coords[idx]);
    });
  }, 2000);
}

function dirCoords(coords) {
  if (!Array.isArray(coords)) return [];
  return state.direction === 'outbound' ? [...coords].reverse() : coords;
}

function getAltBusCoords() {
  const b = ALL_BUSES.find((x) => x.num === (state.corridor === 'alfarabi_esentai' ? '65' : '118'));
  return b ? dirCoords(b.coords) : dirCoords(ROUTES[state.corridor].bus.relay.busLeg);
}

function renderZoomStops() {
  stopMarkers.forEach((m) => map.removeLayer(m));
  stopMarkers = [];

  if (map.getZoom() < 14 || state.customRoute || state.selectedBusNum || state.showAllBuses) return;

  const cData = ROUTES[state.corridor];
  let activeStops;
  let strokeColor;

  if (state.mode === 'bus') {
    activeStops = state.busChoice === 'relay'
      ? cData.bus.relay.stops
      : state.busChoice === 'direct'
        ? cData.bus.direct.stops
        : cData.bus.relay.stops.slice(0, 4);
    strokeColor = state.busChoice === 'direct' ? '#EA580C' : '#2563EB';
  } else {
    activeStops = state.carChoice === 'primary' ? cData.car.primary.stops : cData.car.detour.stops;
    strokeColor = state.carChoice === 'primary' ? '#111111' : '#16A34A';
  }

  const orderedStops = state.direction === 'outbound' ? [...activeStops].reverse() : activeStops;
  const maxEta = orderedStops[0]?.etaMin || 0;
  const minUnit = state.lang === 'en' ? 'min' : 'мин';
  orderedStops.forEach((stop, idx) => {
    if (idx === 0 || idx === orderedStops.length - 1) return;
    const eta = state.direction === 'outbound' ? Math.max(0, maxEta - stop.etaMin) : stop.etaMin;
    const marker = L.circleMarker(stop.coord, {
      radius: stop.isHub ? 6 : 4.5,
      fillColor: '#FFFFFF',
      color: strokeColor,
      weight: stop.isHub ? 2.6 : 2,
      fillOpacity: 1
    }).addTo(map);

    marker.bindTooltip(`${pickText(stop.name)} · +${eta} ${minUnit}`, {
      className: 'stop-tip',
      direction: 'top',
      offset: [0, -6]
    });
    stopMarkers.push(marker);
  });
}

let allBusLayers = [];

function addDirectionArrows(coords, targetList, fractions = [0.28, 0.72]) {
  if (!coords || coords.length < 4) return;
  const svg = '<svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M3 8.5L6 3.5L9 8.5" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  fractions.forEach((f) => {
    const idx = Math.max(0, Math.min(coords.length - 2, Math.floor(coords.length * f)));
    const p1 = coords[idx];
    const p2 = coords[idx + 1];
    const angle = 90 - (Math.atan2(p2[0] - p1[0], p2[1] - p1[1]) * 180) / Math.PI;
    const arrow = L.marker(p1, {
      icon: L.divIcon({
        className: 'clean-div-icon',
        html: `<div class="bus-dir-arrow" style="transform:rotate(${angle.toFixed(1)}deg)">${svg}</div>`,
        iconSize: [14, 14],
        iconAnchor: [7, 7]
      }),
      interactive: false,
      zIndexOffset: 760
    }).addTo(map);
    targetList.push(arrow);
  });
}

function renderAllCityBuses() {
  allBusLayers.forEach((l) => map.removeLayer(l));
  allBusLayers = [];
  if (!state.showAllBuses && !state.selectedBusNum) return;

  const list = state.selectedBusNum
    ? ALL_BUSES.filter((b) => b.num === state.selectedBusNum)
    : ALL_BUSES;

  list.forEach((b) => {
    const isSelected = b.num === state.selectedBusNum;
    const line = L.polyline(b.coords, {
      pane: 'routePane',
      color: b.color,
      weight: isSelected ? 4.8 : 2.8,
      opacity: isSelected ? 0.96 : 0.78,
      lineCap: 'round',
      lineJoin: 'round'
    }).addTo(map);
    line.bindTooltip(pickText(b.title), { sticky: true });
    allBusLayers.push(line);

    addDirectionArrows(b.coords, allBusLayers, isSelected ? [0.22, 0.5, 0.78] : [0.35, 0.7]);

    const mid = b.coords[Math.floor(b.coords.length * 0.5)];
    const pill = L.marker(mid, {
      icon: L.divIcon({
        className: 'clean-div-icon',
        html: `<div class="live-bus-pill" style="background:${b.color}"><span>${b.num}</span></div>`,
        iconSize: [0, 0]
      }),
      zIndexOffset: isSelected ? 890 : 740
    }).addTo(map);
    pill.bindTooltip(pickText(b.title), { className: 'stop-tip', direction: 'top' });
    allBusLayers.push(pill);
  });
}

function renderPoiPins() {
  poiMarkers.forEach((m) => map.removeLayer(m));
  poiMarkers = [];
  mapEl.classList.toggle('map-dimmed', Boolean(state.activeCat));
  if (!state.activeCat) return;

  // When Metro category is active, draw the straight Line 1 route along Abay -> Almaly -> Arbat
  if (state.activeCat === 'metro' && METRO_LINE.length > 0) {
    const metroCoords = METRO_LINE.map((s) => s.coord);
    const mLine = L.polyline(metroCoords, {
      color: '#0D9488',
      weight: 4,
      opacity: 0.9,
      dashArray: '8, 6'
    }).addTo(map);
    poiMarkers.push(mLine);

    METRO_LINE.forEach((st) => {
      const m = L.circleMarker(st.coord, {
        radius: 5.5,
        fillColor: '#FFFFFF',
        color: '#0D9488',
        weight: 2.5,
        fillOpacity: 1
      }).addTo(map);
      m.bindTooltip(pickText(st.name), { className: 'stop-tip', direction: 'top', offset: [0, -6] });
      poiMarkers.push(m);
    });
    return;
  }

  const sergekSvg = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M23 7l-7 5 7 5V7z" fill="currentColor"/><rect x="1" y="5" width="15" height="14" rx="2" stroke="currentColor" stroke-width="2"/></svg>';
  const badgeMap = { mall: 'ТЦ', coffee: 'C', metro: 'M', pharmacy: '+' };
  LOCAL_POIS.filter((p) => p.cat === state.activeCat).forEach((poi) => {
    const html = poi.cat === 'sergek'
      ? `<div class="sergek-pin-box">${sergekSvg}</div>`
      : `<div class="poi-map-pin">${badgeMap[poi.cat] || 'P'}</div>`;
    const marker = L.marker(poi.coord, {
      icon: L.divIcon({
        className: 'clean-div-icon',
        html,
        iconSize: [24, 24],
        iconAnchor: [12, 12]
      }),
      zIndexOffset: 820
    }).addTo(map);

    marker.bindTooltip(pickText(poi.title), { className: 'stop-tip', direction: 'top', offset: [0, -10] });
    marker.on('click', () => selectPlace(poi));
    poiMarkers.push(marker);
  });
}

function haversineMeters(a, b) {
  const R = 6371000;
  const dLat = ((b[0] - a[0]) * Math.PI) / 180;
  const dLon = ((b[1] - a[1]) * Math.PI) / 180;
  const lat1 = (a[0] * Math.PI) / 180;
  const lat2 = (b[0] * Math.PI) / 180;
  const s = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(s), Math.sqrt(1 - s));
}

function minDistToPolylineMeters(pt, polyline) {
  if (!polyline || polyline.length === 0) return Infinity;
  const step = Math.max(1, Math.floor(polyline.length / 60));
  let best = Infinity;
  for (let i = 0; i < polyline.length; i += step) {
    const d = haversineMeters(pt, polyline[i]);
    if (d < best) best = d;
  }
  const dLast = haversineMeters(pt, polyline[polyline.length - 1]);
  return Math.min(best, dLast);
}

function getActiveRoutePolyline() {
  if (state.customRoute) {
    const cr = state.customRoute;
    if (state.mode === 'car') {
      return state.carChoice === 'detour' && cr.bypass ? cr.bypass.coords : cr.coords;
    }
    if (state.busChoice === 'alt' && cr.alt) return cr.alt.coords;
    if (state.busChoice === 'alt2' && cr.bypass) return cr.bypass.coords;
    return cr.coords;
  }
  if (!state.hasActiveRoute) return [];
  const cData = ROUTES[state.corridor];
  if (!cData) return [];
  if (state.mode === 'car') {
    return state.carChoice === 'detour' ? cData.car.detour.coords : cData.car.primary.coords;
  }
  if (state.busChoice === 'direct') return cData.bus.direct.busLeg;
  if (state.busChoice === 'alt' && cData.bus.altCoords) return cData.bus.altCoords;
  if (state.busChoice === 'alt2' && cData.bus.alt2Coords) return cData.bus.alt2Coords;
  return [...cData.bus.relay.busLeg, ...(cData.bus.relay.metroLeg || [])];
}

function findNearestPromoPoi(routeCoords) {
  if (!routeCoords || routeCoords.length < 2) return null;
  const cafes = LOCAL_POIS.filter((p) => p.cat === 'coffee');
  const pool = cafes.length > 0 ? cafes : LOCAL_POIS;
  let bestPoi = null;
  let bestDist = Infinity;
  for (const poi of pool) {
    const d = minDistToPolylineMeters(poi.coord, routeCoords);
    if (d < bestDist) {
      bestDist = d;
      bestPoi = poi;
    }
  }
  return bestPoi ? { poi: bestPoi, distM: Math.round(bestDist) } : null;
}

function isRouteCongested(routeCoords) {
  const { score } = computeAlmatyTraffic();
  if (state.shockStage > 0) return true;
  if (score >= 6) return true;
  if (routeCoords && routeCoords.length > 1 && scoreRouteCongestion(routeCoords) > 0) return true;
  return false;
}

function findNearestPointOnPolyline(polyline, pt) {
  if (!polyline || polyline.length === 0) return pt;
  let best = polyline[0];
  let bestD = Infinity;
  for (let i = 0; i < polyline.length; i++) {
    const d = haversineMeters(pt, polyline[i]);
    if (d < bestD) {
      bestD = d;
      best = polyline[i];
    }
  }
  return best;
}

async function fetchFootWalk(a, b) {
  const distM = Math.round(haversineMeters(a, b));
  if (distM < 25) return { coords: [a, b], distM, walkMin: 1 };
  try {
    const url = `https://routing.openstreetmap.de/routed-foot/route/v1/foot/${a[1]},${a[0]};${b[1]},${b[0]}?overview=full&geometries=geojson`;
    const res = await fetch(url, { signal: AbortSignal.timeout(3500) });
    if (res.ok) {
      const d = await res.json();
      if (d.code === 'Ok' && d.routes && d.routes[0]) {
        const coords = d.routes[0].geometry.coordinates.map(([lon, lat]) => [lat, lon]);
        const meters = Math.round(d.routes[0].distance || distM);
        return {
          coords: [a, ...coords, b],
          distM: meters,
          walkMin: Math.max(1, Math.round(meters / 75))
        };
      }
    }
  } catch {}
  return { coords: [a, b], distM, walkMin: Math.max(1, Math.round(distM / 75)) };
}

function findNearestArteryStop(pt) {
  let best = null;
  let bestD = Infinity;
  (TRAFFIC_ARTERIES || []).forEach((art) => {
    (art.segments || []).forEach((seg) => {
      for (let i = 0; i < seg.coords.length; i += 2) {
        const d = haversineMeters(pt, seg.coords[i]);
        if (d < bestD) {
          bestD = d;
          best = seg.coords[i];
        }
      }
    });
  });
  return best ? { coord: best, distM: bestD } : null;
}

function findMatchingCityBuses(fromCoord, toCoord) {
  const realBuses = (ALL_BUSES || []).filter((b) => b.num !== '224' && b.num !== '30');
  if (realBuses.length === 0) {
    return { hasDirect: false, relay: '230 → 38', direct: null, alt: '230 → 135', bypass: '230 → 48', leg1Bus: null, leg2Bus: null };
  }

  const withDist = realBuses.map((b) => ({
    num: b.num,
    dFrom: minDistToPolylineMeters(fromCoord, b.coords),
    dTo: minDistToPolylineMeters(toCoord, b.coords),
    coords: b.coords
  }));

  // True direct bus exists ONLY if one bus passes within 950m of BOTH origin and destination
  const directCandidates = withDist
    .filter((b) => b.dFrom <= 950 && b.dTo <= 950)
    .sort((a, b) => (a.dFrom + a.dTo) - (b.dFrom + b.dTo));
  const hasDirect = directCandidates.length > 0;
  const directBusObj = hasDirect ? directCandidates[0] : null;

  // Origin buses (closest to A) and Destination buses (closest to B, distinct from origin bus)
  const fromSorted = [...withDist].sort((a, b) => a.dFrom - b.dFrom);
  const leg1Obj = fromSorted[0] || null;
  const leg1 = leg1Obj?.num || '230';

  // Prefer main-avenue trunk buses (like #38 on Al-Farabi) when within 700m of destination
  const toSorted = [...withDist]
    .filter((b) => b.num !== leg1)
    .sort((a, b) => {
      const aPri = a.num === '38' && a.dTo <= 750 ? a.dTo - 350 : a.dTo;
      const bPri = b.num === '38' && b.dTo <= 750 ? b.dTo - 350 : b.dTo;
      return aPri - bPri;
    });

  const leg2aObj = toSorted[0] || null;
  const leg2a = leg2aObj?.num || '38';
  const leg2b = toSorted[1]?.num || '48';
  const leg2c = toSorted[2]?.num || '63';

  const destNearMetro = METRO_LINE.some((m) => haversineMeters(toCoord, m.coord) < 900);
  const origNearMetro = METRO_LINE.some((m) => haversineMeters(fromCoord, m.coord) < 900);
  const useMetro = destNearMetro && !origNearMetro;

  return {
    hasDirect,
    direct: directBusObj ? directBusObj.num : null,
    relay: hasDirect ? `№${directBusObj.num}` : (useMetro ? `${leg1} + Метро` : `${leg1} → ${leg2a}`),
    alt: `${leg1} → ${leg2b}`,
    bypass: `${leg1} → ${leg2c}`,
    leg1Bus: hasDirect ? directBusObj : leg1Obj,
    leg2Bus: hasDirect ? directBusObj : leg2aObj
  };
}

function addDynamicPromoPin(promoResult) {
  if (!promoResult || !promoResult.poi) return;
  const poi = promoResult.poi;
  const distText = promoResult.distM < 1000
    ? `${promoResult.distM} м`
    : `${(promoResult.distM / 1000).toFixed(1)} км`;
  const shortName = pickText(poi.title).split('(')[0].trim();
  const safeName = shortName.replace(/[<>&"]/g, '');
  coffeeMarker = L.marker(poi.coord, {
    icon: L.divIcon({
      className: 'clean-div-icon',
      html: `<div class="map-promo-pill"><span class="map-promo-tag">-20%</span><span>${safeName}</span></div>`,
      iconSize: [0, 0],
      iconAnchor: [0, 0]
    }),
    zIndexOffset: 840
  }).addTo(map);
  const popupNode = document.createElement('div');
  const titleEl = document.createElement('strong');
  titleEl.textContent = pickText(poi.title);
  const distEl = document.createElement('span');
  distEl.textContent = `${distText} · ${pickText(poi.sub)}`;
  const promoEl = document.createElement('small');
  promoEl.style.color = '#92400E';
  promoEl.textContent = state.lang === 'kk' ? '-20% · JEDEL коды' : state.lang === 'ru' ? '-20% · код JEDEL' : '-20% · code JEDEL';
  popupNode.append(titleEl, document.createElement('br'), distEl, document.createElement('br'), promoEl);
  coffeeMarker.bindPopup(popupNode, { offset: [0, -18] });
  keyPins.push(coffeeMarker);
}

function renderMap() {
  routeLayers.forEach((l) => map.removeLayer(l));
  routeLayers = [];
  keyPins.forEach((p) => map.removeLayer(p));
  keyPins = [];
  coffeeMarker = null;

  renderCityTraffic();
  renderAllCityBuses();
  renderPoiPins();

  // Hide corridor routes when inspecting a searched bus, all city buses, or on clean startup
  if (state.selectedBusNum || state.showAllBuses || (!state.hasActiveRoute && !state.customRoute)) {
    stopBusAnimation();
    renderZoomStops();
    return;
  }

  // If user built a custom route A -> B (with dynamic Direct / Backup / Bypass when congested)
  if (state.customRoute) {
    const cr = state.customRoute;
    const congested = isRouteCongested(cr.coords);
    let activeCoords = cr.coords;
    let activeColor = '#2563EB';
    let activeLabel = `${cr.distKm} км`;

    if (state.mode === 'car') {
      if (congested && cr.bypass) {
        if (state.carChoice === 'detour') {
          drawCasedLine(cr.coords, '#94A3B8', 2.8, { opacity: 0.72, onClick: () => selectCarRoute('primary') });
          activeCoords = cr.bypass.coords;
          activeColor = '#16A34A';
          activeLabel = `${cr.bypass.distKm} км`;
        } else {
          drawCasedLine(cr.bypass.coords, '#94A3B8', 2.8, { opacity: 0.72, onClick: () => selectCarRoute('detour') });
          activeColor = '#EA580C';
        }
      } else {
        activeColor = '#16A34A';
      }
    } else {
      if (congested) {
        if (state.busChoice === 'alt' && cr.alt) {
          drawCasedLine(cr.coords, '#94A3B8', 2.6, { opacity: 0.65, onClick: () => selectBusRoute('direct') });
          activeCoords = cr.alt.coords;
          activeLabel = `${cr.buses.alt} · ${cr.alt.distKm} км`;
        } else if (state.busChoice === 'alt2' && cr.bypass) {
          drawCasedLine(cr.coords, '#94A3B8', 2.6, { opacity: 0.65, onClick: () => selectBusRoute('direct') });
          activeCoords = cr.bypass.coords;
          activeLabel = `${cr.buses.bypass} · ${cr.bypass.distKm} км`;
        } else if (state.busChoice === 'direct') {
          if (cr.alt) drawCasedLine(cr.alt.coords, '#94A3B8', 2.6, { opacity: 0.65, onClick: () => selectBusRoute('alt') });
          activeColor = '#EA580C';
          activeLabel = `№${cr.buses.direct} · ${cr.distKm} км`;
        } else {
          if (cr.alt) drawCasedLine(cr.alt.coords, '#94A3B8', 2.6, { opacity: 0.65, onClick: () => selectBusRoute('alt') });
          activeLabel = `${cr.buses.relay} · ${cr.distKm} км`;
        }
      } else {
        activeLabel = `${cr.buses.hasDirect ? '№' + cr.buses.direct : cr.buses.relay} · ${cr.distKm} км`;
      }
    }

    // In Bus mode: draw walkStart (A -> road stop), bus road leg (stop -> stop), walkEnd (road stop -> B)
    if (state.mode === 'bus' && cr.busCoords && cr.busCoords.length > 1) {
      const busLine = (congested && state.busChoice === 'alt' && cr.alt)
        ? cr.alt.coords
        : (congested && state.busChoice === 'alt2' && cr.bypass)
          ? cr.bypass.coords
          : cr.busCoords;

      if (cr.walkStart && cr.walkStart.coords.length > 1) {
        drawCasedLine(cr.walkStart.coords, '#475569', 2.8, { dashArray: '3, 6', opacity: 0.9 });
      }
      if (cr.walkEnd && cr.walkEnd.coords.length > 1) {
        drawCasedLine(cr.walkEnd.coords, '#475569', 2.8, { dashArray: '3, 6', opacity: 0.9 });
      }
      drawCasedLine(busLine, activeColor, 4.2);
      addDirectionArrows(busLine, keyPins, [0.25, 0.55, 0.8]);
      addRouteLabelPill(busLine, activeLabel, false);

      // Draw crisp roadside boarding & alighting stop markers
      [
        { coord: cr.boardStop, label: state.lang === 'kk' ? 'Отыру аялдамасы' : state.lang === 'ru' ? 'Остановка посадки' : 'Boarding stop' },
        { coord: cr.alightStop, label: state.lang === 'kk' ? 'Түсу аялдамасы' : state.lang === 'ru' ? 'Остановка высадки' : 'Alighting stop' }
      ].forEach((st) => {
        if (!st.coord) return;
        const m = L.circleMarker(st.coord, {
          radius: 5.5,
          fillColor: '#FFFFFF',
          color: '#2563EB',
          weight: 2.5,
          fillOpacity: 1
        }).addTo(map);
        m.bindTooltip(st.label, { className: 'stop-tip', direction: 'top', offset: [0, -6] });
        keyPins.push(m);
      });

      addEndpointPins(cr.fromCoord, cr.toCoord);
    } else {
      drawCasedLine(activeCoords, activeColor, 4.2);
      addDirectionArrows(activeCoords, keyPins, [0.25, 0.55, 0.8]);
      addEndpointPins(activeCoords[0], activeCoords[activeCoords.length - 1]);
      addRouteLabelPill(activeCoords, activeLabel, false);
    }
    if (state.nearestPromoPoi) {
      addDynamicPromoPin({ poi: state.nearestPromoPoi, distM: state.nearestPromoDistM });
    }
    stopBusAnimation();
    renderZoomStops();
    return;
  }

  const cData = ROUTES[state.corridor];
  const meta = corridorText[state.corridor];
  const { score } = computeAlmatyTraffic();
  const timeMult = Math.max(0, (score - 3) / 7);

  if (state.mode === 'bus') {
    const relay = cData.bus.relay;
    const direct = cData.bus.direct;
    const relayLeg = dirCoords(relay.busLeg);
    const metroLeg = dirCoords(relay.metroLeg);
    const directLeg = dirCoords(direct.busLeg);

    // Legal foot-routed walking segments + short transfer trolleybus/bus (#5 / #118) strictly stitched
    const rawWalkStart = cData.walkStart || (meta.walkStart ? meta.walkStart.coord : null);
    const rawWalkTransfer = cData.walkTransfer || null;
    const rawTransferBus = cData.transferBusLeg || null;
    const rawWalkEnd = cData.walkEnd || (meta.walkEnd ? meta.walkEnd.coord : null);
    const walkStartCoords = state.direction === 'outbound' ? dirCoords(rawWalkEnd) : rawWalkStart;
    const walkTransferCoords = state.direction === 'outbound' ? dirCoords(rawWalkTransfer) : rawWalkTransfer;
    const transferBusCoords = state.direction === 'outbound' ? dirCoords(rawTransferBus) : rawTransferBus;
    const walkEndCoords = state.direction === 'outbound' ? dirCoords(rawWalkStart) : rawWalkEnd;
    if (walkStartCoords && walkStartCoords.length > 1 && state.busChoice === 'relay') {
      drawCasedLine(walkStartCoords, '#475569', 2.8, { dashArray: '3, 6', haloOpacity: 0.75 });
    }
    if (transferBusCoords && transferBusCoords.length > 1 && state.busChoice === 'relay') {
      drawCasedLine(transferBusCoords, '#7C3AED', 4);
      addRouteLabelPill(transferBusCoords, 'Тр. 5 / 118', false, null, 0.5);
    } else if (walkTransferCoords && walkTransferCoords.length > 1 && state.busChoice === 'relay') {
      drawCasedLine(walkTransferCoords, '#475569', 2.8, { dashArray: '3, 6', haloOpacity: 0.75 });
    }
    if (walkEndCoords && walkEndCoords.length > 1 && state.busChoice === 'relay') {
      drawCasedLine(walkEndCoords, '#475569', 2.8, { dashArray: '3, 6', haloOpacity: 0.75 });
    }

    if (state.busChoice === 'relay') {
      drawCasedLine(directLeg, '#94A3B8', 2.8, {
        opacity: 0.75,
        haloOpacity: 0.7,
        onClick: () => selectBusRoute('direct')
      });
      addRouteLabelPill(directLeg, pickText(direct.badge), true, () => selectBusRoute('direct'), 0.66);

      drawCasedLine(relayLeg, '#2563EB', 4);
      addDirectionArrows(relayLeg, keyPins, [0.22, 0.55, 0.85]);
      if (metroLeg.length > 0) {
        drawCasedLine(metroLeg, '#0D9488', 4, { dashArray: '6, 6' });
      }
      addRouteLabelPill(relayLeg, pickText(relay.badge), false, null, 0.34);

      if (relay.hubCoord) {
        const hubPin = L.marker(relay.hubCoord, {
          icon: L.divIcon({
            className: 'clean-div-icon',
            html: `<div class="hub-map-pill">${relay.hubBadge}</div>`,
            iconSize: [20, 20],
            iconAnchor: [10, 10]
          }),
          zIndexOffset: 760
        }).addTo(map);
        keyPins.push(hubPin);
      }

      const startCoord = walkStartCoords && walkStartCoords.length ? walkStartCoords[0] : relayLeg[0];
      const endCoord = walkEndCoords && walkEndCoords.length
        ? walkEndCoords[walkEndCoords.length - 1]
        : (metroLeg.length ? metroLeg[metroLeg.length - 1] : relayLeg[relayLeg.length - 1]);
      addEndpointPins(startCoord, endCoord);
    } else if (state.busChoice === 'alt' || state.busChoice === 'alt2') {
      const corridorAltCoords = state.busChoice === 'alt2' ? cData.bus.alt2Coords : cData.bus.altCoords;
      const busNumPick = state.busChoice === 'alt2'
        ? (state.corridor === 'alfarabi_esentai' ? '63' : '19')
        : (state.corridor === 'alfarabi_esentai' ? '65' : '118');
      const busObj = ALL_BUSES.find((x) => x.num === busNumPick);
      const altLeg = corridorAltCoords
        ? dirCoords(corridorAltCoords)
        : (busObj ? dirCoords(busObj.coords) : getAltBusCoords());
      drawCasedLine(directLeg, '#94A3B8', 2.6, { opacity: 0.6, onClick: () => selectBusRoute('direct') });
      drawCasedLine(altLeg, '#2563EB', 4.5);
      addDirectionArrows(altLeg, keyPins, [0.22, 0.55, 0.85]);
      const altBadge = document.getElementById(state.busChoice === 'alt2' ? 'busAlt2Num' : 'busAltNum')?.textContent || busNumPick;
      addRouteLabelPill(altLeg, altBadge, false, null, 0.45);
      addEndpointPins(altLeg[0], altLeg[altLeg.length - 1]);
    } else {
      drawCasedLine(relayLeg, '#94A3B8', 2.8, {
        opacity: 0.75,
        haloOpacity: 0.7,
        onClick: () => selectBusRoute('relay')
      });
      if (metroLeg.length > 0) {
        drawCasedLine(metroLeg, '#94A3B8', 2.8, {
          opacity: 0.65,
          dashArray: '5, 5',
          onClick: () => selectBusRoute('relay')
        });
      }
      addRouteLabelPill(relayLeg, pickText(relay.badge), true, () => selectBusRoute('relay'), 0.34);

      const directColor = state.offsetMin >= 30 ? '#DC2626' : '#EA580C';
      drawCasedLine(directLeg, directColor, 4);
      addDirectionArrows(directLeg, keyPins, [0.25, 0.65]);
      addRouteLabelPill(directLeg, pickText(direct.badge), false, null, 0.66);
      addEndpointPins(directLeg[0], directLeg[directLeg.length - 1]);
    }

    if (state.nearestPromoPoi) {
      addDynamicPromoPin({ poi: state.nearestPromoPoi, distM: state.nearestPromoDistM });
    } else {
      addCoffeePin(cData, meta);
    }
    startBusAnimation();
  } else {
    stopBusAnimation();
    const primary = cData.car.primary;
    const detour = cData.car.detour;
    const congested = isRouteCongested(primary.coords);

    if (state.carChoice === 'primary' || !congested) {
      if (congested) {
        drawCasedLine(detour.coords, '#94A3B8', 2.8, {
          opacity: 0.75,
          haloOpacity: 0.7,
          onClick: () => selectCarRoute('detour')
        });
      }

      primary.segments.forEach((seg) => {
        let color;
        if (state.shockStage > 0) {
          if (seg.role === 'upstream') color = '#EA580C';
          else if (seg.role === 'bottleneck') color = state.shockStage === 2 ? '#DC2626' : '#EA580C';
          else color = getTrafficColor(0.45 + 0.35 * timeMult);
        } else {
          const base = seg.role === 'bottleneck' ? 0.62 : seg.role === 'upstream' ? 0.42 : 0.48;
          color = getTrafficColor(base + 0.40 * timeMult);
        }
        drawCasedLine(seg.coords, color, 4);
      });

      addEndpointPins(primary.coords[0], primary.coords[primary.coords.length - 1]);
    } else {
      primary.segments.forEach((seg) => {
        const c = state.shockStage > 0 && seg.role !== 'downstream' ? '#FCA5A5' : '#94A3B8';
        drawCasedLine(seg.coords, c, 2.8, {
          opacity: 0.8,
          onClick: () => selectCarRoute('primary')
        });
      });

      drawCasedLine(detour.coords, '#16A34A', 4);
      addEndpointPins(detour.coords[0], detour.coords[detour.coords.length - 1]);
    }
    if (state.nearestPromoPoi) {
      addDynamicPromoPin({ poi: state.nearestPromoPoi, distM: state.nearestPromoDistM });
    }
  }

  renderZoomStops();
}

function renderStopsSidebar(stops) {
  const ul = document.getElementById(state.mode === 'bus' ? 'busStopsList' : 'carStopsList');
  ul.innerHTML = '';
  const minUnit = state.lang === 'en' ? 'min' : 'мин';

  stops.forEach((stop) => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'stop-row-btn';

    const left = document.createElement('span');
    left.className = 'stop-left';

    const dot = document.createElement('span');
    dot.className = stop.isHub ? 'stop-dot-ui is-hub' : 'stop-dot-ui';

    const name = document.createElement('span');
    name.className = stop.isHub ? 'stop-name-ui is-hub' : 'stop-name-ui';
    name.textContent = pickText(stop.name);

    left.append(dot, name);

    const time = document.createElement('span');
    time.className = 'stop-time-ui';
    time.textContent = stop.etaMin === 0 ? `0 ${minUnit}` : `+${stop.etaMin} ${minUnit}`;

    btn.append(left, time);
    btn.addEventListener('click', () => {
      map.flyTo(stop.coord, Math.max(map.getZoom(), 15), { duration: 0.55 });
    });

    li.appendChild(btn);
    ul.appendChild(li);
  });
}

function renderBusSteps(steps) {
  const el = document.getElementById('busRelaySteps');
  if (!el) return;
  el.innerHTML = '';
  steps.forEach((s) => {
    const row = document.createElement('div');
    row.className = 'route-step-row';
    const badge = document.createElement('span');
    badge.className = `step-badge is-${s.type}`;
    badge.textContent = pickText(s.badge);
    const txt = document.createElement('span');
    txt.textContent = pickText(s.text);
    row.append(badge, txt);
    el.appendChild(row);
  });
}

function computeBestDepartureHint(lang) {
  const nowRes = computeAlmatyTraffic(0);
  const candidates = [
    { offset: 30, label: { kk: '30 мин кейін', ru: 'через 30 мин', en: 'in 30 min' } },
    { offset: 60, label: { kk: '1 сағаттан кейін', ru: 'через 1 час', en: 'in 1 hour' } },
    { offset: 120, label: { kk: '2 сағаттан кейін', ru: 'через 2 часа', en: 'in 2 hours' } }
  ].map((c) => ({ ...c, ...computeAlmatyTraffic(c.offset) }));

  const bestFuture = candidates.reduce((a, b) => (b.score < a.score ? b : a), candidates[0]);
  if (bestFuture.score <= nowRes.score - 2) {
    return lang === 'kk'
      ? `Ұсыныс: ${bestFuture.label.kk} (${bestFuture.timeStr}) бос — ${bestFuture.score} б.`
      : lang === 'ru'
        ? `Совет: свободнее ${bestFuture.label.ru} (${bestFuture.timeStr}) — ${bestFuture.score} б.`
        : `Tip: lighter ${bestFuture.label.en} (${bestFuture.timeStr}) — ${bestFuture.score}/10`;
  }
  const peakAhead = candidates.find((c) => c.score >= nowRes.score + 2);
  if (peakAhead) {
    return lang === 'kk'
      ? `Ұсыныс: қазір шыққан жөн — ${peakAhead.timeStr}-де ${peakAhead.score} б.`
      : lang === 'ru'
        ? `Совет: лучше выехать сейчас — к ${peakAhead.timeStr} будет ${peakAhead.score} б.`
        : `Tip: leave now — hits ${peakAhead.score}/10 by ${peakAhead.timeStr}`;
  }
  return lang === 'kk'
    ? `Ұсыныс: алдағы 2 сағатта жол бірқалыпты (${nowRes.score} б.)`
    : lang === 'ru'
      ? `Совет: ближайшие 2 часа трафик ровный (${nowRes.score} б.)`
      : `Tip: steady traffic for the next 2h (${nowRes.score}/10)`;
}

function renderSidebarAndHud() {
  const lang = state.lang;
  const minUnit = lang === 'en' ? 'min' : 'мин';
  const cData = ROUTES[state.corridor];
  const meta = corridorText[state.corridor];
  const { score, timeStr } = computeAlmatyTraffic();
  const next30 = computeAlmatyTraffic(state.offsetMin + 30);
  const timeMult = Math.max(0, (score - 3) / 7);

  // Separate A / B Picker labels
  const phFrom = lang === 'kk' ? 'Қайдан (А)' : lang === 'ru' ? 'Откуда (А)' : 'From (A)';
  const phTo = lang === 'kk' ? 'Қайда (Б)' : lang === 'ru' ? 'Куда (Б)' : 'To (B)';
  document.getElementById('pickerFromText').textContent = state.fromPoint
    ? pickText(state.fromPoint.title)
    : (state.customRoute ? state.customRoute.fromName : phFrom);
  document.getElementById('pickerToText').textContent = state.toPoint
    ? pickText(state.toPoint.title)
    : (state.customRoute ? state.customRoute.toName : phTo);

  // Bus Timetable Status Bar (06:00 - 22:00)
  const effDate = getEffectiveDate();
  const isOperating = isBusOperatingHour(effDate);
  const schedEl = document.getElementById('busScheduleText');
  const demoBtn = document.getElementById('demoDayBtn');
  if (schedEl) {
    if (!isOperating) {
      schedEl.textContent = lang === 'kk'
        ? 'Автобустар 06:00–22:00 (қазір түнгі үзіліс)'
        : lang === 'ru'
          ? 'Автобусы 06:00–22:00 (ночной перерыв)'
          : 'Buses 06:00–22:00 (night break)';
    } else {
      const nextM = getNextBusMinutes('230', effDate);
      schedEl.textContent = lang === 'kk'
        ? `Кесте: келесі №230 — ${nextM} мин кейін`
        : lang === 'ru'
          ? `Расписание: след. №230 через ${nextM} мин`
          : `Timetable: next #230 in ${nextM} min`;
    }
  }
  if (demoBtn) {
    if (!isOperating && state.demoHour === null) {
      demoBtn.textContent = '09:00';
      demoBtn.classList.remove('hidden');
    } else if (state.demoHour !== null) {
      demoBtn.textContent = lang === 'kk' ? 'Қазір' : lang === 'ru' ? 'Сейчас' : 'Now';
      demoBtn.classList.remove('hidden');
    } else {
      demoBtn.classList.add('hidden');
    }
  }

  // Category chips
  document.querySelectorAll('.cat-chip').forEach((chip) => {
    chip.classList.toggle('active', chip.dataset.cat === state.activeCat);
  });

  // Real clock + direction + score + best departure tip
  const clockEl = document.getElementById('timeClockLabel');
  if (clockEl) {
    clockEl.textContent = lang === 'kk'
      ? `Болжам · ${timeStr}`
      : lang === 'ru'
        ? `Прогноз · ${timeStr}`
        : `Forecast · ${timeStr}`;
  }
  const dirEl = document.getElementById('timeDirLabel');
  if (dirEl) {
    dirEl.textContent = state.direction === 'inbound'
      ? (lang === 'kk' ? 'орталыққа' : lang === 'ru' ? 'в центр' : 'inbound')
      : (lang === 'kk' ? 'орталықтан' : lang === 'ru' ? 'из центра' : 'outbound');
  }
  document.getElementById('sidebarScoreLabel').textContent = lang === 'en' ? `${score}/10` : `${score} б.`;
  const bestHintEl = document.getElementById('bestTimeHint');
  if (bestHintEl) bestHintEl.textContent = computeBestDepartureHint(lang);

  const badgeEl = document.getElementById('trafficScoreBadge');
  badgeEl.textContent = score;
  badgeEl.className = `traffic-score-circle ${getScoreClass(score)}`;
  document.getElementById('trafficToggleBtn').classList.toggle('active', state.showTraffic);
  document.getElementById('trafficPillLabel').textContent =
    state.offsetMin === 0 ? i18n[lang].traffic_label : `${timeStr}`;

  document.getElementById('layerToggleBtn').textContent =
    state.isSatellite ? i18n[lang].layer_sat : i18n[lang].layer_scheme;
  document.getElementById('layerToggleBtn').classList.toggle('active', state.isSatellite);
  document.getElementById('reportEventBtn').classList.toggle('active', state.reportEventMode);
  const allBusesBtn = document.getElementById('allBusesToggleBtn');
  if (allBusesBtn) allBusesBtn.classList.toggle('active', state.showAllBuses);

  // Bus / Custom values + Congestion-Aware Optimal Banner + Dynamic Nearest-to-Route Promo
  const activeRouteCoords = getActiveRoutePolyline();
  const hasRoute = state.hasActiveRoute || Boolean(state.customRoute);
  const congested = hasRoute ? isRouteCongested(activeRouteCoords) : false;

  const optBanner = document.getElementById('optimalRouteBanner');
  const optText = document.getElementById('optimalBannerText');
  if (optBanner && optText) {
    optBanner.classList.toggle('hidden', !hasRoute || congested);
    optText.textContent = lang === 'kk'
      ? 'Қазір жол оңтайлы — кептеліс жоқ, балама және айналма жол қажет емес'
      : lang === 'ru'
        ? 'Сейчас дорога оптимальна — пробок нет, запасной и объездной не требуются'
        : 'Road is optimal right now — no traffic jams, backup and bypass not needed';
  }

  // Hide unnecessary Backup / Bypass cards when road is clear (no traffic jams)
  document.getElementById('busCardAlt').classList.toggle('hidden', !congested);
  document.getElementById('busCardAlt2').classList.toggle('hidden', !congested);
  document.getElementById('carCardDetour').classList.toggle('hidden', !congested);

  // If congested and current route is custom without alternatives yet, compute them dynamically via OSRM
  if (state.customRoute && congested && !state.customRoute.altsFetched && !state.customRoute.altsLoading) {
    ensureCustomAlternativesLoaded(state.customRoute);
  }

  // Compute nearest coffee/partner POI to the active route polyline (rendered on map)
  const nearestPromo = hasRoute ? findNearestPromoPoi(activeRouteCoords) : null;
  if (nearestPromo && nearestPromo.poi) {
    state.nearestPromoPoi = nearestPromo.poi;
    state.nearestPromoDistM = nearestPromo.distM;
    const pTitle = document.getElementById('promoTitle');
    const pDesc = document.getElementById('promoDesc');
    if (pTitle && pDesc) {
      const dStr = nearestPromo.distM < 1000
        ? `${nearestPromo.distM} м`
        : `${(nearestPromo.distM / 1000).toFixed(1)} км`;
      pTitle.textContent = pickText(nearestPromo.poi.title);
      pDesc.textContent = `${dStr} · -20% JEDEL`;
    }
  } else {
    state.nearestPromoPoi = null;
    state.nearestPromoDistM = 0;
  }

  if (state.customRoute) {
    const cr = state.customRoute;
    const buses = cr.buses || { relay: '118 + Метро', direct: '65', alt: '112 → 92', bypass: '19 → 201' };
    const jamExtra = state.shockStage > 0 ? 12 : 0;
    const cDirectBus = Math.round(cr.busMin * (1 + (congested ? 0.28 : 0.04) * timeMult) + (congested ? 5 : 0));
    const cRelayBus = Math.max(6, Math.round(cr.busMin * (1 + 0.10 * timeMult) + (state.weatherProtected ? 2 : 0)));
    const cSavedBus = Math.max(2, cDirectBus - cRelayBus);
    const cAltBus = cr.alt ? Math.round(cr.alt.busMin * (1 + 0.14 * timeMult)) : cRelayBus + 4;
    const cBypassBus = cr.bypass ? Math.round(cr.bypass.busMin * (1 + 0.12 * timeMult)) : cRelayBus + 7;

    const mainBadge = buses.hasDirect && !congested ? `№${buses.direct}` : buses.relay;
    document.getElementById('busRelayNum').textContent = mainBadge;
    document.getElementById('busRelayTitle').textContent = buses.hasDirect && !congested
      ? (lang === 'kk' ? 'Оңтайлы бағыт' : lang === 'ru' ? 'Оптимальный' : 'Optimal')
      : (lang === 'kk' ? 'Ауысып міну' : lang === 'ru' ? 'С пересадкой' : 'Transfer');
    document.getElementById('busSavePill').textContent = congested ? `-${cSavedBus} ${minUnit}` : `${cr.distKm} км`;
    document.getElementById('busRelayEta').textContent = `${congested ? cRelayBus : cDirectBus} ${minUnit}`;
    const wsM = cr.walkStart ? cr.walkStart.distM : 180;
    const wsMin = cr.walkStart ? cr.walkStart.walkMin : 2;
    const weM = cr.walkEnd ? cr.walkEnd.distM : 160;
    const weMin = cr.walkEnd ? cr.walkEnd.walkMin : 2;
    renderBusSteps([
      { type: 'walk', badge: { kk: 'Жаяу', ru: 'Пешком', en: 'Walk' }, text: { kk: `Аялдамаға дейін · ${wsMin} мин (${wsM} м)`, ru: `До остановки · ${wsMin} мин (${wsM} м)`, en: `To bus stop · ${wsMin}m (${wsM} m)` } },
      { type: 'bus', badge: { kk: mainBadge, ru: mainBadge, en: mainBadge }, text: `${cr.fromName} → ${cr.toName} · ${cr.distKm} км` },
      { type: 'walk', badge: { kk: 'Жаяу', ru: 'Пешком', en: 'Walk' }, text: { kk: `Аялдамадан межеге · ${weMin} мин (${weM} м)`, ru: `От остановки до цели · ${weMin} мин (${weM} м)`, en: `From stop to destination · ${weMin}m (${weM} m)` } }
    ]);

    // Never show a fake Direct bus card when no single bus covers both A and B!
    document.getElementById('busCardDirect').classList.toggle('hidden', !congested || !buses.hasDirect);
    document.getElementById('busDirectNum').textContent = buses.direct ? `№${buses.direct}` : '';
    document.getElementById('busDirectTitle').textContent = lang === 'kk' ? 'Тікелей' : lang === 'ru' ? 'Прямой' : 'Direct';
    document.getElementById('busDirectEta').textContent = `${cDirectBus} ${minUnit}`;
    document.getElementById('busDirectMeta').textContent = `${cr.distKm} км · 120 ₸`;

    document.getElementById('busAltNum').textContent = buses.alt;
    document.getElementById('busAltTitle').textContent = lang === 'kk' ? 'Балама' : lang === 'ru' ? 'Запасной' : 'Backup';
    document.getElementById('busAltEta').textContent = cr.altsLoading ? '…' : `${cAltBus} ${minUnit}`;
    document.getElementById('busAltMeta').textContent = cr.alt
      ? `${cr.alt.distKm} км · 240 ₸`
      : (lang === 'kk' ? 'Қосалқы көшелер · 240 ₸' : lang === 'ru' ? 'Параллельные улицы · 240 ₸' : 'Parallel streets · 240 KZT');

    document.getElementById('busAlt2Num').textContent = buses.bypass;
    document.getElementById('busAlt2Title').textContent = lang === 'kk' ? 'Айналып өту' : lang === 'ru' ? 'В объезд' : 'Bypass';
    document.getElementById('busAlt2Eta').textContent = cr.altsLoading ? '…' : `${cBypassBus} ${minUnit}`;
    document.getElementById('busAlt2Meta').textContent = cr.bypass
      ? `${cr.bypass.distKm} км · 240 ₸`
      : (lang === 'kk' ? 'Кептеліссіз айналма · 240 ₸' : lang === 'ru' ? 'В объезд пробок · 240 ₸' : 'Traffic bypass · 240 KZT');

    document.getElementById('busCardRelay').classList.toggle('active', state.busChoice === 'relay' || !congested);
    document.getElementById('busCardDirect').classList.toggle('active', congested && state.busChoice === 'direct');
    document.getElementById('busCardAlt').classList.toggle('active', congested && state.busChoice === 'alt');
    document.getElementById('busCardAlt2').classList.toggle('active', congested && state.busChoice === 'alt2');

    const cCarPrimary = Math.round(cr.carMin * (1 + (congested ? 0.38 : 0.05) * timeMult) + jamExtra);
    const cCarDetour = cr.bypass
      ? Math.round(cr.bypass.carMin * (1 + 0.12 * timeMult))
      : Math.max(5, cCarPrimary - 4);
    const cCarSaved = cCarPrimary - cCarDetour;

    document.getElementById('carPrimaryName').textContent = lang === 'kk' ? 'Негізгі бағыт' : lang === 'ru' ? 'Основной' : 'Primary';
    document.getElementById('carPrimaryEta').textContent = `${cCarPrimary} ${minUnit}`;
    document.getElementById('carPrimaryMeta').textContent = `${cr.distKm} км`;

    document.getElementById('carDetourName').textContent = lang === 'kk' ? 'Айналып өту' : lang === 'ru' ? 'В объезд' : 'Bypass';
    document.getElementById('carDetourEta').textContent = cr.altsLoading ? '…' : `${cCarDetour} ${minUnit}`;
    document.getElementById('carDetourMeta').textContent = cr.bypass ? `${cr.bypass.distKm} км` : (lang === 'kk' ? 'Айналма жол' : lang === 'ru' ? 'Объездной маршрут' : 'Bypass route');
    const carSavePill = document.getElementById('carSavePill');
    if (congested && cCarSaved >= 2 && !cr.altsLoading) {
      carSavePill.textContent = `−${cCarSaved} ${minUnit}`;
      carSavePill.classList.remove('hidden');
    } else {
      carSavePill.classList.add('hidden');
    }

    document.getElementById('carCardPrimary').classList.toggle('active', state.carChoice === 'primary' || !congested);
    document.getElementById('carCardDetour').classList.toggle('active', congested && state.carChoice === 'detour');

    const cmpTransit = document.getElementById('cmpTransitVal');
    const cmpTaxi = document.getElementById('cmpTaxiVal');
    const cmpSave = document.getElementById('cmpSaveVal');
    if (cmpTransit && cmpTaxi && cmpSave) {
      const taxiPrice = Math.round((850 + parseFloat(cr.distKm) * 115 + score * 55) / 50) * 50;
      const transitPrice = congested ? 240 : 120;
      cmpTransit.textContent = `${congested ? cRelayBus : cDirectBus}${lang === 'en' ? 'm' : 'м'} · ${transitPrice} ₸`;
      cmpTaxi.textContent = `${cCarPrimary}${lang === 'en' ? 'm' : 'м'} · ~${taxiPrice} ₸`;
      cmpSave.textContent = `${Math.max(0, taxiPrice - transitPrice)} ₸`;
    }
  } else {
    document.getElementById('busCardDirect').classList.toggle('hidden', !congested);
    const relayMin = Math.round(cData.bus.relay.baseMin + cData.bus.relay.peakAddMin * timeMult + (state.weatherProtected ? 2 : 0));
    const directMin = Math.round(cData.bus.direct.baseMin + cData.bus.direct.peakAddMin * timeMult);
    const savedMin = Math.max(4, directMin - relayMin);

    document.getElementById('busRelayNum').textContent = pickText(cData.bus.relay.badge);
    document.getElementById('busRelayTitle').textContent = pickText(meta.bus.relayTitle);
    document.getElementById('busSavePill').textContent = `−${savedMin} ${minUnit}`;
    document.getElementById('busRelayEta').textContent = `${relayMin} ${minUnit}`;
    renderBusSteps(meta.bus.steps);

    document.getElementById('busDirectNum').textContent = pickText(cData.bus.direct.badge);
    document.getElementById('busDirectTitle').textContent = pickText(meta.bus.directTitle);
    document.getElementById('busDirectEta').textContent = `${directMin} ${minUnit}`;
    document.getElementById('busDirectMeta').textContent = pickText(meta.bus.directMeta);

    const altEta = Math.round((relayMin + directMin) * 0.48);
    const altMap = {
      sdu_dostyk: { num: '112 → 118', meta: { kk: 'Абай даңғ. · метросыз · 240 ₸', ru: 'пр. Абая · без метро · 240 ₸', en: 'Abay Ave · no metro · 240 KZT' } },
      altyn_metro: { num: '112 → 92', meta: { kk: 'Төле би арқылы · 240 ₸', ru: 'через Толе би · 240 ₸', en: 'via Tole Bi · 240 KZT' } },
      alfarabi_esentai: { num: '32 → 65', meta: { kk: 'Тимирязев → Сейфуллин · 240 ₸', ru: 'Тимирязева → Сейфуллина · 240 ₸', en: 'Timiryazev → Seifullin · 240 KZT' } }
    };
    const altInfo = altMap[state.corridor] || altMap.sdu_dostyk;
    document.getElementById('busAltNum').textContent = altInfo.num;
    document.getElementById('busAltTitle').textContent = lang === 'kk' ? 'Балама' : lang === 'ru' ? 'Запасной' : 'Backup';
    document.getElementById('busAltEta').textContent = `${altEta} ${minUnit}`;
    document.getElementById('busAltMeta').textContent = pickText(altInfo.meta);

    const alt2Eta = altEta + 4;
    const alt2Map = {
      sdu_dostyk: { num: '19 → 65', meta: { kk: 'Төле би / Сәтбаев · 240 ₸', ru: 'Толе би / Сатпаева · 240 ₸', en: 'Tole Bi / Satpayev · 240 KZT' } },
      altyn_metro: { num: '201 → 65', meta: { kk: 'Төле би даңғ. · 240 ₸', ru: 'пр. Толе би · 240 ₸', en: 'Tole Bi Ave · 240 KZT' } },
      alfarabi_esentai: { num: '63 → 29', meta: { kk: 'Форум → Сейфуллин · 240 ₸', ru: 'Forum → Сейфуллина · 240 ₸', en: 'Forum → Seifullin · 240 KZT' } }
    };
    const alt2Info = alt2Map[state.corridor] || alt2Map.sdu_dostyk;
    document.getElementById('busAlt2Num').textContent = alt2Info.num;
    document.getElementById('busAlt2Title').textContent = lang === 'kk' ? 'Айналып өту' : lang === 'ru' ? 'В объезд' : 'Bypass';
    document.getElementById('busAlt2Eta').textContent = `${alt2Eta} ${minUnit}`;
    document.getElementById('busAlt2Meta').textContent = pickText(alt2Info.meta);

    document.getElementById('busCardRelay').classList.toggle('active', state.busChoice === 'relay' || !congested);
    document.getElementById('busCardDirect').classList.toggle('active', congested && state.busChoice === 'direct');
    document.getElementById('busCardAlt').classList.toggle('active', congested && state.busChoice === 'alt');
    document.getElementById('busCardAlt2').classList.toggle('active', congested && state.busChoice === 'alt2');

    const pTitle = document.getElementById('promoTitle');
    const pDesc = document.getElementById('promoDesc');
    if (!nearestPromo && pTitle && pDesc) {
      pTitle.textContent = pickText(meta.promo.title);
      pDesc.textContent = pickText(meta.promo.desc);
    }

    const jamExtra = state.shockStage > 0 ? 16 : 0;
    const carPrimaryNow = Math.round(
      cData.car.primary.baseMin + (cData.car.primary.laterMin - cData.car.primary.baseMin) * Math.pow(timeMult, 1.15) + jamExtra
    );
    const carDetourMin = Math.round(
      cData.car.detour.baseMin + (cData.car.detour.peakMin - cData.car.detour.baseMin) * timeMult
    );
    const carSaved = carPrimaryNow - carDetourMin;

    document.getElementById('carPrimaryName').textContent = pickText(meta.car.primaryName);
    document.getElementById('carPrimaryEta').textContent = `${carPrimaryNow} ${minUnit}`;
    document.getElementById('carPrimaryMeta').textContent = pickText(meta.car.primaryTag);

    document.getElementById('carDetourName').textContent = pickText(meta.car.detourName);
    document.getElementById('carDetourMeta').textContent = pickText(meta.car.detourMeta);
    document.getElementById('carDetourEta').textContent = `${carDetourMin} ${minUnit}`;

    const carSavePill = document.getElementById('carSavePill');
    if (carSaved >= 3) {
      carSavePill.textContent = `−${carSaved} ${minUnit}`;
      carSavePill.classList.remove('hidden');
    } else {
      carSavePill.classList.add('hidden');
    }

    document.getElementById('carCardPrimary').classList.toggle('active', state.carChoice === 'primary');
    document.getElementById('carCardDetour').classList.toggle('active', state.carChoice === 'detour');

    const stops = state.mode === 'bus'
      ? (state.busChoice === 'relay'
          ? cData.bus.relay.stops
          : state.busChoice === 'direct'
            ? cData.bus.direct.stops
            : cData.bus.relay.stops.slice(0, 4))
      : (state.carChoice === 'primary' ? cData.car.primary.stops : cData.car.detour.stops);
    const orderedStops = state.direction === 'outbound' ? [...stops].reverse() : stops;
    renderStopsSidebar(orderedStops);

    // Update Time vs Money Comparison Strip
    const cmpTransit = document.getElementById('cmpTransitVal');
    const cmpTaxi = document.getElementById('cmpTaxiVal');
    const cmpSave = document.getElementById('cmpSaveVal');
    if (cmpTransit && cmpTaxi && cmpSave) {
      const taxiPrice = Math.round((1150 + carPrimaryNow * 24 + score * 65) / 50) * 50;
      const transitPrice = state.corridor === 'alfarabi_esentai' ? 120 : 240;
      cmpTransit.textContent = `${relayMin}${lang === 'en' ? 'm' : 'м'} · ${transitPrice} ₸`;
      cmpTaxi.textContent = `${carPrimaryNow}${lang === 'en' ? 'm' : 'м'} · ~${taxiPrice} ₸`;
      cmpSave.textContent = `${Math.max(0, taxiPrice - transitPrice)} ₸`;
    }
  }
}

function syncAll() {
  const showRoute = state.hasActiveRoute || Boolean(state.customRoute);
  document.querySelectorAll('.seg-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.mode === state.mode);
  });
  document.getElementById('noRouteHint').classList.toggle('hidden', showRoute);
  document.getElementById('routeActionBar').classList.toggle('hidden', !showRoute);
  document.getElementById('compareStrip').classList.toggle('hidden', !showRoute);
  document.getElementById('busPanelBody').classList.toggle('hidden', !showRoute || state.mode !== 'bus');
  document.getElementById('carPanelBody').classList.toggle('hidden', !showRoute || state.mode !== 'car');
  const promoCardEl = document.getElementById('promoCard');
  if (promoCardEl) promoCardEl.classList.toggle('hidden', !showRoute);
  document.getElementById('clearRouteBtn').classList.toggle('hidden', !showRoute && !state.fromPoint && !state.toPoint);
  const mapClearBtn = document.getElementById('mapClearRouteBtn');
  if (mapClearBtn) mapClearBtn.classList.toggle('hidden', !showRoute && !state.selectedBusNum);

  const sliderEl = document.getElementById('timeSlider');
  if (sliderEl) sliderEl.value = String(offsetToSliderPos(state.offsetMin));
  const nearest = snapSliderPos(offsetToSliderPos(state.offsetMin));
  document.querySelectorAll('.time-tick').forEach((tk) => {
    tk.classList.toggle('active', parseInt(tk.dataset.offset, 10) === nearest);
  });

  renderSidebarAndHud();
  renderMap();
  if (typeof syncGisModules === 'function') syncGisModules();
}

function frameCorridor(corridorId, animate = true) {
  map.fitBounds(ROUTES[corridorId].allBounds, {
    padding: [42, 42],
    animate,
    duration: 0.65
  });
}

function clearShockState() {
  if (shockTimer) {
    clearTimeout(shockTimer);
    shockTimer = null;
  }
  state.shockStage = 0;
  if (shockMarker) {
    map.removeLayer(shockMarker);
    shockMarker = null;
  }
}

function setCorridor(corridorId) {
  state.hasActiveRoute = true;
  state.selectedBusNum = null;
  state.corridor = corridorId;
  state.customRoute = null;
  clearShockState();
  document.getElementById('shockToggle').checked = false;
  state.busChoice = 'relay';
  state.carChoice = 'primary';
  frameCorridor(corridorId, true);
  syncAll();
}

function setMode(mode) {
  state.mode = mode;
  if (mode === 'bus') {
    clearShockState();
    document.getElementById('shockToggle').checked = false;
  }
  syncAll();
}

function selectBusRoute(choice) {
  state.hasActiveRoute = true;
  state.busChoice = choice;
  syncAll();
}

function selectCarRoute(choice) {
  state.hasActiveRoute = true;
  state.carChoice = choice;
  syncAll();
}

function triggerFlowShock() {
  clearShockState();
  state.shockStage = 1;
  state.carChoice = 'primary';

  const shockPt = state.customRoute
    ? state.customRoute.coords[Math.floor(state.customRoute.coords.length * 0.45)]
    : ROUTES[state.corridor].car.primary.shockPoint;

  shockMarker = L.marker(shockPt, {
    icon: L.divIcon({
      className: 'shock-pulse-icon',
      html: '<div class="shock-dot"></div>',
      iconSize: [12, 12],
      iconAnchor: [6, 6]
    })
  }).addTo(map);
  syncAll();

  shockTimer = setTimeout(() => {
    if (state.shockStage === 0) return;
    state.shockStage = 2;
    state.carChoice = 'detour';
    syncAll();
  }, 1800);
}

// Search & Place Card Logic + Search History
let activeSearchEpoch = 0;
let selectedPlaceMarker = null;
const HISTORY_KEY = 'jedel_search_history';

function getSearchHistory() {
  try {
    const raw = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function saveToSearchHistory(poi) {
  const hist = getSearchHistory().filter((x) => x.id !== poi.id);
  hist.unshift(poi);
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(hist.slice(0, 4)));
  } catch {}
}

function renderPlaceReviews(items) {
  const listEl = document.getElementById('placeReviewsList');
  if (!listEl) return;
  listEl.innerHTML = '';
  if (!items || items.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'review-item';
    empty.textContent = state.lang === 'kk' ? 'Әзірге пікір жоқ' : state.lang === 'ru' ? 'Пока нет отзывов' : 'No reviews yet';
    listEl.appendChild(empty);
    return;
  }
  items.slice(0, 6).forEach((rv) => {
    const div = document.createElement('div');
    div.className = 'review-item';
    const b = document.createElement('strong');
    b.textContent = `${rv.author} (★${rv.rating}): `;
    const span = document.createElement('span');
    span.textContent = rv.comment;
    div.append(b, span);
    listEl.appendChild(div);
  });
}

function loadPlaceReviews(placeId, fallbackRating = '4.7', fallbackCount = 0) {
  const badge = document.getElementById('placeRatingBadge');
  const countEl = document.getElementById('placeReviewsCount');
  if (badge) badge.textContent = `★ ${fallbackRating}`;
  if (countEl) {
    countEl.textContent = state.lang === 'kk'
      ? `${fallbackCount} пікір`
      : state.lang === 'ru'
        ? `${fallbackCount} отзывов`
        : `${fallbackCount} reviews`;
  }
  fetch(`/api/places/${encodeURIComponent(placeId)}/reviews`)
    .then((r) => (r.ok ? r.json() : null))
    .then((d) => {
      if (!d || !Array.isArray(d.items)) return;
      renderPlaceReviews(d.items);
      if (countEl && d.items.length > 0) {
        countEl.textContent = state.lang === 'kk'
          ? `${d.items.length} пікір`
          : state.lang === 'ru'
            ? `${d.items.length} отзывов`
            : `${d.items.length} reviews`;
      }
    })
    .catch(() => renderPlaceReviews([]));
}

function selectPlace(poi) {
  activeSearchEpoch += 1;
  clearTimeout(searchTimer);
  if (poi.isBusRoute) {
    state.selectedBusNum = poi.busNum;
    document.getElementById('searchResults').classList.add('hidden');
    const busObj = ALL_BUSES.find((b) => b.num === poi.busNum);
    if (busObj && busObj.coords.length > 0) {
      map.fitBounds(L.latLngBounds(busObj.coords), { padding: [50, 50] });
    }
    syncAll();
    return;
  }
  state.selectedBusNum = null;
  state.selectedPoi = poi;
  saveToSearchHistory(poi);
  const isDbPoi = Boolean(poi.id && !poi.id.startsWith('osm_') && !poi.id.startsWith('nom_'));
  if (isDbPoi) {
    fetch('/api/search/history', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ placeId: poi.id })
    }).catch(() => {});
  }
  document.getElementById('placeCardTitle').textContent = pickText(poi.title);
  document.getElementById('placeCardSub').textContent = pickText(poi.sub);
  document.getElementById('placeCardMeta').textContent = pickText(poi.meta);
  const coordEl = document.getElementById('placeCardCoords');
  if (coordEl && poi.coord) {
    coordEl.textContent = `${poi.coord[0].toFixed(5)}, ${poi.coord[1].toFixed(5)}`;
  }
  if (typeof setActiveTab === 'function') setActiveTab('explore');
  document.getElementById('selectedPlaceCard').classList.remove('hidden');
  document.getElementById('searchResults').classList.add('hidden');
  const revBox = document.querySelector('.place-reviews-box');
  if (revBox) revBox.classList.toggle('hidden', !isDbPoi);
  if (isDbPoi) loadPlaceReviews(poi.id, poi.rating || '4.7', poi.reviewCount || 0);

  if (selectedPlaceMarker) map.removeLayer(selectedPlaceMarker);
  selectedPlaceMarker = L.marker(poi.coord, {
    icon: L.divIcon({
      className: 'clean-div-icon',
      html: '<div class="selected-place-pin"></div>',
      iconSize: [28, 28],
      iconAnchor: [14, 28]
    }),
    zIndexOffset: 940
  }).addTo(map);
  const popupNode = document.createElement('div');
  const popTitle = document.createElement('strong');
  popTitle.textContent = pickText(poi.title);
  const popSub = document.createElement('span');
  popSub.textContent = pickText(poi.sub);
  const popMeta = document.createElement('small');
  popMeta.style.color = '#92400E';
  popMeta.textContent = pickText(poi.meta);
  popupNode.append(popTitle, document.createElement('br'), popSub, document.createElement('br'), popMeta);
  selectedPlaceMarker.bindPopup(popupNode, { offset: [0, -22] }).openPopup();

  map.flyTo(poi.coord, Math.max(map.getZoom(), 15), { duration: 0.6 });
}

function scoreRouteCongestion(coords) {
  if (!coords || coords.length === 0) return 0;
  let penalty = 0;
  const step = Math.max(1, Math.floor(coords.length / 25));
  for (let i = 0; i < coords.length; i += step) {
    const pt = coords[i];
    for (const ev of state.userEvents) {
      const evCoord = Array.isArray(ev) ? ev : [ev.lat, ev.lon];
      if (distSqCoord(pt, evCoord) < 0.00022) penalty += 15;
    }
  }
  return penalty;
}

async function fetchOsrmVariant(fromCoord, viaCoord, toCoord) {
  const waypoints = viaCoord
    ? `${fromCoord[1]},${fromCoord[0]};${viaCoord[1].toFixed(5)},${viaCoord[0].toFixed(5)};${toCoord[1]},${toCoord[0]}`
    : `${fromCoord[1]},${fromCoord[0]};${toCoord[1]},${toCoord[0]}`;
  const res = await fetch(`https://router.project-osrm.org/route/v1/driving/${waypoints}?overview=full&geometries=geojson`);
  if (!res.ok) return null;
  const data = await res.json();
  if (data.code !== 'Ok' || !data.routes || !data.routes[0]) return null;
  const r = data.routes[0];
  const coords = r.geometry.coordinates.map(([lon, lat]) => [lat, lon]);
  const pen = scoreRouteCongestion(coords);
  return {
    coords,
    distKm: (r.distance / 1000).toFixed(1),
    carMin: Math.max(4, Math.round(r.duration / 60 + pen * 0.5)),
    busMin: Math.max(8, Math.round((r.duration / 60) * 1.45 + pen * 0.35))
  };
}

async function ensureCustomAlternativesLoaded(cr) {
  if (!cr || cr.altsFetched || cr.altsLoading) return;
  cr.altsLoading = true;
  const [fromCoord, toCoord] = [cr.fromCoord, cr.toCoord];
  const primaryKm = parseFloat(cr.distKm) || 10;

  // Keep alternative waypoints strictly inside Almaty's urban street grid (never south into Kyrgauyldy or north onto BAKAD)
  const anchorFrom = fromCoord[1] < 76.78 ? [43.23236, 76.78931] : fromCoord;
  const dLat = toCoord[0] - anchorFrom[0];
  const dLon = toCoord[1] - anchorFrom[1];
  const len = Math.hypot(dLat, dLon) || 0.02;
  const perpLat = -dLon / len;
  const perpLon = dLat / len;
  const midLat = (anchorFrom[0] + toCoord[0]) / 2;
  const midLon = (anchorFrom[1] + toCoord[1]) / 2;
  const shiftAlt = Math.min(0.007, Math.max(0.004, len * 0.08));
  const shiftBypass = Math.min(0.011, Math.max(0.006, len * 0.13));

  const clampLat = (v) => Math.max(43.200, Math.min(43.268, v));
  const clampLon = (v) => Math.max(76.805, Math.min(76.975, v));

  const viaAlt = [clampLat(midLat + perpLat * shiftAlt), clampLon(midLon + perpLon * shiftAlt)];
  const viaBypass = [clampLat(midLat - perpLat * shiftBypass), clampLon(midLon - perpLon * shiftBypass)];

  try {
    const [altRes, bypassRes] = await Promise.all([
      cr.alt ? Promise.resolve(cr.alt) : fetchOsrmVariant(fromCoord, viaAlt, toCoord),
      cr.bypass ? Promise.resolve(cr.bypass) : fetchOsrmVariant(fromCoord, viaBypass, toCoord)
    ]);
    if (state.customRoute === cr) {
      // Reject absurd detours (> 35% longer than primary, e.g. BAKAD/foothill loops)
      if (altRes && parseFloat(altRes.distKm) <= primaryKm * 1.35) cr.alt = altRes;
      if (bypassRes && parseFloat(bypassRes.distKm) <= primaryKm * 1.38) cr.bypass = bypassRes;
      cr.altsFetched = true;
      cr.altsLoading = false;
      syncAll();
    }
  } catch {
    cr.altsLoading = false;
  }
}

async function buildCustomRouteTo(destPoi) {
  const cData = ROUTES[state.corridor];
  const fallbackOrigin = state.direction === 'outbound' ? (cData.dest || [43.24310, 76.95651]) : cData.origin;
  const fallbackName = state.direction === 'outbound' ? pickText(cData.destName) : pickText(cData.originName);
  const fromCoord = state.userCoord || fallbackOrigin;
  const fromName = state.userCoord ? pickText(state.userLocLabel) : fallbackName;
  const toCoord = destPoi.coord;
  const toName = pickText(destPoi.title);

  const routeSkel = document.getElementById('routeSkeleton');
  if (routeSkel) routeSkel.classList.remove('hidden');
  try {
    const baseUrl = `https://router.project-osrm.org/route/v1/driving/${fromCoord[1]},${fromCoord[0]};${toCoord[1]},${toCoord[0]}?overview=full&geometries=geojson&alternatives=true`;
    const res = await fetch(baseUrl);
    const data = await res.json();
    if (data.code === 'Ok' && data.routes[0]) {
      const parsed = data.routes.map((r) => {
        const coords = r.geometry.coordinates.map(([lon, lat]) => [lat, lon]);
        const congPenalty = scoreRouteCongestion(coords);
        return {
          coords,
          distKm: (r.distance / 1000).toFixed(1),
          carMin: Math.max(4, Math.round(r.duration / 60 + congPenalty * 0.6)),
          busMin: Math.max(8, Math.round((r.duration / 60) * 1.45 + congPenalty * 0.4))
        };
      });

      const primary = parsed[0];
      const osrmAlt = parsed[1] || null;
      const buses = findMatchingCityBuses(fromCoord, toCoord);

      // Snap boarding & alighting strictly to main-avenue bus stops (e.g. highway outside SDU, Al-Farabi Ave for Mega)
      let boardStop = buses.leg1Bus ? findNearestPointOnPolyline(buses.leg1Bus.coords, fromCoord) : null;
      if (!boardStop || haversineMeters(fromCoord, boardStop) > 1400) {
        const artA = findNearestArteryStop(fromCoord);
        boardStop = (artA && artA.distM <= 1400)
          ? artA.coord
          : primary.coords[Math.min(Math.max(4, Math.floor(primary.coords.length * 0.06)), primary.coords.length - 2)];
      }
      let alightStop = buses.leg2Bus ? findNearestPointOnPolyline(buses.leg2Bus.coords, toCoord) : null;
      if (!alightStop || haversineMeters(toCoord, alightStop) > 1400) {
        const artB = findNearestArteryStop(toCoord);
        alightStop = (artB && artB.distM <= 1400)
          ? artB.coord
          : primary.coords[Math.max(1, primary.coords.length - 1 - Math.max(4, Math.floor(primary.coords.length * 0.06)))];
      }

      const [walkStart, walkEnd, busStopToStop] = await Promise.all([
        fetchFootWalk(fromCoord, boardStop),
        fetchFootWalk(alightStop, toCoord),
        fetchOsrmVariant(boardStop, null, alightStop)
      ]);
      const busCoords = busStopToStop ? busStopToStop.coords : primary.coords;
      const totalWalkMin = (walkStart?.walkMin || 0) + (walkEnd?.walkMin || 0);

      state.hasActiveRoute = true;
      state.selectedBusNum = null;
      state.busChoice = 'relay';
      state.carChoice = 'primary';
      state.customRoute = {
        fromCoord,
        toCoord,
        boardStop,
        alightStop,
        walkStart,
        walkEnd,
        busCoords,
        coords: primary.coords,
        distKm: primary.distKm,
        carMin: primary.carMin,
        busMin: (busStopToStop ? busStopToStop.busMin : primary.busMin) + totalWalkMin,
        alt: osrmAlt,
        bypass: null,
        altsFetched: false,
        altsLoading: false,
        buses,
        fromName,
        toName
      };

      map.fitBounds(L.latLngBounds(primary.coords), { padding: [46, 46] });
      syncAll();
    }
  } catch {
    showToast(state.lang === 'kk' ? 'Бағыт салынбады' : state.lang === 'ru' ? 'Не удалось построить маршрут' : 'Routing failed');
  } finally {
    if (routeSkel) routeSkel.classList.add('hidden');
  }
}

function renderSearchDropdown(items, headerLabel = null) {
  const ul = document.getElementById('searchResults');
  ul.innerHTML = '';
  if (items.length === 0) {
    ul.classList.add('hidden');
    return;
  }
  if (headerLabel) {
    const h = document.createElement('li');
    h.className = 'sr-header';
    h.style.cssText = 'padding:5px 10px 3px;font-size:0.68rem;font-weight:600;color:#64748B;text-transform:uppercase;letter-spacing:0.03em;';
    h.textContent = headerLabel;
    ul.appendChild(h);
  }
  items.forEach((item) => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'search-result-btn';
    const titleSpan = document.createElement('span');
    titleSpan.className = 'sr-title';
    titleSpan.textContent = pickText(item.title);
    const subSpan = document.createElement('span');
    subSpan.className = 'sr-sub';
    subSpan.textContent = pickText(item.sub);
    btn.append(titleSpan, subSpan);
    btn.addEventListener('click', () => selectPlace(item));
    li.appendChild(btn);
    ul.appendChild(li);
  });
  ul.classList.remove('hidden');
}

function showDefaultSearchSuggestions() {
  const hist = getSearchHistory();
  if (hist.length > 0) {
    const lbl = state.lang === 'kk' ? 'Соңғы іздеулер' : state.lang === 'ru' ? 'История поиска' : 'Recent searches';
    renderSearchDropdown(hist, lbl);
    return;
  }
  const defaults = LOCAL_POIS.slice(0, 5);
  const lbl = state.lang === 'kk' ? 'Танымал орындар' : state.lang === 'ru' ? 'Популярное в Алматы' : 'Popular in Almaty';
  renderSearchDropdown(defaults, lbl);
}

const searchInput = document.getElementById('placeSearchInput');
const searchClearBtn = document.getElementById('searchClearBtn');

searchInput.addEventListener('focus', () => {
  if (!searchInput.value.trim()) showDefaultSearchSuggestions();
});

searchInput.addEventListener('input', () => {
  const q = searchInput.value.trim().toLowerCase();
  searchClearBtn.classList.toggle('hidden', q.length === 0);
  if (!q) {
    showDefaultSearchSuggestions();
    return;
  }

  const busMatches = ALL_BUSES.filter((b) =>
    b.num.toLowerCase().includes(q) ||
    pickText(b.title).toLowerCase().includes(q) ||
    'автобус'.includes(q) ||
    'bus'.includes(q)
  ).map((b) => ({
    id: `bus_${b.num}`,
    isBusRoute: true,
    busNum: b.num,
    coord: b.coords[0],
    title: b.title,
    sub: { kk: 'Қалалық автобус бағыты', ru: 'Городской автобусный маршрут', en: 'City bus route' },
    meta: { kk: '120 ₸ · Картадан көрсету', ru: '120 ₸ · Показать на карте', en: '120 KZT · Show on map' }
  }));

  const localMatches = LOCAL_POIS.filter((p) =>
    pickText(p.title).toLowerCase().includes(q) ||
    p.title.ru.toLowerCase().includes(q) ||
    p.title.en.toLowerCase().includes(q) ||
    pickText(p.sub).toLowerCase().includes(q)
  );
  const combinedLocal = [...busMatches.slice(0, 3), ...localMatches].slice(0, 6);
  renderSearchDropdown(combinedLocal);

  clearTimeout(searchTimer);
  activeSearchEpoch += 1;
  const epoch = activeSearchEpoch;
  if (q.length >= 3) {
    searchTimer = setTimeout(async () => {
      const skel = document.getElementById('searchSkeleton');
      if (skel) skel.classList.remove('hidden');
      try {
        const res = await fetch(`/api/geocode?q=${encodeURIComponent(q)}&lang=${encodeURIComponent(state.lang)}`);
        const data = res.ok ? await res.json() : { items: [] };
        const remote = (data.items || []).map((r, i) => ({
          id: r.id || `geo_${i}`,
          cat: 'landmark',
          coord: [r.lat, r.lon],
          title: { kk: r.title, ru: r.title, en: r.title },
          sub: { kk: r.sub, ru: r.sub, en: r.sub },
          meta: { kk: r.source === 'yandex' ? 'Yandex Карты' : 'OpenStreetMap · Алматы', ru: r.source === 'yandex' ? 'Яндекс Карты' : 'OpenStreetMap · Алматы', en: r.source === 'yandex' ? 'Yandex Maps' : 'OpenStreetMap · Almaty' }
        }));
        const merged = [...busMatches.slice(0, 3), ...localMatches, ...remote].slice(0, 6);
        if (epoch === activeSearchEpoch && searchInput.value.trim().toLowerCase() === q) {
          renderSearchDropdown(merged);
        }
      } catch {} finally {
        if (skel) skel.classList.add('hidden');
      }
    }, 320);
  }
});

searchClearBtn.addEventListener('click', () => {
  searchInput.value = '';
  searchClearBtn.classList.add('hidden');
  document.getElementById('searchResults').classList.add('hidden');
});

document.getElementById('placeCardClose').addEventListener('click', () => {
  state.selectedPoi = null;
  if (selectedPlaceMarker) {
    map.removeLayer(selectedPlaceMarker);
    selectedPlaceMarker = null;
  }
  document.getElementById('selectedPlaceCard').classList.add('hidden');
});

document.getElementById('placeRouteBtn').addEventListener('click', () => {
  if (state.selectedPoi) {
    if (typeof setActiveTab === 'function') setActiveTab('routes');
    buildCustomRouteTo(state.selectedPoi);
  }
});

document.querySelectorAll('.cat-chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    const cat = chip.dataset.cat;
    state.activeCat = state.activeCat === cat ? null : cat;
    syncAll();
  });
});

// True Geolocation & Road Event Reporting
function setUserPosition(lat, lon, accuracyMeters = null) {
  state.userCoord = [lat, lon];
  state.pickLocationMode = false;
  mapEl.style.cursor = '';

  const coordStr = `${lat.toFixed(4)}, ${lon.toFixed(4)}`;
  state.userLocLabel = {
    kk: `Менің орным (${coordStr})`,
    ru: `Моё местоположение (${coordStr})`,
    en: `My location (${coordStr})`
  };

  if (userMarker) map.removeLayer(userMarker);
  if (userAccuracyCircle) map.removeLayer(userAccuracyCircle);

  userAccuracyCircle = L.circle([lat, lon], {
    radius: Math.min(accuracyMeters || 180, 1200),
    color: '#0284C7',
    weight: 1.5,
    fillColor: '#0284C7',
    fillOpacity: 0.12,
    interactive: false
  }).addTo(map);

  userMarker = L.marker([lat, lon], {
    icon: L.divIcon({
      className: 'user-loc-icon',
      html: '<div class="user-loc-dot"></div>',
      iconSize: [14, 14],
      iconAnchor: [7, 7]
    }),
    zIndexOffset: 950
  }).addTo(map);

  map.flyTo([lat, lon], 15, { duration: 0.7 });
  if (state.pendingLocAssign) {
    const slot = state.pendingLocAssign;
    state.pendingLocAssign = null;
    chooseABPoint(slot, { id: 'my_location', coord: [lat, lon], title: state.userLocLabel });
  } else {
    renderSidebarAndHud();
  }

  fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lon}&accept-language=${state.lang}`)
    .then((r) => (r.ok ? r.json() : null))
    .then((d) => {
      if (!d || !d.address) return;
      const road = d.address.road || d.address.suburb || d.address.city || d.address.town;
      if (road) {
        state.userLocLabel = { kk: road, ru: road, en: road };
        if (state.fromPoint && state.fromPoint.id === 'my_location') state.fromPoint.title = state.userLocLabel;
        if (state.toPoint && state.toPoint.id === 'my_location') state.toPoint.title = state.userLocLabel;
        renderSidebarAndHud();
      }
    })
    .catch(() => {});
}

function enableManualLocationPick() {
  state.reportEventMode = false;
  state.pickLocationMode = true;
  mapEl.style.cursor = 'crosshair';
  showToast(i18n[state.lang].loc_pick_hint);
  renderSidebarAndHud();
}

let geoWatchId = null;

async function tryNetworkAndYandexGeolocation() {
  // Tier 2: Yandex JS API Geolocation (Wi-Fi / network positioning, very accurate in KZ)
  if (ymapsReady && window.ymaps && window.ymaps.geolocation) {
    try {
      const yRes = await window.ymaps.geolocation.get({ provider: 'auto', mapStateAutoApply: false });
      const first = yRes && yRes.geoObjects ? yRes.geoObjects.get(0) : null;
      const coords = first && first.geometry ? first.geometry.getCoordinates() : null;
      if (Array.isArray(coords) && coords.length === 2 && Number.isFinite(coords[0]) && Number.isFinite(coords[1])) {
        setUserPosition(coords[0], coords[1], 320);
        showToast(state.lang === 'kk' ? 'Орын Yandex арқылы анықталды' : state.lang === 'ru' ? 'Позиция определена через Яндекс' : 'Located via Yandex');
        return;
      }
    } catch {}
  }

  // Tier 3: Server-side /api/locate (ip-api / ipwho / ipinfo, zero CORS/adblock failures)
  try {
    const res = await fetch('/api/locate');
    if (res.ok) {
      const d = await res.json();
      if (d && Number.isFinite(d.lat) && Number.isFinite(d.lon)) {
        setUserPosition(d.lat, d.lon, 600);
        const cityTxt = d.city ? ` (${d.city})` : '';
        showToast(
          state.lang === 'kk'
            ? `Орын желі арқылы анықталды${cityTxt}`
            : state.lang === 'ru'
              ? `Позиция определена по сети${cityTxt}`
              : `Located via network${cityTxt}`
        );
        return;
      }
    }
  } catch {}

  enableManualLocationPick();
}

function locateUser() {
  showToast(i18n[state.lang].loc_detecting);
  if (!navigator.geolocation) {
    tryNetworkAndYandexGeolocation();
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      setUserPosition(pos.coords.latitude, pos.coords.longitude, pos.coords.accuracy);
      if (geoWatchId === null && navigator.geolocation.watchPosition) {
        geoWatchId = navigator.geolocation.watchPosition(
          (livePos) => {
            state.userCoord = [livePos.coords.latitude, livePos.coords.longitude];
            if (userMarker) userMarker.setLatLng(state.userCoord);
            if (userAccuracyCircle) userAccuracyCircle.setLatLng(state.userCoord);
          },
          () => {},
          { enableHighAccuracy: true, maximumAge: 15000 }
        );
      }
    },
    (err) => {
      if (err.code === 2 || err.code === 3) {
        navigator.geolocation.getCurrentPosition(
          (pos2) => setUserPosition(pos2.coords.latitude, pos2.coords.longitude, pos2.coords.accuracy),
          tryNetworkAndYandexGeolocation,
          { enableHighAccuracy: false, timeout: 4000, maximumAge: 300000 }
        );
      } else {
        tryNetworkAndYandexGeolocation();
      }
    },
    { enableHighAccuracy: true, timeout: 4500, maximumAge: 60000 }
  );
}

async function inspectBuildingAt(lat, lon) {
  // Check nearest known POI first (~80 m)
  const near = LOCAL_POIS.find((p) => distSqCoord(p.coord, [lat, lon]) < 0.000001);
  if (near) {
    selectPlace(near);
    return;
  }
  // Try Yandex Geocoder first if Yandex JS API key is active, fallback cleanly to Nominatim
  if (ymapsReady && window.ymaps && typeof window.ymaps.geocode === 'function') {
    try {
      const yRes = await window.ymaps.geocode([lat, lon], { results: 1 });
      const firstGeo = yRes && yRes.geoObjects ? yRes.geoObjects.get(0) : null;
      if (firstGeo) {
        const yTitle = firstGeo.getThoroughfare() || firstGeo.getPremise() || firstGeo.getAddressLine();
        const ySub = firstGeo.getAddressLine() || 'Алматы';
        if (yTitle) {
          selectPlace({
            id: `ym_${lat.toFixed(5)}_${lon.toFixed(5)}`,
            cat: 'landmark',
            coord: [lat, lon],
            title: { kk: yTitle, ru: yTitle, en: yTitle },
            sub: { kk: ySub, ru: ySub, en: ySub },
            meta: { kk: 'Yandex Карты', ru: 'Яндекс Карты', en: 'Yandex Maps' }
          });
          return;
        }
      }
    } catch {}
  }
  // Server-side Yandex Geocoder (key 5750c192...) with automatic Nominatim fallback
  try {
    const res = await fetch(`/api/geocode?lat=${lat}&lon=${lon}&lang=${encodeURIComponent(state.lang)}`);
    const d = res.ok ? await res.json() : null;
    if (d && d.title) {
      const srcLabel = d.source === 'yandex' ? 'Yandex Карты' : 'OpenStreetMap';
      selectPlace({
        id: `geo_${lat.toFixed(5)}_${lon.toFixed(5)}`,
        cat: 'landmark',
        coord: [lat, lon],
        title: { kk: d.title, ru: d.title, en: d.title },
        sub: { kk: d.sub || 'Алматы', ru: d.sub || 'Алматы', en: d.sub || 'Almaty' },
        meta: { kk: srcLabel, ru: srcLabel, en: srcLabel }
      });
    }
  } catch {}
}

function renderSavedEventMarker(evObj, openPopupNow = false) {
  const coord = [evObj.lat, evObj.lon];
  const ev = L.marker(coord, {
    icon: L.divIcon({
      className: 'clean-div-icon',
      html: '<div class="poi-map-pin is-event">!</div>',
      iconSize: [24, 24],
      iconAnchor: [12, 12]
    }),
    zIndexOffset: 880
  }).addTo(map);

  const buildPopupHtml = (confs) => {
    const title = state.lang === 'kk' ? 'Жол оқиғасы' : state.lang === 'ru' ? 'Дорожное событие' : 'Road Incident';
    const btnConfirm = state.lang === 'kk' ? `Растау (${confs})` : state.lang === 'ru' ? `Подтвердить (${confs})` : `Confirm (${confs})`;
    const btnDel = state.lang === 'kk' ? 'Өшіру' : state.lang === 'ru' ? 'Удалить' : 'Delete';
    return `<strong>${title}</strong><br/><div style="margin-top:6px;display:flex;gap:6px;">` +
      `<button type="button" data-ev-confirm="${evObj.id}" style="padding:3px 7px;border-radius:5px;border:1px solid #cbd5e1;background:#f8fafc;cursor:pointer;font-size:11px;">${btnConfirm}</button>` +
      `<button type="button" data-ev-del="${evObj.id}" style="padding:3px 7px;border-radius:5px;border:1px solid #fecaca;background:#fef2f2;color:#b91c1c;cursor:pointer;font-size:11px;">${btnDel}</button>` +
      `</div>`;
  };

  ev.bindPopup(buildPopupHtml(evObj.confirmations || 1));
  ev.on('popupopen', () => {
    const popupEl = ev.getPopup().getElement();
    if (!popupEl) return;
    const cBtn = popupEl.querySelector(`[data-ev-confirm="${evObj.id}"]`);
    const dBtn = popupEl.querySelector(`[data-ev-del="${evObj.id}"]`);
    if (cBtn) {
      cBtn.onclick = async () => {
        const res = await fetch(`/api/events/${evObj.id}/confirm`, { method: 'POST' });
        if (res.ok) {
          const data = await res.json();
          evObj.confirmations = data.item.confirmations;
          ev.setPopupContent(buildPopupHtml(evObj.confirmations));
        }
      };
    }
    if (dBtn) {
      dBtn.onclick = async () => {
        const res = await fetch(`/api/events/${evObj.id}`, { method: 'DELETE' });
        if (!res.ok) return;
        map.removeLayer(ev);
        state.userEvents = state.userEvents.filter((item) => item.id !== evObj.id);
        syncAll();
      };
    }
  });
  if (openPopupNow) ev.openPopup();
  eventMarkers.push(ev);
}

map.on('click', async (e) => {
  if (state.measureMode) {
    state.measurePoints.push([e.latlng.lat, e.latlng.lng]);
    if (typeof renderMeasureLayer === 'function') renderMeasureLayer();
    return;
  }
  if (state.pickLocationMode) {
    setUserPosition(e.latlng.lat, e.latlng.lng);
    return;
  }
  if (state.reportEventMode) {
    state.reportEventMode = false;
    mapEl.style.cursor = '';
    const coord = [e.latlng.lat, e.latlng.lng];
    try {
      const res = await fetch('/api/events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lat: coord[0], lon: coord[1], kind: 'jam' })
      });
      if (res.ok) {
        const data = await res.json();
        state.userEvents.push({ id: data.item.id, lat: data.item.lat, lon: data.item.lon });
        renderSavedEventMarker(data.item, true);
      }
    } catch {
      const fallback = { id: Date.now(), lat: coord[0], lon: coord[1], confirmations: 1 };
      state.userEvents.push({ id: fallback.id, lat: fallback.lat, lon: fallback.lon });
      renderSavedEventMarker(fallback, true);
    }
    syncAll();
    return;
  }
  inspectBuildingAt(e.latlng.lat, e.latlng.lng);
});

map.on('zoomend', renderZoomStops);

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toastPill');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 2200);
}

function setLanguage(lang) {
  state.lang = lang;
  localStorage.setItem('jedel_lang', lang);
  document.documentElement.lang = lang;
  document.title = i18n[lang].page_title;
  const codeMap = { kk: 'ҚАЗ', ru: 'РУС', en: 'ENG' };
  const codeEl = document.getElementById('langCurrentCode');
  if (codeEl) codeEl.textContent = codeMap[lang] || 'ҚАЗ';
  document.querySelectorAll('.lang-option').forEach((opt) => {
    opt.classList.toggle('active', opt.dataset.lang === lang);
  });
  searchInput.placeholder = i18n[lang].search_placeholder;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (i18n[lang][key]) el.textContent = i18n[lang][key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (i18n[lang][key]) el.placeholder = i18n[lang][key];
  });
  document.querySelectorAll('[data-i18n-title]').forEach((el) => {
    const key = el.dataset.i18nTitle;
    if (i18n[lang][key]) el.title = i18n[lang][key];
  });

  if (state.selectedPoi) {
    document.getElementById('placeCardTitle').textContent = pickText(state.selectedPoi.title);
    document.getElementById('placeCardSub').textContent = pickText(state.selectedPoi.sub);
    document.getElementById('placeCardMeta').textContent = pickText(state.selectedPoi.meta);
  }

  syncAll();
}

// Modals & Pickers
const modalBackdrop = document.getElementById('modalBackdrop');
function openModal(modalId) {
  document.querySelectorAll('.modal-view').forEach((v) => {
    v.classList.toggle('hidden', v.dataset.modalView !== modalId);
  });
  modalBackdrop.setAttribute('aria-labelledby', modalId === 'business' ? 'modalTitleBiz' : 'modalTitle');
  modalBackdrop.classList.remove('hidden');
}
function closeModal() {
  modalBackdrop.classList.add('hidden');
}
document.querySelectorAll('.nav-modal-btn').forEach((btn) => {
  btn.addEventListener('click', () => openModal(btn.dataset.modal));
});
document.getElementById('modalCloseBtn').addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', (e) => {
  if (e.target === modalBackdrop) closeModal();
});

// Separate A / B Pickers with My Location + Same-Point Conflict Clearing
const QUICK_AB_POINTS = [
  { id: 'p_sdu', coord: [43.20814, 76.66895], title: { kk: 'СДУ университеті', ru: 'Университет СДУ', en: 'SDU University' } },
  { id: 'p_abay_dostyk', coord: [43.24310, 76.95651], title: { kk: 'Абай / Достық', ru: 'пр. Абая / Достык', en: 'Abay / Dostyk' } },
  { id: 'p_altyn', coord: [43.23236, 76.78931], title: { kk: 'Алтын Орда базары', ru: 'Рынок Алтын Орда', en: 'Altyn Orda Market' } },
  { id: 'p_sairan_bus', coord: [43.23742, 76.89022], title: { kk: 'Сайран / Абай', ru: 'Сайран / Абая', en: 'Sairan / Abay' } },
  { id: 'p_park_pres', coord: [43.19285, 76.88565], title: { kk: 'Тұңғыш Президент саябағы', ru: 'Парк Президента', en: 'President Park' } },
  { id: 'p_esentai', coord: [43.21763, 76.92790], title: { kk: 'Esentai / Достық', ru: 'Esentai / Достык', en: 'Esentai / Dostyk' } },
  { id: 'p_mega', coord: [43.20165, 76.89232], title: { kk: 'Mega Alma-Ata СО', ru: 'ТРЦ Mega Alma-Ata', en: 'Mega Alma-Ata' } },
  { id: 'p_dostyk_plaza', coord: [43.23345, 76.95645], title: { kk: 'Dostyk Plaza СО', ru: 'ТРЦ Dostyk Plaza', en: 'Dostyk Plaza' } },
  { id: 'p_almaty2', coord: [43.27425, 76.93955], title: { kk: 'Алматы-2 вокзалы', ru: 'Вокзал Алматы-2', en: 'Almaty-2 Station' } }
];

function closePickers() {
  ['menuFrom', 'menuTo'].forEach((id) => {
    const m = document.getElementById(id);
    if (m) m.classList.add('hidden');
  });
  ['pickFromBtn', 'pickToBtn'].forEach((id) => {
    const b = document.getElementById(id);
    if (b) b.setAttribute('aria-expanded', 'false');
  });
}

function tryBuildRouteFromAB() {
  if (!state.fromPoint || !state.toPoint) {
    state.hasActiveRoute = false;
    state.customRoute = null;
    syncAll();
    return;
  }
  const fId = state.fromPoint.id;
  const tId = state.toPoint.id;
  const matchPreset = (a, b, corr) => {
    if (fId === a && tId === b) {
      state.direction = 'inbound';
      setCorridor(corr);
      return true;
    }
    if (fId === b && tId === a) {
      state.direction = 'outbound';
      setCorridor(corr);
      return true;
    }
    return false;
  };
  if (matchPreset('p_sdu', 'p_abay_dostyk', 'sdu_dostyk')) return;
  if (matchPreset('p_altyn', 'p_sairan_bus', 'altyn_metro')) return;
  if (matchPreset('p_park_pres', 'p_esentai', 'alfarabi_esentai')) return;

  buildCustomRouteFromTo(state.fromPoint, state.toPoint);
}

async function buildCustomRouteFromTo(fromPt, toPt) {
  state.userCoord = fromPt.coord;
  state.userLocLabel = fromPt.title;
  await buildCustomRouteTo(toPt);
}

function chooseABPoint(slot, pt) {
  if (slot === 'from') {
    state.fromPoint = pt;
    if (state.toPoint && state.toPoint.id === pt.id) {
      state.toPoint = null;
    }
  } else {
    state.toPoint = pt;
    if (state.fromPoint && state.fromPoint.id === pt.id) {
      state.fromPoint = null;
    }
  }
  closePickers();
  tryBuildRouteFromAB();
}

function openABMenu(slot) {
  const menuId = slot === 'from' ? 'menuFrom' : 'menuTo';
  const btnId = slot === 'from' ? 'pickFromBtn' : 'pickToBtn';
  const menu = document.getElementById(menuId);
  const wasOpen = !menu.classList.contains('hidden');
  closePickers();
  if (wasOpen) return;

  menu.innerHTML = '';
  const myLocLi = document.createElement('li');
  const myLocBtn = document.createElement('button');
  myLocBtn.type = 'button';
  myLocBtn.className = 'ab-dropdown-item is-my-loc';
  myLocBtn.textContent = state.lang === 'kk' ? 'Менің орным (GPS)' : state.lang === 'ru' ? 'Моё местоположение (GPS)' : 'My location (GPS)';
  myLocBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    closePickers();
    state.pendingLocAssign = slot;
    locateUser();
  });
  myLocLi.appendChild(myLocBtn);
  menu.appendChild(myLocLi);

  QUICK_AB_POINTS.forEach((pt) => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ab-dropdown-item';
    btn.textContent = pickText(pt.title);
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      chooseABPoint(slot, pt);
    });
    li.appendChild(btn);
    menu.appendChild(li);
  });

  menu.classList.remove('hidden');
  document.getElementById(btnId).setAttribute('aria-expanded', 'true');
}

document.getElementById('pickFromBtn').addEventListener('click', (e) => {
  e.stopPropagation();
  openABMenu('from');
});
document.getElementById('pickToBtn').addEventListener('click', (e) => {
  e.stopPropagation();
  openABMenu('to');
});

document.addEventListener('click', (e) => {
  closePickers();
  if (!e.target.closest('#searchWrap')) {
    document.getElementById('searchResults').classList.add('hidden');
  }
  if (!e.target.closest('#langDropdown')) {
    document.getElementById('langMenu').classList.add('hidden');
    document.getElementById('langToggle').setAttribute('aria-expanded', 'false');
  }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closePickers();
    closeModal();
    document.getElementById('searchResults').classList.add('hidden');
    document.getElementById('langMenu').classList.add('hidden');
  }
});

// Controls — Language Dropdown
document.getElementById('langToggle').addEventListener('click', (e) => {
  e.stopPropagation();
  const menu = document.getElementById('langMenu');
  const open = menu.classList.toggle('hidden') === false;
  document.getElementById('langToggle').setAttribute('aria-expanded', String(open));
});

document.querySelectorAll('.lang-option').forEach((opt) => {
  opt.addEventListener('click', (e) => {
    e.stopPropagation();
    document.getElementById('langMenu').classList.add('hidden');
    document.getElementById('langToggle').setAttribute('aria-expanded', 'false');
    setLanguage(opt.dataset.lang);
  });
});

document.getElementById('shareBtn').addEventListener('click', () => {
  const shareUrl = `${window.location.origin}${window.location.pathname}?corridor=${state.corridor}&mode=${state.mode}&t=${state.offsetMin}`;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(shareUrl).catch(() => {});
  }
  showToast(i18n[state.lang].share_copied);
});

document.querySelectorAll('.seg-btn').forEach((btn) => {
  btn.addEventListener('click', () => setMode(btn.dataset.mode));
});

const timeSliderEl = document.getElementById('timeSlider');
timeSliderEl.addEventListener('input', (e) => {
  state.offsetMin = sliderPosToOffset(e.target.value);
  syncAll();
});

timeSliderEl.addEventListener('change', (e) => {
  state.offsetMin = snapSliderPos(e.target.value);
  syncAll();
});

document.querySelectorAll('.time-tick').forEach((tk) => {
  tk.addEventListener('click', () => {
    state.offsetMin = parseInt(tk.dataset.offset, 10) || 0;
    syncAll();
  });
});

document.getElementById('demoDayBtn').addEventListener('click', () => {
  state.demoHour = state.demoHour === null ? 9 : null;
  syncAll();
});

// Resizable Left Sidebar
const resizerEl = document.getElementById('sidebarResizer');
const workspaceEl = document.querySelector('.app-workspace');
if (resizerEl && workspaceEl) {
  let isResizing = false;
  resizerEl.addEventListener('mousedown', (e) => {
    e.preventDefault();
    isResizing = true;
    resizerEl.classList.add('is-dragging');
    document.body.style.cursor = 'col-resize';
  });
  document.addEventListener('mousemove', (e) => {
    if (!isResizing) return;
    const w = Math.max(280, Math.min(520, e.clientX));
    workspaceEl.style.setProperty('--sidebar-w', `${w}px`);
    map.invalidateSize({ animate: false });
    if (yandexMap && yandexMapActive) {
      yandexMap.container.fitToViewport();
      syncYandexViewport();
    }
  });
  document.addEventListener('mouseup', () => {
    if (!isResizing) return;
    isResizing = false;
    resizerEl.classList.remove('is-dragging');
    document.body.style.cursor = '';
    map.invalidateSize();
    if (yandexMap && yandexMapActive) {
      yandexMap.container.fitToViewport();
      syncYandexViewport();
    }
  });
}

document.getElementById('busCardRelay').addEventListener('click', () => selectBusRoute('relay'));
document.getElementById('busCardDirect').addEventListener('click', () => selectBusRoute('direct'));
document.getElementById('busCardAlt').addEventListener('click', () => selectBusRoute('alt'));
document.getElementById('busCardAlt2').addEventListener('click', () => selectBusRoute('alt2'));
document.getElementById('carCardPrimary').addEventListener('click', () => selectCarRoute('primary'));
document.getElementById('carCardDetour').addEventListener('click', () => selectCarRoute('detour'));
function clearActiveRoute() {
  state.hasActiveRoute = false;
  state.fromPoint = null;
  state.toPoint = null;
  state.customRoute = null;
  state.selectedBusNum = null;
  state.nearestPromoPoi = null;
  state.nearestPromoDistM = 0;
  clearShockState();
  const shockEl = document.getElementById('shockToggle');
  if (shockEl) shockEl.checked = false;
  syncAll();
}

document.getElementById('clearRouteBtn').addEventListener('click', clearActiveRoute);
document.getElementById('clearRouteLabeledBtn').addEventListener('click', clearActiveRoute);
document.getElementById('mapClearRouteBtn').addEventListener('click', clearActiveRoute);

document.getElementById('allBusesToggleBtn').addEventListener('click', () => {
  state.showAllBuses = !state.showAllBuses;
  state.selectedBusNum = null;
  syncAll();
});

document.getElementById('weatherToggle').addEventListener('change', (e) => {
  state.weatherProtected = e.target.checked;
  syncAll();
});

document.getElementById('shockToggle').addEventListener('change', (e) => {
  if (e.target.checked) {
    triggerFlowShock();
  } else {
    clearShockState();
    state.carChoice = 'primary';
    syncAll();
  }
});

document.getElementById('trafficToggleBtn').addEventListener('click', () => {
  state.showTraffic = !state.showTraffic;
  syncAll();
});

document.getElementById('layerToggleBtn').addEventListener('click', () => {
  state.isSatellite = !state.isSatellite;
  if (yandexMapActive) {
    syncYandexMapType();
  } else if (state.isSatellite) {
    map.removeLayer(osmLayer);
    satLayer.addTo(map);
  } else {
    map.removeLayer(satLayer);
    osmLayer.addTo(map);
  }
  renderSidebarAndHud();
  if (typeof syncLayersTab === 'function') syncLayersTab();
});

document.getElementById('reportEventBtn').addEventListener('click', () => {
  state.pickLocationMode = false;
  state.reportEventMode = !state.reportEventMode;
  mapEl.style.cursor = state.reportEventMode ? 'crosshair' : '';
  renderSidebarAndHud();
});

const promoFocusBtnEl = document.getElementById('promoFocusBtn');
if (promoFocusBtnEl) {
  promoFocusBtnEl.addEventListener('click', () => {
    if (state.nearestPromoPoi) {
      selectPlace(state.nearestPromoPoi);
      return;
    }
    const spot = ROUTES[state.corridor].coffeeSpot;
    map.flyTo(spot.coord, 15, { duration: 0.65 });
    setTimeout(() => {
      if (coffeeMarker) coffeeMarker.openPopup();
    }, 680);
  });
}

document.getElementById('zoomStopsBtn').addEventListener('click', () => {
  const cData = ROUTES[state.corridor];
  const target = cData.bus.relay.hubCoord || cData.origin;
  map.flyTo(target, 14.5, { duration: 0.6 });
});

document.getElementById('locateBtn').addEventListener('click', locateUser);
document.getElementById('reverseDirBtn').addEventListener('click', () => {
  const tmp = state.fromPoint;
  state.fromPoint = state.toPoint;
  state.toPoint = tmp;
  state.direction = state.direction === 'inbound' ? 'outbound' : 'inbound';
  if (state.fromPoint && state.toPoint) {
    tryBuildRouteFromAB();
  } else {
    syncAll();
  }
});

document.getElementById('reviewForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!state.selectedPoi) return;
  const input = document.getElementById('reviewTextInput');
  const rating = parseInt(document.getElementById('reviewRatingSelect').value, 10) || 5;
  const comment = input.value.trim();
  if (!comment) return;

  try {
    const res = await fetch(`/api/places/${encodeURIComponent(state.selectedPoi.id)}/reviews`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ author: 'Қолданушы', rating, comment })
    });
    if (res.ok) {
      const data = await res.json();
      input.value = '';
      state.selectedPoi.rating = data.rating;
      state.selectedPoi.reviewCount = data.reviewCount;
      loadPlaceReviews(state.selectedPoi.id, data.rating, data.reviewCount);
      showToast(state.lang === 'kk' ? 'Пікір сақталды' : state.lang === 'ru' ? 'Отзыв сохранён' : 'Review saved');
    }
  } catch {}
});

// Boot + Hydrate from SQLite DB
async function hydrateFromDb() {
  try {
    const [pRes, eRes] = await Promise.all([
      fetch('/api/places'),
      fetch('/api/events')
    ]);
    if (pRes.ok) {
      const pData = await pRes.json();
      if (Array.isArray(pData.items) && pData.items.length > 0) {
        LOCAL_POIS = pData.items;
      }
    }
    if (eRes.ok) {
      const eData = await eRes.json();
      if (Array.isArray(eData.items)) {
        eData.items.forEach((evObj) => {
          state.userEvents.push({ id: evObj.id, lat: evObj.lat, lon: evObj.lon });
          renderSavedEventMarker(evObj, false);
        });
      }
    }
    syncAll();
  } catch {}
}

setLanguage(state.lang);
if (state.hasActiveRoute) frameCorridor(state.corridor, false);
hydrateFromDb();
setTimeout(() => {
  map.invalidateSize();
  if (state.hasActiveRoute) frameCorridor(state.corridor, false);
}, 200);

// Dismiss animated logo splash screen once boot & animation finish
(function dismissLoadingScreen() {
  const splash = document.getElementById('loadingScreen');
  if (!splash) return;
  const hideSplash = () => {
    splash.classList.add('is-hidden');
    setTimeout(() => {
      splash.style.display = 'none';
      map.invalidateSize();
    }, 400);
  };
  setTimeout(hideSplash, 1050);
})();

// ============================================================================
// FULL GIS ENGINE MODULE:
// 1. 4-Tab GIS Navigation (Explore / Routes / Live Transit / Layers & Tools)
// 2. Real Graph Engine (Dijkstra, A*, K-Shortest, DFS 15-min Isochrone)
// 3. Real-Time Bus Radar (1s live ticker, route filter, camera follow)
// 4. GIS Distance Ruler & Live Coordinate Readout
// ============================================================================

var ALMATY_GRAPH = window.JedelGraph
  ? window.JedelGraph.buildAlmatyGraph(TRAFFIC_ARTERIES, ALL_BUSES, METRO_LINE)
  : null;

window.ALMATY_GRAPH = ALMATY_GRAPH;

var dfsLayers = [];
var measureLayers = [];
var liveTransitTicker = null;

function setActiveTab(tabName) {
  state.activeTab = tabName;
  document.querySelectorAll('.gis-tab').forEach((btn) => {
    const isAct = btn.dataset.tab === tabName;
    btn.classList.toggle('active', isAct);
    btn.setAttribute('aria-selected', String(isAct));
  });
  document.querySelectorAll('.gis-pane').forEach((pane) => {
    pane.classList.toggle('hidden', pane.dataset.pane !== tabName);
  });
  if (tabName === 'transit') {
    if (!state.showAllBuses && !state.selectedBusNum) {
      state.showAllBuses = true;
      renderAllCityBuses();
    }
    ensureLiveTransitTicker();
    renderTransitList();
  }
  syncGisModules();
}

document.querySelectorAll('.gis-tab').forEach((btn) => {
  btn.addEventListener('click', () => setActiveTab(btn.dataset.tab));
});

// 1. Nearby Nearest Points (sorted by real Haversine distance from user GPS or map center)
function renderDirectoryList() {
  const ul = document.getElementById('directoryList');
  if (!ul) return;
  const center = map.getCenter();
  const refCoord = state.userCoord || [center.lat, center.lng];
  const pool = state.activeCat
    ? LOCAL_POIS.filter((p) => p.cat === state.activeCat)
    : LOCAL_POIS.filter((p) => p.cat !== 'sergek');

  const ranked = pool
    .map((poi) => ({ poi, distM: Math.round(haversineMeters(refCoord, poi.coord)) }))
    .sort((a, b) => a.distM - b.distM)
    .slice(0, 6);

  ul.innerHTML = '';
  ranked.forEach(({ poi, distM }) => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'dir-item-btn';

    const main = document.createElement('div');
    main.className = 'dir-item-main';
    const title = document.createElement('span');
    title.className = 'dir-item-title';
    title.textContent = pickText(poi.title);
    const sub = document.createElement('span');
    sub.className = 'dir-item-sub';
    sub.textContent = pickText(poi.sub);
    main.append(title, sub);

    const tag = document.createElement('span');
    tag.className = 'dir-item-tag';
    tag.textContent = distM < 1000 ? `${distM} м` : `${(distM / 1000).toFixed(1)} км`;

    btn.append(main, tag);
    btn.addEventListener('click', () => selectPlace(poi));
    li.appendChild(btn);
    ul.appendChild(li);
  });
}

map.on('moveend', () => {
  if (state.activeTab === 'explore' && !state.userCoord) {
    renderDirectoryList();
  }
});

const exploreLocateBtn = document.getElementById('exploreLocateBtn');
if (exploreLocateBtn) exploreLocateBtn.addEventListener('click', locateUser);

// Coordinate search support (e.g. "43.238, 76.945")
searchInput.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter') return;
  const m = searchInput.value.trim().match(/^(-?\d+(?:\.\d+)?)\s*[,;\s]\s*(-?\d+(?:\.\d+)?)$/);
  if (!m) return;
  e.preventDefault();
  const lat = parseFloat(m[1]);
  const lon = parseFloat(m[2]);
  if (lat >= 42.5 && lat <= 44.0 && lon >= 76.0 && lon <= 78.0) {
    selectPlace({
      id: `coord_${lat.toFixed(5)}_${lon.toFixed(5)}`,
      cat: 'landmark',
      coord: [lat, lon],
      title: { kk: `Координат (${lat.toFixed(4)}, ${lon.toFixed(4)})`, ru: `Координаты (${lat.toFixed(4)}, ${lon.toFixed(4)})`, en: `Coordinates (${lat.toFixed(4)}, ${lon.toFixed(4)})` },
      sub: { kk: 'Алматы / WGS84', ru: 'Алматы / WGS84', en: 'Almaty / WGS84' },
      meta: { kk: 'Қолмен енгізілген нүкте', ru: 'Точка по координатам', en: 'Coordinate point' }
    });
  }
});

// 2. Graph Algorithm Engine Integration (Dijkstra / A* / DFS Reachability)
function updateGraphTelemetry() {
  const badge = document.getElementById('graphSizeBadge');
  const tel = document.getElementById('algoTelemetry');
  if (!ALMATY_GRAPH) return;
  if (badge) badge.textContent = `${ALMATY_GRAPH.nodeCount}V / ${ALMATY_GRAPH.edgeCount}E`;

  document.querySelectorAll('.algo-btn[data-algo]').forEach((b) => {
    if (b.dataset.algo === 'dfs') {
      b.classList.toggle('active', state.showDfsZone);
    } else {
      b.classList.toggle('active', state.routingAlgo === b.dataset.algo);
    }
  });

  if (!tel) return;
  const activeCoords = getActiveRoutePolyline();
  if (!activeCoords || activeCoords.length < 2) {
    if (state.showDfsZone && state.lastGraphResult && state.lastGraphResult.algorithm === 'DFS') {
      const r = state.lastGraphResult;
      tel.textContent = `DFS 15m: ${r.reachableCount} nodes reachable / ${r.dfsCalls} steps / ${r.computeMs} ms`;
    } else {
      tel.textContent = state.lang === 'kk'
        ? `${state.routingAlgo === 'astar' ? 'A*' : 'Dijkstra'} дайын: А және Б таңдаңыз`
        : state.lang === 'ru'
          ? `${state.routingAlgo === 'astar' ? 'A*' : 'Dijkstra'} готов: выберите А и Б`
          : `${state.routingAlgo === 'astar' ? 'A*' : 'Dijkstra'} ready: select A and B`;
    }
    return;
  }

  const startCoord = activeCoords[0];
  const endCoord = activeCoords[activeCoords.length - 1];
  const sNode = window.JedelGraph.findNearestNode(ALMATY_GRAPH, startCoord);
  const eNode = window.JedelGraph.findNearestNode(ALMATY_GRAPH, endCoord);
  const { score } = computeAlmatyTraffic();
  const trafficMult = Math.max(0, (score - 3) / 7);
  const opts = { mode: state.mode, trafficMult, events: state.userEvents };

  const res = state.routingAlgo === 'astar'
    ? window.JedelGraph.aStar(ALMATY_GRAPH, sNode.id, eNode.id, opts)
    : window.JedelGraph.dijkstra(ALMATY_GRAPH, sNode.id, eNode.id, opts);

  state.lastGraphResult = res;
  const altCount = isRouteCongested(activeCoords)
    ? window.JedelGraph.kShortestPaths(ALMATY_GRAPH, sNode.id, eNode.id, 3, opts).length
    : 1;
  tel.textContent = `${res.algorithm}: ${res.explored} nodes / ${res.computeMs} ms / ${res.distKm} km / K=${altCount}`;
}

function renderDfsIsochroneLayer() {
  dfsLayers.forEach((l) => map.removeLayer(l));
  dfsLayers = [];
  if (!state.showDfsZone || !ALMATY_GRAPH) return;

  const origin = state.dfsOriginCoord
    || (state.fromPoint ? state.fromPoint.coord : null)
    || state.userCoord
    || [map.getCenter().lat, map.getCenter().lng];
  const startNode = window.JedelGraph.findNearestNode(ALMATY_GRAPH, origin);
  const { score } = computeAlmatyTraffic();
  const trafficMult = Math.max(0, (score - 3) / 7);
  const res = window.JedelGraph.dfsReachability(ALMATY_GRAPH, startNode.id, 15, {
    mode: state.mode,
    trafficMult,
    events: state.userEvents
  });
  state.lastGraphResult = res;

  res.reachableEdges.forEach((seg) => {
    const line = L.polyline(seg, {
      color: '#0F766E',
      weight: 3,
      opacity: 0.55,
      interactive: false
    }).addTo(map);
    dfsLayers.push(line);
  });

  const centerDot = L.circleMarker(ALMATY_GRAPH.nodes[startNode.id].coord, {
    radius: 6,
    fillColor: '#D9A207',
    color: '#171715',
    weight: 2,
    fillOpacity: 1
  }).addTo(map);
  centerDot.bindTooltip(`DFS 15m: ${res.reachableCount} nodes (${res.computeMs} ms)`, {
    className: 'stop-tip',
    direction: 'top'
  });
  dfsLayers.push(centerDot);
}

function toggleDfsZone() {
  state.showDfsZone = !state.showDfsZone;
  if (state.showDfsZone) {
    state.dfsOriginCoord = state.fromPoint
      ? state.fromPoint.coord
      : (state.userCoord || [map.getCenter().lat, map.getCenter().lng]);
  }
  renderDfsIsochroneLayer();
  syncGisModules();
}

document.querySelectorAll('.algo-btn[data-algo]').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (btn.dataset.algo === 'dfs') {
      toggleDfsZone();
      return;
    }
    state.routingAlgo = btn.dataset.algo;
    updateGraphTelemetry();
  });
});

const dfsIsoBtn = document.getElementById('dfsIsochroneBtn');
if (dfsIsoBtn) dfsIsoBtn.addEventListener('click', toggleDfsZone);

// 3. Real-Time City Bus Radar (Transit Tab + 1s Live Ticker + Camera Follow)
function renderTransitList() {
  const ul = document.getElementById('transitList');
  const statusEl = document.getElementById('transitLiveStatus');
  const demoBtn = document.getElementById('transitDemoBtn');
  const liveBtn = document.getElementById('transitLiveToggleBtn');
  if (!ul) return;

  const effDate = getEffectiveDate();
  const operating = isBusOperatingHour(effDate);
  const hh = String(effDate.getHours()).padStart(2, '0');
  const mm = String(effDate.getMinutes()).padStart(2, '0');
  if (statusEl) {
    statusEl.textContent = operating
      ? `LIVE ${hh}:${mm} / ${ALL_BUSES.length} routes`
      : `${hh}:${mm} / 06:00-22:00`;
  }
  if (demoBtn) {
    if (!operating && state.demoHour === null) {
      demoBtn.textContent = '09:00';
      demoBtn.classList.remove('hidden');
    } else if (state.demoHour !== null) {
      demoBtn.textContent = state.lang === 'kk' ? 'Қазір' : state.lang === 'ru' ? 'Сейчас' : 'Now';
      demoBtn.classList.remove('hidden');
    } else {
      demoBtn.classList.add('hidden');
    }
  }
  if (liveBtn) {
    liveBtn.classList.toggle('active', state.showAllBuses);
  }

  const q = (state.transitFilter || '').trim().toLowerCase();
  const filtered = ALL_BUSES.filter((b) =>
    !q || b.num.toLowerCase().includes(q) || pickText(b.title).toLowerCase().includes(q)
  );

  ul.innerHTML = '';
  filtered.forEach((bus) => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `transit-row-btn${state.selectedBusNum === bus.num ? ' active' : ''}`;

    const numBox = document.createElement('span');
    numBox.className = 'transit-num-box';
    numBox.textContent = bus.num;

    const info = document.createElement('div');
    info.className = 'transit-info';
    const title = document.createElement('span');
    title.className = 'transit-title';
    title.textContent = pickText(bus.title);
    const meta = document.createElement('span');
    meta.className = 'transit-meta';
    const nextMin = getNextBusMinutes(bus.num, effDate);
    const spec = BUS_TIMETABLE[bus.num] || { headwayMin: 10 };
    meta.textContent = operating
      ? `${spec.headwayMin} min headway / LIVE`
      : '06:00-22:00';
    info.append(title, meta);

    const etaCol = document.createElement('span');
    etaCol.className = 'transit-eta-col';
    etaCol.textContent = operating ? `${nextMin}m` : '--';

    btn.append(numBox, info, etaCol);
    btn.addEventListener('click', () => {
      state.selectedBusNum = state.selectedBusNum === bus.num ? null : bus.num;
      state.followBusNum = null;
      if (state.selectedBusNum && bus.coords.length > 0) {
        map.fitBounds(L.latLngBounds(bus.coords), { padding: [50, 50] });
      }
      ensureLiveTransitTicker();
      syncAll();
    });
    li.appendChild(btn);
    ul.appendChild(li);
  });

  updateLiveBusTracker();
}

function updateLiveBusTracker() {
  const card = document.getElementById('busLiveCard');
  const titleEl = document.getElementById('busLiveTitle');
  const metricsEl = document.getElementById('busLiveMetrics');
  const followBtn = document.getElementById('busFollowBtn');
  if (!card) return;

  if (!state.selectedBusNum) {
    card.classList.add('hidden');
    return;
  }
  const bus = ALL_BUSES.find((b) => b.num === state.selectedBusNum);
  if (!bus) {
    card.classList.add('hidden');
    return;
  }
  card.classList.remove('hidden');
  if (titleEl) titleEl.textContent = pickText(bus.title);
  const effDate = getEffectiveDate();
  const operating = isBusOperatingHour(effDate);
  const progresses = getScheduledBusProgresses(bus.num, effDate);
  if (operating && progresses.length > 0) {
    const p = progresses[0];
    const idx = Math.max(0, Math.min(bus.coords.length - 1, Math.floor(p * (bus.coords.length - 1))));
    const coord = bus.coords[idx];
    const speed = 22 + (parseInt(bus.num, 10) % 14);
    const nextMin = getNextBusMinutes(bus.num, effDate);
    if (metricsEl) {
      metricsEl.textContent = `${speed} km/h / ${Math.round(p * 100)}% / next ${nextMin}m / ${coord[0].toFixed(4)}, ${coord[1].toFixed(4)}`;
    }
    if (state.followBusNum === bus.num) {
      map.panTo(coord, { animate: true, duration: 0.6 });
    }
  } else if (metricsEl) {
    metricsEl.textContent = state.lang === 'kk'
      ? 'Түнгі үзіліс (06:00-22:00) / 09:00 батырмасын басыңыз'
      : state.lang === 'ru'
        ? 'Ночной перерыв (06:00-22:00) / нажмите 09:00'
        : 'Night break (06:00-22:00) / press 09:00';
  }
  if (followBtn) followBtn.classList.toggle('active', state.followBusNum === bus.num);
}

function ensureLiveTransitTicker() {
  if (liveTransitTicker) return;
  liveTransitTicker = setInterval(() => {
    if (state.showAllBuses || state.selectedBusNum) {
      renderAllCityBuses();
      updateLiveBusTracker();
    }
  }, 1500);
}

const transitFilterEl = document.getElementById('transitFilterInput');
if (transitFilterEl) {
  transitFilterEl.addEventListener('input', (e) => {
    state.transitFilter = e.target.value;
    renderTransitList();
  });
}

const transitLiveBtn = document.getElementById('transitLiveToggleBtn');
if (transitLiveBtn) {
  transitLiveBtn.addEventListener('click', () => {
    state.showAllBuses = !state.showAllBuses;
    if (state.showAllBuses) ensureLiveTransitTicker();
    syncAll();
  });
}

const transitDemoBtn = document.getElementById('transitDemoBtn');
if (transitDemoBtn) {
  transitDemoBtn.addEventListener('click', () => {
    state.demoHour = state.demoHour === null ? 9 : null;
    ensureLiveTransitTicker();
    syncAll();
  });
}

const busLiveCloseBtn = document.getElementById('busLiveCloseBtn');
if (busLiveCloseBtn) {
  busLiveCloseBtn.addEventListener('click', () => {
    state.selectedBusNum = null;
    state.followBusNum = null;
    syncAll();
  });
}

const busFollowBtn = document.getElementById('busFollowBtn');
if (busFollowBtn) {
  busFollowBtn.addEventListener('click', () => {
    if (!state.selectedBusNum) return;
    state.followBusNum = state.followBusNum === state.selectedBusNum ? null : state.selectedBusNum;
    ensureLiveTransitTicker();
    updateLiveBusTracker();
  });
}

// 4. GIS Distance Ruler (Measure Tool)
function renderMeasureLayer() {
  measureLayers.forEach((l) => map.removeLayer(l));
  measureLayers = [];
  const readout = document.getElementById('measureReadout');
  const clearBtn = document.getElementById('measureClearBtn');
  const stateLbl = document.getElementById('measureStateLabel');
  const toggleBtn = document.getElementById('measureToggleBtn');

  if (toggleBtn) toggleBtn.classList.toggle('active', state.measureMode);
  if (stateLbl) stateLbl.textContent = state.measureMode ? 'ON' : 'OFF';

  if (state.measurePoints.length === 0) {
    if (readout) readout.classList.toggle('hidden', !state.measureMode);
    if (readout) readout.textContent = '0.00 km (0 pts)';
    if (clearBtn) clearBtn.classList.add('hidden');
    return;
  }

  let totalM = 0;
  for (let i = 1; i < state.measurePoints.length; i++) {
    totalM += haversineMeters(state.measurePoints[i - 1], state.measurePoints[i]);
  }
  const line = L.polyline(state.measurePoints, {
    color: '#171715',
    weight: 2.5,
    dashArray: '5, 5'
  }).addTo(map);
  measureLayers.push(line);

  state.measurePoints.forEach((pt, idx) => {
    const dot = L.circleMarker(pt, {
      radius: 4.5,
      fillColor: idx === 0 ? '#D9A207' : '#F9F8F4',
      color: '#171715',
      weight: 2,
      fillOpacity: 1
    }).addTo(map);
    measureLayers.push(dot);
  });

  if (readout) {
    readout.classList.remove('hidden');
    const km = (totalM / 1000).toFixed(2);
    const walkMin = Math.round((totalM / 1000 / 4.8) * 60);
    readout.textContent = `${km} km (${Math.round(totalM)} m) / ~${walkMin}m walk`;
  }
  if (clearBtn) clearBtn.classList.remove('hidden');
}

const measureToggleBtn = document.getElementById('measureToggleBtn');
if (measureToggleBtn) {
  measureToggleBtn.addEventListener('click', () => {
    state.measureMode = !state.measureMode;
    state.reportEventMode = false;
    state.pickLocationMode = false;
    mapEl.style.cursor = state.measureMode ? 'crosshair' : '';
    renderMeasureLayer();
  });
}

const measureClearBtn = document.getElementById('measureClearBtn');
if (measureClearBtn) {
  measureClearBtn.addEventListener('click', () => {
    state.measurePoints = [];
    renderMeasureLayer();
  });
}

// 5. Layers Tab Synchronization
function syncLayersTab() {
  const setRow = (btnId, lblId, on) => {
    const b = document.getElementById(btnId);
    const l = document.getElementById(lblId);
    if (b) b.classList.toggle('active', on);
    if (l) l.textContent = on ? 'ON' : 'OFF';
  };
  setRow('layerTrafficRowBtn', 'layerTrafficState', state.showTraffic);
  setRow('layerBusesRowBtn', 'layerBusesState', state.showAllBuses);
  setRow('layerMetroRowBtn', 'layerMetroState', state.activeCat === 'metro');
  setRow('layerSergekRowBtn', 'layerSergekState', state.activeCat === 'sergek');
  setRow('layerSatRowBtn', 'layerSatState', state.isSatellite);
  setRow('dfsIsochroneBtn', 'dfsStateLabel', state.showDfsZone);
}

const bindClick = (id, fn) => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('click', fn);
};
bindClick('layerTrafficRowBtn', () => document.getElementById('trafficToggleBtn').click());
bindClick('layerBusesRowBtn', () => document.getElementById('allBusesToggleBtn').click());
bindClick('layerMetroRowBtn', () => {
  state.activeCat = state.activeCat === 'metro' ? null : 'metro';
  syncAll();
});
bindClick('layerSergekRowBtn', () => {
  state.activeCat = state.activeCat === 'sergek' ? null : 'sergek';
  syncAll();
});
bindClick('layerSatRowBtn', () => document.getElementById('layerToggleBtn').click());
bindClick('layersReportBtn', () => document.getElementById('reportEventBtn').click());

// 6. Live Coordinate Readout Bar
const coordBarEl = document.getElementById('coordBar');
if (coordBarEl) {
  map.on('mousemove', (e) => {
    coordBarEl.textContent = `${e.latlng.lat.toFixed(5)}, ${e.latlng.lng.toFixed(5)}`;
  });
  coordBarEl.addEventListener('click', () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(coordBarEl.textContent).catch(() => {});
    }
    showToast(coordBarEl.textContent);
  });
}

function syncGisModules() {
  renderDirectoryList();
  updateGraphTelemetry();
  if (state.showDfsZone) renderDfsIsochroneLayer();
  if (state.activeTab === 'transit') renderTransitList();
  syncLayersTab();
}

// Initial GIS sync on boot
syncGisModules();
ensureLiveTransitTicker();

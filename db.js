const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');

const DB_PATH = path.join(__dirname, 'jedel.db');
const db = new DatabaseSync(DB_PATH);

db.exec(`
  PRAGMA journal_mode = WAL;

  CREATE TABLE IF NOT EXISTS places (
    id TEXT PRIMARY KEY,
    cat TEXT NOT NULL,
    lat REAL NOT NULL,
    lon REAL NOT NULL,
    title_kk TEXT NOT NULL,
    title_ru TEXT NOT NULL,
    title_en TEXT NOT NULL,
    sub_kk TEXT NOT NULL,
    sub_ru TEXT NOT NULL,
    sub_en TEXT NOT NULL,
    meta_kk TEXT NOT NULL,
    meta_ru TEXT NOT NULL,
    meta_en TEXT NOT NULL,
    rating REAL DEFAULT 4.7,
    review_count INTEGER DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS reviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    place_id TEXT NOT NULL,
    author TEXT NOT NULL,
    rating INTEGER NOT NULL CHECK(rating >= 1 AND rating <= 5),
    comment TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS road_events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    lat REAL NOT NULL,
    lon REAL NOT NULL,
    kind TEXT NOT NULL DEFAULT 'jam',
    note TEXT NOT NULL DEFAULT '',
    confirmations INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS search_history (
    place_id TEXT PRIMARY KEY,
    searched_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
`);

const SEED_PLACES = [
  ['p_mega', 'mall', 43.20165, 76.89232, 'Mega Alma-Ata СО', 'ТРЦ Mega Alma-Ata', 'Mega Alma-Ata Mall', 'Розыбакиев к-сі, 247А', 'ул. Розыбакиева 247А', '247A Rozybakiev St', '10:00-22:00 · Паркинг · СО', '10:00-22:00 · Паркинг · ТРЦ', '10:00-22:00 · Parking · Mall', 4.8],
  ['p_megapark', 'mall', 43.26415, 76.92920, 'Mega Park СО', 'ТРЦ Mega Park', 'Mega Park Mall', 'Мақатаев к-сі, 127/1', 'ул. Макатаева 127/1', '127/1 Makataev St', '10:00-22:00 · Паркинг · СО', '10:00-22:00 · Паркинг · ТРЦ', '10:00-22:00 · Parking · Mall', 4.7],
  ['p_esentai', 'mall', 43.21763, 76.92790, 'Esentai Mall СО', 'ТРЦ Esentai Mall', 'Esentai Mall', 'Әл-Фараби даңғ., 77/8', 'пр. Аль-Фараби 77/8', '77/8 Al-Farabi Ave', '10:00-22:00 · Паркинг · СО', '10:00-22:00 · Паркинг · ТРЦ', '10:00-22:00 · Parking · Mall', 4.8],
  ['p_dostyk_plaza', 'mall', 43.23345, 76.95645, 'Dostyk Plaza СО', 'ТРЦ Dostyk Plaza', 'Dostyk Plaza', 'Самал-2 ш/а, 111', 'мкр. Самал-2, 111', '111 Samal-2', '10:00-22:00 · Жолдасбеков кіреберісі', '10:00-22:00 · Заезд с Жолдасбекова', '10:00-22:00 · Parking', 4.9],
  ['p_forum', 'mall', 43.23565, 76.93550, 'Forum Almaty СО', 'ТРЦ Forum Almaty', 'Forum Almaty', 'Сейфуллин даңғ., 617', 'пр. Сейфуллина 617', '617 Seifullin Ave', '10:00-22:00 · Паркинг · СО', '10:00-22:00 · Паркинг · ТРЦ', '10:00-22:00 · Parking · Mall', 4.8],
  ['p_adk', 'mall', 43.23742, 76.89022, 'ADK СО', 'ТРК ADK', 'ADK Mall', 'Сәтбаев к-сі, 90', 'ул. Сатпаева 90', '90 Satpayev St', '10:00-22:00 · Сайран маңы', '10:00-22:00 · У ст. м. Сайран', '10:00-22:00 · Near Sairan', 4.5],
  ['p_moskva_mall', 'mall', 43.23050, 76.86720, 'Moskva Metropolitan СО', 'ТРЦ Moskva Metropolitan', 'Moskva Metropolitan', 'Абай / Алтынсарин даңғ.', 'пр. Абая / пр. Алтынсарина', 'Abay / Altynsarin', '10:00-22:00 · Мәскеу метросы', '10:00-22:00 · У метро Москва', '10:00-22:00 · By Moskva Metro', 4.6],
  ['p_aport', 'mall', 43.23146, 76.76245, 'Апорт Молл (Батыс)', 'Молл Апорт (Запад)', 'Aport Mall West', 'Ташкент тракті, 17 км', 'Ташкентский тракт, 17 км', 'Tashkent Tract 17km', '10:00-22:00 · Үлкен паркинг', '10:00-22:00 · Большая парковка', '10:00-22:00 · Free parking', 4.6],
  ['p_sputnik', 'mall', 43.22290, 76.83510, 'Sputnik Mall СО', 'ТРК Sputnik Mall', 'Sputnik Mall', 'Мамыр-1 ш/а, 8А', 'мкр. Мамыр-1, 8А', '8A Mamyr-1', '10:00-22:00 · Момышұлы маңы', '10:00-22:00 · Аксай / Момышұлы', '10:00-22:00 · Momyshuly', 4.5],
  ['p_globus', 'mall', 43.24140, 76.90980, 'Globus СО', 'ТРЦ Globus', 'Globus Mall', 'Абай даңғ., 109В', 'пр. Абая 109В', '109V Abay Ave', '10:00-22:00 · Алатау метросы', '10:00-22:00 · У ст. м. Алатау', '10:00-22:00 · By Alatau', 4.5],
  ['p_sdu', 'landmark', 43.20814, 76.66895, 'СДУ университеті (SDU)', 'Университет СДУ (SDU)', 'SDU University', 'Қаскелең, Абылай хан к-сі, 1/1', 'Каскелен, ул. Абылай хана 1/1', 'Kaskelen, 1/1 Abylai Khan St', 'Кампус · Қақпа паркингі', 'Кампус · Парковка у ворот', 'Campus · Gate parking', 4.9],
  ['p_kaznu', 'landmark', 43.22485, 76.92285, 'ҚазҰУ (Al-Farabi KazNU)', 'КазНУ им. аль-Фараби', 'Al-Farabi KazNU', 'Әл-Фараби даңғ., 71', 'пр. Аль-Фараби 71', '71 Al-Farabi Ave', 'Кампус · Тимирязев шығуы', 'Кампус · Выезд на Тимирязева', 'Campus · Timiryazev gate', 4.8],
  ['p_kbtu', 'landmark', 43.25545, 76.94305, 'ҚБТУ (KBTU)', 'КБТУ (KBTU)', 'KBTU University', 'Төле би к-сі, 59', 'ул. Толе би 59', '59 Tole Bi St', 'Ескі алаң · Орталық', 'Старая площадь · Центр', 'Old Square · Center', 4.8],
  ['p_satbayev', 'landmark', 43.23715, 76.93155, 'Satbayev University', 'Satbayev University', 'Satbayev University', 'Сәтбаев к-сі, 22', 'ул. Сатпаева 22', '22 Satpayev St', 'Кампус · Байтұрсынов к-сі', 'Кампус · ул. Байтурсынова', 'Campus · Baitursynov St', 4.7],
  ['p_sairan_bus', 'landmark', 43.24195, 76.87260, 'Сайран автобекеті', 'Автовокзал Сайран', 'Sairan Bus Terminal', 'Төле би к-сі, 294', 'ул. Толе би 294', '294 Tole Bi St', 'Қалааралық автобустар · 24/7', 'Междугородние автобусы · 24/7', 'Intercity buses · 24/7', 4.2],
  ['p_almaty2', 'landmark', 43.27425, 76.93955, 'Алматы-2 теміржол вокзалы', 'Вокзал Алматы-2', 'Almaty-2 Railway Station', 'Абылай хан даңғ., 1', 'пр. Абылай хана 1', '1 Abylai Khan Ave', 'Т/ж вокзалы · Райымбек метросы', 'Ж/д вокзал · Метро Райымбек батыр', 'Train station · Raiymbek Metro', 4.4],
  ['p_green_bazaar', 'landmark', 43.26345, 76.95410, 'Көк базар', 'Зелёный базар', 'Green Bazaar', 'Жібек Жолы к-сі, 53', 'ул. Жибек Жолы 53', '53 Zhibek Zholy St', '09:00-19:00 · Жібек Жолы метросы', '09:00-19:00 · У метро Жибек Жолы', '09:00-19:00 · By Metro', 4.6],
  ['p_park_pres', 'landmark', 43.19285, 76.88565, 'Тұңғыш Президент саябағы', 'Парк Первого Президента', 'First President Park', 'Әл-Фараби / Дулати', 'пр. Аль-Фараби / Дулати', 'Al-Farabi / Dulati', '06:00-23:00 · Әл-Фараби басы', '06:00-23:00 · Начало Аль-Фараби', '06:00-23:00 · Al-Farabi start', 4.9],
  ['p_koktobe', 'landmark', 43.23355, 76.97625, 'Көктөбе (аспалы жол)', 'Кок-Тобе (канатка)', 'Kok-Tobe Cable Car', 'Достық даңғ., 104Б', 'пр. Достык 104Б', '104B Dostyk Ave', '10:00-23:00 · Республика сарайы', '10:00-23:00 · Дворец Республики', '10:00-23:00 · Palace of Republic', 4.8],
  ['p_zebra', 'coffee', 43.22550, 76.85800, 'Zebra Coffee (Сарыарқа)', 'Zebra Coffee (Сарыарка)', 'Zebra Coffee (Saryarka)', 'Абай / Саин (Сарыарқа м.)', 'пр. Абая / Саина (м. Сарыарка)', 'Abay / Sain (Saryarka)', 'Ашық · JEDEL коды −20% · Метро', 'Открыто · −20% код JEDEL · У метро', 'Open · −20% code JEDEL · Metro', 4.8],
  ['p_qaimaq', 'coffee', 43.21940, 76.83880, 'Qaimaq Шайхана-Экспресс', 'Qaimaq Чайхана-Экспресс', 'Qaimaq Tea Express', 'Б. Момышұлы метро кіреберісі', 'ст. м. Момышұлы, вход', 'Momyshuly Metro entrance', '23:00 дейін · Аялдау қалтасы', 'Открыто до 23:00 · Карман для авто', 'Open until 23:00 · Pull-in', 4.7],
  ['p_nedelka', 'coffee', 43.22600, 76.89420, 'Nedelka кофеханасы (BRT)', 'Кофейня Nedelka (BRT)', 'Nedelka Coffee (BRT)', 'Тимирязев / Розыбакиев', 'ул. Тимирязева / Розыбакиева', 'Timiryazev / Rozybakiev', 'Ашық · BRT аялдамасынан 30 м', 'Открыто · 30 м от BRT', 'Open · 30 m from BRT stop', 4.9],
  ['p_sb_esentai', 'coffee', 43.21820, 76.92840, 'Starbucks (Esentai)', 'Starbucks (Esentai Mall)', 'Starbucks (Esentai Mall)', 'Әл-Фараби даңғ., 77/8', 'пр. Аль-Фараби 77/8', '77/8 Al-Farabi Ave', '08:00-23:00 · Wi-Fi', '08:00-23:00 · Wi-Fi', '08:00-23:00 · Wi-Fi', 4.7],
  ['p_sb_mega', 'coffee', 43.20210, 76.89260, 'Starbucks (Mega Alma-Ata)', 'Starbucks (Mega Alma-Ata)', 'Starbucks (Mega Alma-Ata)', 'Розыбакиев к-сі, 247А', 'ул. Розыбакиева 247А', '247A Rozybakiev St', '10:00-22:00 · Терраса', '10:00-22:00 · Терраса', '10:00-22:00 · Terrace', 4.6],
  ['p_sb_dostyk', 'coffee', 43.23370, 76.95620, 'Starbucks (Dostyk Plaza)', 'Starbucks (Dostyk Plaza)', 'Starbucks (Dostyk Plaza)', 'Самал-2 ш/а, 111', 'мкр. Самал-2, 111', '111 Samal-2', '09:00-22:00 · 1-қабат', '09:00-22:00 · 1 этаж', '09:00-22:00 · 1st floor', 4.7],
  ['p_travelers_abay', 'coffee', 43.24260, 76.94880, 'Traveler\'s Coffee (Абай)', 'Traveler\'s Coffee (Абая)', 'Traveler\'s Coffee (Abay)', 'Абай / Назарбаев', 'пр. Абая / Назарбаева', 'Abay / Nazarbayev', '08:00-23:00 · Абай метросы', '08:00-23:00 · У м. Абай', '08:00-23:00 · By Abay Metro', 4.6],
  ['p_coffeedelia', 'coffee', 43.24890, 76.94980, 'Coffeedelia', 'Coffeedelia', 'Coffeedelia', 'Қабанбай батыр к-сі, 79', 'ул. Кабанбай батыра 79', '79 Kabanbay Batyr St', '08:00-23:00 · Орталық', '08:00-23:00 · Центр', '08:00-23:00 · Center', 4.8],
  ['p_jumpingoat', 'coffee', 43.24580, 76.94420, 'JumpinGoat Coffee', 'JumpinGoat Coffee', 'JumpinGoat Coffee', 'Құрманғазы / Желтоқсан', 'ул. Курмангазы / Желтоксан', 'Kurmangazy / Zheltoksan', '08:00-22:00 · Спешиалти', '08:00-22:00 · Спешиалти', '08:00-22:00 · Specialty', 4.9],
  ['p_bigapple', 'coffee', 43.24190, 76.95420, 'Big Apple Coffee', 'Big Apple Coffee', 'Big Apple Coffee', 'Достық даңғ., 44', 'пр. Достык 44', '44 Dostyk Ave', '08:00-22:00 · Кофе + таңғы ас', '08:00-22:00 · Кофе + завтраки', '08:00-22:00 · Breakfast', 4.7],
  ['p_bowler', 'coffee', 43.25520, 76.94550, 'Bowler Coffee Roasters', 'Bowler Coffee Roasters', 'Bowler Coffee Roasters', 'Панфилов к-сі, 108 (Арбат)', 'ул. Панфилова 108 (Арбат)', '108 Panfilov St (Arbat)', '08:00-23:00 · Қуырылған дән', '08:00-23:00 · Обжарка', '08:00-23:00 · Roastery', 4.9],
  ['p_vanilla', 'coffee', 43.23760, 76.92920, 'Vanilla Coffee (Сәтбаев)', 'Vanilla Coffee (Сатпаева)', 'Vanilla Coffee (Satpayev)', 'Сәтбаев / Байтұрсынов', 'ул. Сатпаева / Байтурсынова', 'Satpayev / Baitursynov', '08:00-22:00 · Студенттерге', '08:00-22:00 · У Satbayev Univ.', '08:00-22:00 · Near Satbayev', 4.7],
  ['p_sixcoffee', 'coffee', 43.24350, 76.94120, 'Six Coffee+Wine', 'Six Coffee+Wine', 'Six Coffee+Wine', 'Абай даңғ., 17', 'пр. Абая 17', '17 Abay Ave', '08:30-23:00 · Кофе + тағам', '08:30-23:00 · Кофе + кухня', '08:30-23:00 · Cafe', 4.8],
  ['p_marrone', 'coffee', 43.23920, 76.90520, 'Marrone Rosso (Алатау)', 'Marrone Rosso (Алатау)', 'Marrone Rosso (Alatau)', 'Абай / Гагарин', 'пр. Абая / Гагарина', 'Abay / Gagarin', '08:00-23:00 · Алатау м.', '08:00-23:00 · У м. Алатау', '08:00-23:00 · By Alatau', 4.6],
  ['p_angelinus', 'coffee', 43.23580, 76.93510, 'Angel-in-us Coffee (Forum)', 'Angel-in-us Coffee (Forum)', 'Angel-in-us Coffee (Forum)', 'Сейфуллин даңғ., 617', 'пр. Сейфуллина 617', '617 Seifullin Ave', '10:00-22:00 · Forum СО', '10:00-22:00 · ТРЦ Forum', '10:00-22:00 · Forum Mall', 4.6],
  ['p_cafeteria', 'coffee', 43.25120, 76.94650, 'Cafeteria (Алмалы)', 'Cafeteria (Алмалы)', 'Cafeteria (Almaly)', 'Қарасай батыр / Панфилов', 'ул. Карасай батыра / Панфилова', 'Karasai Batyr / Panfilov', '08:00-23:00 · Алмалы м.', '08:00-23:00 · У м. Алмалы', '08:00-23:00 · By Almaly', 4.8],
  ['p_ph1', 'pharmacy', 43.23290, 76.79100, 'Europharma дәріханасы', 'Аптека Europharma (Алтын Орда)', 'Europharma (Altyn Orda)', 'Ташкент тракті, 16', 'Ташкентский тракт, 16', '16 Tashkent Tract', 'Тәулік бойы 24/7', 'Круглосуточно 24/7', 'Open 24/7', 4.6],
  ['p_ph2', 'pharmacy', 43.22620, 76.85550, 'Садыхан дәріханасы', 'Аптека Садыхан (Абая / Саина)', 'Sadykhan Pharmacy', 'Абай даңғ., 155', 'пр. Абая, 155', '155 Abay Ave', '23:00 дейін ашық', 'Открыто до 23:00', 'Open until 23:00', 4.7],
  ['p_s1', 'sergek', 43.23236, 76.78931, 'Сергек · Алтын Орда', 'Сергек · Алтын Орда', 'Sergek · Altyn Orda', 'Ташкент тракті · А-жолақ', 'Ташкентский тракт · полоса ОТ', 'Tashkent Tract · Bus lane', 'Жылдамдық және А-жолақ', 'Скорость и полоса ОТ', 'Speed & bus lane', 4.0],
  ['p_s2', 'sergek', 43.20120, 76.89550, 'Сергек · Әл-Фараби / Mega', 'Сергек · Аль-Фараби / Mega', 'Sergek · Al-Farabi / Mega', 'Әл-Фараби даңғ. · 80/60', 'пр. Аль-Фараби · 80/60 км/ч', 'Al-Farabi Ave · 80/60', 'Орташа жылдамдық', 'Средняя скорость', 'Average speed', 4.0],
  ['p_s3', 'sergek', 43.22350, 76.85800, 'Сергек · Абай / Саин', 'Сергек · Абая / Саина', 'Sergek · Abay / Sain', 'Абай — Саин жолайрығы', 'Развязка Абая — Саина', 'Abay — Sain Interchange', 'Қиылыс және А-жолақ', 'Перекрёсток и выделенка', 'Junction & bus lane', 4.0],
  ['p_s4', 'sergek', 43.21659, 76.92837, 'Сергек · Esentai', 'Сергек · Esentai', 'Sergek · Esentai', 'Әл-Фараби / Сейфуллин', 'пр. Аль-Фараби / Сейфуллина', 'Al-Farabi / Seifullin', 'Жылдамдық бақылауы', 'Контроль скорости 60/80', 'Speed enforcement', 4.0],
  ['p_s5', 'sergek', 43.24120, 76.93550, 'Сергек · Абай / Сейфуллин', 'Сергек · Абая / Сейфуллина', 'Sergek · Abay / Seifullin', 'Абай — Сейфуллин қиылысы', 'Перекрёсток Абая — Сейфуллина', 'Abay / Seifullin', 'Бағдаршам және стоп-сызық', 'Светофор и стоп-линия', 'Red light & stop line', 4.0],
  ['p_s6', 'sergek', 43.24220, 76.94940, 'Сергек · Абай / Назарбаев', 'Сергек · Абая / Назарбаева', 'Sergek · Abay / Nazarbayev', 'Абай — Назарбаев қиылысы', 'Перекрёсток Абая — Назарбаева', 'Abay / Nazarbayev', 'Бағдаршам, А-жолақ', 'Светофор, полоса ОТ', 'Signal & bus lane', 4.0],
  ['p_s7', 'sergek', 43.24080, 76.92950, 'Сергек · Абай / Байтұрсынов', 'Сергек · Абая / Байтурсынова', 'Sergek · Abay / Baitursynov', 'Абай — Байтұрсынов', 'Перекрёсток Абая — Байтурсынова', 'Abay / Baitursynov', 'Стоп-сызық және А-жолақ', 'Стоп-линия и выделенка', 'Stop line & bus lane', 4.0],
  ['p_s8', 'sergek', 43.23770, 76.89080, 'Сергек · Абай / Розыбакиев', 'Сергек · Абая / Розыбакиева', 'Sergek · Abay / Rozybakiev', 'Абай — Розыбакиев', 'Перекрёсток Абая — Розыбакиева', 'Abay / Rozybakiev', 'Жылдамдық және стоп-сызық', 'Скорость и стоп-линия', 'Speed & stop line', 4.0],
  ['p_s9', 'sergek', 43.22585, 76.95740, 'Сергек · Әл-Фараби / Достық', 'Сергек · Аль-Фараби / Достык', 'Sergek · Al-Farabi / Dostyk', 'Көпір асты · Әл-Фараби', 'Под мостом Аль-Фараби — Достык', 'Al-Farabi / Dostyk bridge', 'Жылдамдық 60/80 км/сағ', 'Контроль скорости', 'Speed control', 4.0],
  ['p_s10', 'sergek', 43.23610, 76.83962, 'Сергек · Төле би / Момышұлы', 'Сергек · Толе би / Момышұлы', 'Sergek · Tole Bi / Momyshuly', 'Төле би — Момышұлы', 'Перекрёсток Толе би — Момышұлы', 'Tole Bi / Momyshuly', 'Бағдаршам және жолақ', 'Светофор и рядность', 'Signal & lanes', 4.0],
  ['p_s11', 'sergek', 43.24985, 76.85485, 'Сергек · Райымбек / Саин', 'Сергек · Райымбека / Саина', 'Sergek · Raiymbek / Sain', 'Саин — Райымбек жолайрығы', 'Развязка Саина — Райымбека', 'Sain / Raiymbek', 'А-жолақ және жылдамдық', 'Полоса ОТ и скорость', 'Bus lane & speed', 4.0],
  ['p_s12', 'sergek', 43.24640, 76.89090, 'Сергек · Төле би / Розыбакиев', 'Сергек · Толе би / Розыбакиева', 'Sergek · Tole Bi / Rozybakiev', 'Төле би — Розыбакиев', 'Перекрёсток Толе би — Розыбакиева', 'Tole Bi / Rozybakiev', 'Бағдаршам және стоп-сызық', 'Светофор и стоп-линия', 'Red light & stop line', 4.0],
  ['p_m_momysh', 'metro', 43.21640, 76.83790, 'Б. Момышұлы м.', 'ст. м. Бауыржан Момышұлы', 'B. Momyshuly Metro', 'Абай / Момышұлы', 'пр. Абая / ул. Момышұлы', 'Abay / Momyshuly', '1-желі · 4–6 мин интервал · 120 ₸', 'Линия 1 · 4–6 мин · 120 ₸', 'Line 1 · 4–6 min · 120 KZT', 4.8],
  ['p_m_saryarka', 'metro', 43.22350, 76.85800, 'Сарыарқа м.', 'ст. м. Сарыарка', 'Saryarka Metro', 'Абай / Алтынсарин', 'пр. Абая / Алтынсарина', 'Abay / Altynsarin', '06:20–00:00 ашық', 'Открыто 06:20–00:00', 'Open 06:20–00:00', 4.8],
  ['p_m_moskva', 'metro', 43.22850, 76.86850, 'Мәскеу м.', 'ст. м. Москва', 'Moskva Metro', 'Абай / Өтеген батыр', 'пр. Абая / Утеген батыра', 'Abay / Utegen Batyr', '06:20–00:00 ашық', 'Открыто 06:20–00:00', 'Open 06:20–00:00', 4.7],
  ['p_m_sairan', 'metro', 43.23550, 76.87680, 'Сайран м.', 'ст. м. Сайран', 'Sairan Metro', 'Абай / Брусиловский', 'пр. Абая / Брусиловского', 'Abay / Brusilovsky', 'Сайран автобус түйіні', 'Пересадка на автобусы Сайрана', 'Bus hub connection', 4.7],
  ['p_m_abay', 'metro', 43.24220, 76.94940, 'Абай м. (Достық)', 'ст. м. Абай (Достык)', 'Abay Metro (Dostyk)', 'Абай / Назарбаев', 'пр. Абая / Назарбаева', 'Abay / Nazarbayev', 'Орталық ауысу түйіні', 'Центральный пересадочный узел', 'Central hub', 4.9]
];

function seedIfEmpty() {
  const insertPlace = db.prepare(`
    INSERT OR IGNORE INTO places (id, cat, lat, lon, title_kk, title_ru, title_en, sub_kk, sub_ru, sub_en, meta_kk, meta_ru, meta_en, rating, review_count)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
  `);
  const revCheck = db.prepare('SELECT COUNT(*) AS cnt FROM reviews WHERE place_id = ?');
  const insertRev = db.prepare(`
    INSERT INTO reviews (place_id, author, rating, comment) VALUES (?, ?, ?, ?)
  `);
  for (const r of SEED_PLACES) {
    const info = insertPlace.run(...r);
    if (info.changes > 0 && revCheck.get(r[0]).cnt === 0) {
      insertRev.run(r[0], 'Айдос К.', Math.round(r[13]), 'Ыңғайлы орын, кешкі уақытта адам көп.');
    }
  }
}

seedIfEmpty();

function rowToPoi(r) {
  return {
    id: r.id,
    cat: r.cat,
    coord: [r.lat, r.lon],
    title: { kk: r.title_kk, ru: r.title_ru, en: r.title_en },
    sub: { kk: r.sub_kk, ru: r.sub_ru, en: r.sub_en },
    meta: { kk: r.meta_kk, ru: r.meta_ru, en: r.meta_en },
    rating: Number(r.rating || 4.7).toFixed(1),
    reviewCount: r.review_count || 0
  };
}

function getPlaces({ cat, q } = {}) {
  let rows;
  if (cat) {
    rows = db.prepare('SELECT * FROM places WHERE cat = ?').all(cat);
  } else if (q) {
    const escaped = q.toLowerCase().replace(/[\\%_]/g, '\\$&');
    const like = `%${escaped}%`;
    rows = db.prepare(`
      SELECT * FROM places
      WHERE lower(title_kk) LIKE ? ESCAPE '\\'
         OR lower(title_ru) LIKE ? ESCAPE '\\'
         OR lower(title_en) LIKE ? ESCAPE '\\'
         OR lower(sub_kk) LIKE ? ESCAPE '\\'
         OR lower(sub_ru) LIKE ? ESCAPE '\\'
         OR lower(sub_en) LIKE ? ESCAPE '\\'
      LIMIT 12
    `).all(like, like, like, like, like, like);
  } else {
    rows = db.prepare('SELECT * FROM places').all();
  }
  return rows.map(rowToPoi);
}

function getPlaceById(id) {
  const row = db.prepare('SELECT * FROM places WHERE id = ?').get(id);
  return row ? rowToPoi(row) : null;
}

function getReviews(placeId) {
  return db.prepare('SELECT id, place_id, author, rating, comment, created_at FROM reviews WHERE place_id = ? ORDER BY id DESC LIMIT 20').all(placeId);
}

function addReview(placeId, { author, rating, comment }) {
  if (!getPlaceById(placeId)) return { notFound: true };
  const parsed = Number.parseInt(rating, 10);
  const cleanRating = Number.isNaN(parsed) ? 5 : Math.min(5, Math.max(1, parsed));
  const cleanAuthor = String(author || 'Қонақ').trim().slice(0, 40) || 'Қонақ';
  const cleanComment = String(comment || '').trim().slice(0, 280);
  if (!cleanComment) return null;

  db.prepare('INSERT INTO reviews (place_id, author, rating, comment) VALUES (?, ?, ?, ?)').run(
    placeId,
    cleanAuthor,
    cleanRating,
    cleanComment
  );

  const stats = db.prepare('SELECT AVG(rating) AS avg_r, COUNT(*) AS cnt FROM reviews WHERE place_id = ?').get(placeId);
  db.prepare('UPDATE places SET rating = ?, review_count = ? WHERE id = ?').run(
    Number(stats.avg_r || cleanRating).toFixed(2),
    stats.cnt || 1,
    placeId
  );

  return {
    review: db.prepare('SELECT * FROM reviews WHERE place_id = ? ORDER BY id DESC LIMIT 1').get(placeId),
    rating: Number(stats.avg_r || cleanRating).toFixed(1),
    reviewCount: stats.cnt || 1
  };
}

function getEvents() {
  return db.prepare('SELECT * FROM road_events ORDER BY id DESC LIMIT 30').all();
}

function addEvent({ lat, lon, kind = 'jam', note = '' }) {
  const res = db.prepare('INSERT INTO road_events (lat, lon, kind, note, confirmations) VALUES (?, ?, ?, ?, 1)').run(
    Number(lat),
    Number(lon),
    String(kind || 'jam').slice(0, 20),
    String(note || '').slice(0, 140)
  );
  return db.prepare('SELECT * FROM road_events WHERE id = ?').get(res.lastInsertRowid);
}

function confirmEvent(id) {
  const info = db.prepare('UPDATE road_events SET confirmations = confirmations + 1 WHERE id = ?').run(Number(id));
  if (info.changes === 0) return null;
  return db.prepare('SELECT * FROM road_events WHERE id = ?').get(Number(id));
}

function deleteEvent(id) {
  const info = db.prepare('DELETE FROM road_events WHERE id = ?').run(Number(id));
  if (info.changes === 0) return null;
  return { deleted: true, id: Number(id) };
}

function logSearch(placeId) {
  if (!getPlaceById(placeId)) return false;
  db.prepare(`
    INSERT INTO search_history (place_id, searched_at) VALUES (?, datetime('now'))
    ON CONFLICT(place_id) DO UPDATE SET searched_at = datetime('now')
  `).run(placeId);
  return true;
}

function getRecentSearches() {
  const rows = db.prepare(`
    SELECT p.* FROM search_history h
    JOIN places p ON p.id = h.place_id
    ORDER BY h.searched_at DESC
    LIMIT 5
  `).all();
  return rows.map(rowToPoi);
}

module.exports = {
  getPlaces,
  getPlaceById,
  getReviews,
  addReview,
  getEvents,
  addEvent,
  confirmEvent,
  deleteEvent,
  logSearch,
  getRecentSearches
};

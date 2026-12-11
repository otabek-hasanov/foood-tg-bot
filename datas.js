const kategoriyalar = [
    { id: 1, name: "🚗 Mashinalar" },
    { id: 2, name: "🧸 Yumshoq o‘yinchoqlar" },
    { id: 3, name: "🧱 Konstruktorlar" },
    { id: 4, name: "👸 Qo‘g‘irchoqlar" },
    { id: 5, name: "🧩 Boshqotirma va stol o‘yinlari" },
    { id: 6, name: "🎨 Ijodkorlik to‘plamlari" },
    { id: 7, name: "⚽ Sport va ochiq havo" },
    { id: 8, name: "👶 Chaqaloqlar uchun" },
    { id: 9, name: "🤖 Robotlar va elektron o‘yinchoqlar" },
    { id: 10, name: "🔫 Qurollar va harbiy to‘plamlar" }
]

const mahsulotlar = [
    { id: 101, kategoriya_id: 1, name: "Pultli jip", price: 185000, stock: 5 },
    { id: 102, kategoriya_id: 1, name: "Poyga mashinasi", price: 65000, stock: 8 },
    { id: 103, kategoriya_id: 1, name: "Pultli drift mashina", price: 220000, stock: 4 },
    { id: 104, kategoriya_id: 1, name: "Metall mini mashinalar to‘plami (6 ta)", price: 95000, stock: 12 },
    { id: 105, kategoriya_id: 1, name: "O‘t o‘chiruvchi mashina", price: 120000, stock: 6 },
    { id: 106, kategoriya_id: 1, name: "Politsiya mashinasi (ovozli)", price: 110000, stock: 7 },
    { id: 107, kategoriya_id: 1, name: "Ekskavator", price: 140000, stock: 5 },
    { id: 108, kategoriya_id: 1, name: "Avtovoz (4 ta mashina bilan)", price: 175000, stock: 3 },
    { id: 109, kategoriya_id: 1, name: "Pultli vertolyot", price: 260000, stock: 2 },
    { id: 110, kategoriya_id: 1, name: "Avtotrek (yo‘l to‘plami)", price: 210000, stock: 4 },

    { id: 201, kategoriya_id: 2, name: "Ayiqcha (40 sm)", price: 75000, stock: 10 },
    { id: 202, kategoriya_id: 2, name: "Katta ayiq (120 sm)", price: 290000, stock: 3 },
    { id: 203, kategoriya_id: 2, name: "Quyoncha", price: 55000, stock: 14 },
    { id: 204, kategoriya_id: 2, name: "Mushukcha", price: 60000, stock: 9 },
    { id: 205, kategoriya_id: 2, name: "Kuchukcha", price: 62000, stock: 11 },
    { id: 206, kategoriya_id: 2, name: "Yumshoq dinozavr", price: 85000, stock: 6 },
    { id: 207, kategoriya_id: 2, name: "Yakkashox (unicorn)", price: 90000, stock: 8 },
    { id: 208, kategoriya_id: 2, name: "Panda", price: 80000, stock: 7 },
    { id: 209, kategoriya_id: 2, name: "Yostiq-o‘yinchoq", price: 70000, stock: 5 },

    { id: 301, kategoriya_id: 3, name: "Konstruktor “Shahar” (500 detal)", price: 230000, stock: 4 },
    { id: 302, kategoriya_id: 3, name: "Konstruktor “Ferma” (250 detal)", price: 150000, stock: 6 },
    { id: 303, kategoriya_id: 3, name: "Katta kubiklar (bolalar uchun)", price: 95000, stock: 10 },
    { id: 304, kategoriya_id: 3, name: "Magnitli konstruktor (64 detal)", price: 260000, stock: 5 },
    { id: 305, kategoriya_id: 3, name: "Yog‘och kubiklar to‘plami", price: 80000, stock: 9 },
    { id: 306, kategoriya_id: 3, name: "Konstruktor “Kosmik kema”", price: 310000, stock: 3 },
    { id: 307, kategoriya_id: 3, name: "Metall konstruktor (vintli)", price: 120000, stock: 7 },
    { id: 308, kategoriya_id: 3, name: "Konstruktor “Qal’a”", price: 280000, stock: 2 },

    { id: 401, kategoriya_id: 4, name: "Qo‘g‘irchoq malika", price: 98000, stock: 8 },
    { id: 402, kategoriya_id: 4, name: "Chaqaloq qo‘g‘irchoq (gapiradi)", price: 165000, stock: 5 },
    { id: 403, kategoriya_id: 4, name: "Qo‘g‘irchoq uyi", price: 340000, stock: 2 },
    { id: 404, kategoriya_id: 4, name: "Qo‘g‘irchoq kiyimlari to‘plami", price: 45000, stock: 15 },
    { id: 405, kategoriya_id: 4, name: "Qo‘g‘irchoq aravachasi", price: 135000, stock: 4 },
    { id: 406, kategoriya_id: 4, name: "Qo‘g‘irchoq va ot", price: 150000, stock: 3 },
    { id: 407, kategoriya_id: 4, name: "Mini qo‘g‘irchoqlar (5 ta)", price: 70000, stock: 10 },

    { id: 501, kategoriya_id: 5, name: "Pazl (500 bo‘lak)", price: 60000, stock: 12 },
    { id: 502, kategoriya_id: 5, name: "Pazl (1000 bo‘lak)", price: 95000, stock: 6 },
    { id: 503, kategoriya_id: 5, name: "Bolalar pazli (24 bo‘lak)", price: 30000, stock: 20 },
    { id: 504, kategoriya_id: 5, name: "Shaxmat (yog‘och)", price: 110000, stock: 7 },
    { id: 505, kategoriya_id: 5, name: "Shashka", price: 45000, stock: 9 },
    { id: 506, kategoriya_id: 5, name: "Monopoliya", price: 150000, stock: 5 },
    { id: 507, kategoriya_id: 5, name: "Domino", price: 35000, stock: 11 },
    { id: 508, kategoriya_id: 5, name: "Rubik kubigi 3x3", price: 40000, stock: 18 },
    { id: 509, kategoriya_id: 5, name: "Jenga (minora)", price: 70000, stock: 8 },


    { id: 601, kategoriya_id: 6, name: "Plastilin (12 rang)", price: 25000, stock: 30 },
    { id: 602, kategoriya_id: 6, name: "Kinetik qum to‘plami", price: 75000, stock: 10 },
    { id: 603, kategoriya_id: 6, name: "Rasm chizish to‘plami (chamadon)", price: 130000, stock: 6 },
    { id: 604, kategoriya_id: 6, name: "Rangli qalamlar (24 ta)", price: 35000, stock: 25 },
    { id: 605, kategoriya_id: 6, name: "Slaym yasash to‘plami", price: 65000, stock: 12 },
    { id: 606, kategoriya_id: 6, name: "Munchoq to‘qish to‘plami", price: 55000, stock: 9 },
    { id: 607, kategoriya_id: 6, name: "Magnitli doska (chizish uchun)", price: 85000, stock: 7 },
    { id: 608, kategoriya_id: 6, name: "Akvarel bo‘yoqlar", price: 30000, stock: 20 },


    { id: 701, kategoriya_id: 7, name: "Futbol to‘pi", price: 90000, stock: 10 },
    { id: 702, kategoriya_id: 7, name: "Basketbol to‘pi", price: 95000, stock: 6 },
    { id: 703, kategoriya_id: 7, name: "Samokat (3 g‘ildirakli)", price: 280000, stock: 4 },
    { id: 704, kategoriya_id: 7, name: "Skeytbord", price: 220000, stock: 3 },
    { id: 705, kategoriya_id: 7, name: "Badminton to‘plami", price: 70000, stock: 8 },
    { id: 706, kategoriya_id: 7, name: "Arg‘amchi", price: 20000, stock: 25 },
    { id: 707, kategoriya_id: 7, name: "Sovun pufakchalari (qurol)", price: 45000, stock: 15 },
    { id: 708, kategoriya_id: 7, name: "Batut (kichik)", price: 650000, stock: 1 },
    { id: 709, kategoriya_id: 7, name: "Qum o‘yinchoqlari to‘plami", price: 40000, stock: 12 },


    { id: 801, kategoriya_id: 8, name: "Shaqildoq to‘plami", price: 45000, stock: 15 },
    { id: 802, kategoriya_id: 8, name: "Rivojlantiruvchi gilamcha", price: 250000, stock: 4 },
    { id: 803, kategoriya_id: 8, name: "Musiqiy karusel (karavotga)", price: 190000, stock: 5 },
    { id: 804, kategoriya_id: 8, name: "Tish qichitgich", price: 25000, stock: 20 },
    { id: 805, kategoriya_id: 8, name: "Piramida (halqali)", price: 35000, stock: 14 },
    { id: 806, kategoriya_id: 8, name: "Cho‘milish o‘yinchoqlari (o‘rdakchalar)", price: 30000, stock: 18 },
    { id: 807, kategoriya_id: 8, name: "Yumshoq kitobcha", price: 40000, stock: 10 },
    { id: 808, kategoriya_id: 8, name: "Yurgizgich (tolkatel)", price: 160000, stock: 3 },


    { id: 901, kategoriya_id: 9, name: "Pultli robot", price: 240000, stock: 4 },
    { id: 902, kategoriya_id: 9, name: "Transformer robot-mashina", price: 130000, stock: 7 },
    { id: 903, kategoriya_id: 9, name: "Robot-it (ovozli)", price: 195000, stock: 5 },
    { id: 904, kategoriya_id: 9, name: "Bolalar planshet (o‘quv)", price: 160000, stock: 6 },
    { id: 905, kategoriya_id: 9, name: "Mini dron", price: 320000, stock: 3 },
    { id: 906, kategoriya_id: 9, name: "Karaoke mikrofon", price: 85000, stock: 9 },
    { id: 907, kategoriya_id: 9, name: "Bolalar sintezatori", price: 210000, stock: 4 },
    { id: 908, kategoriya_id: 9, name: "Dasturlanadigan robot to‘plami", price: 450000, stock: 2 },

    { id: 1001, kategoriya_id: 10, name: "Suv to‘pponchasi", price: 35000, stock: 20 },
    { id: 1002, kategoriya_id: 10, name: "Katta suv avtomati", price: 90000, stock: 8 },
    { id: 1003, kategoriya_id: 10, name: "Yumshoq o‘qli blaster", price: 120000, stock: 6 },
    { id: 1004, kategoriya_id: 10, name: "Harbiy askarlar to‘plami", price: 55000, stock: 10 },
    { id: 1005, kategoriya_id: 10, name: "Tank (pultli)", price: 230000, stock: 3 },
    { id: 1006, kategoriya_id: 10, name: "Ritsar qilichi va qalqoni", price: 75000, stock: 7 },
    { id: 1007, kategoriya_id: 10, name: "Kamon va o‘qlar (so‘rg‘ichli)", price: 65000, stock: 9 }
]

module.exports = { kategoriyalar, mahsulotlar }
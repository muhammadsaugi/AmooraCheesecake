export const BRAND = {
  name: "Amoora Chocolava Cheesecake",
  shortName: "Amoora",
  owner: "Raisa Alatas & Sauqi Segaf",
  taglineEn: "Can't choose between chocolate and cheese? Don't.",
  taglineId: "Bingung pilih cokelat atau keju? Nggak usah, dua-duanya ada.",
  philosophyTitle: "Two Layers, One Happiness.",
  philosophyDesc:
    "Kami percaya bahwa kebahagiaan bisa datang dari hal sederhana, seperti dua rasa favorit yang menyatu dalam satu gigitan.",
  address: "Jalan Bandung No. 40, Pekalongan Timur, Kota Pekalongan, Jawa Tengah",
  googleMapsUrl: "https://maps.app.goo.gl/ybpqjqsaJ3V6NZPK6",
  email: "amoorachocolava@gmail.com",
  whatsappDisplay: "0881082361079",
  whatsappNumber: "62881082361079",
  adminHours: "Senin–Jumat, pukul 09.00–20.00 WIB",
  instagramHandle: "@amoora.cheesecake",
  instagramUrl: "https://www.instagram.com/amoora.cheesecake?gwpx=N3dldm9rbjdsbmpp&utm_source=qr",
  tiktokHandle: "@amoora.chocolava",
  tiktokUrl: "https://www.tiktok.com/@amoora.chocolava?_r=1&_t=ZS-9C6YtKMrYQr",
};

export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "product", label: "Product" },
  { id: "service", label: "Service" },
  { id: "about", label: "About" },
  { id: "video", label: "Video" },
  { id: "news", label: "News" },
  { id: "contact", label: "Contact" },
];

export const REASONS = [
  {
    id: 1,
    title: "Dua Lapis dalam Satu Gigitan",
    desc: "Cheesecake panggang yang lembut bertemu ganache cokelat tebal dan taburan kakao, cocok untuk pecinta cokelat maupun keju.",
    icon: "/images/icon-layers.jpg",
  },
  {
    id: 2,
    title: "Dipanggang Segar, Tanpa Pengawet",
    desc: "Kue dibuat setelah pesanan masuk menggunakan real cream cheese dan dark chocolate premium, sehingga rasa dan teksturnya terbaik saat tiba.",
    icon: "/images/icon-fresh-oven.jpg",
  },
  {
    id: 3,
    title: "Dua Pilihan Ukuran",
    desc: "Pilih Box untuk satu porsi yang praktis dibawa, atau Whole Cake untuk acara dan kumpul keluarga.",
    icon: "/images/icon-two-sizes.jpg",
  },
  {
    id: 4,
    title: "Siap Jadi Hadiah",
    desc: "Hampers berisi kue pilihan (Box atau Whole Cake), gift box, kartu ucapan, dan stiker segel spesial, cocok untuk ulang tahun dan ucapan terima kasih.",
    icon: "/images/icon-gift.jpg",
  },
  {
    id: 5,
    title: "Pelayanan yang Mudah",
    desc: "Pesan lewat Pre-Order di WhatsApp, dapatkan konfirmasi dan info status pesanan dari admin yang ramah.",
    icon: "/images/icon-whatsapp.jpg",
  },
];

export const PRODUCTS = [
  {
    id: "amoora-box",
    name: "Amoora Box (Single Serving)",
    badge: "Best Seller",
    price: 35000,
    priceFormatted: "Rp35.000",
    unit: "per box",
    size: "Satu porsi (sekitar ±8×6 cm)",
    image: "/images/product-box.jpg",
    shortDesc:
      "Cheesecake panggang satu porsi dengan lapisan ganache cokelat tebal dan taburan kakao. Praktis, cantik, dan memuaskan.",
    fullDesc:
      "Dipanggang segar setelah pesanan masuk dan dikemas dalam box lengkap dengan garpu kayu serta stiker segel Amoora. Cocok dinikmati sendiri di kampus, kantor, atau rumah. Simpan di kulkas.",
    highlights: ["Termasuk garpu kayu", "Stiker segel Amoora", "Fresh baked on order"],
  },
  {
    id: "amoora-whole-cake",
    name: "Amoora Whole Cake",
    badge: "Untuk Berbagi",
    price: 185000,
    priceFormatted: "Rp185.000",
    unit: "per kue",
    size: "Loyang 18 cm (sekitar 8–10 potong)",
    image: "/images/product-whole.jpg",
    shortDesc:
      "Satu kue utuh dalam loyangnya dengan cheesecake lembut dan ganache cokelat tebal. Pilihan tepat untuk dinikmati bersama.",
    fullDesc:
      "Cocok untuk meeting, arisan, ulang tahun, dan kumpul keluarga. Dipanggang segar setelah pesanan masuk dan dikemas rapi dengan stiker segel Amoora. Simpan di kulkas.",
    highlights: ["8–10 potong", "Loyang 18 cm", "Cocok untuk acara"],
  },
  {
    id: "hampers-amoora",
    name: "Hampers Amoora",
    badge: "Edisi Hadiah",
    price: 225000,
    priceFormatted: "Rp225.000",
    unit: "per paket",
    size: "Isi Box atau Whole Cake sesuai pilihan",
    image: "/images/product-hampers.jpg",
    shortDesc:
      "Cheesecake dalam gift box dilengkapi kartu ucapan dan stiker segel spesial edisi tiap periode PO, siap diberikan sebagai hadiah.",
    fullDesc:
      "Cocok untuk ulang tahun, ucapan terima kasih, dan acara khusus. Pesan ucapan pada kartu dapat kamu tentukan sendiri saat memesan.",
    highlights: ["Gift box & pita", "Custom kartu ucapan", "Stiker segel spesial PO"],
  },
];

export const SERVICES = [
  {
    id: 1,
    title: "Pre-Order Box (Single Serving)",
    desc: "Cheesecake satu porsi lengkap dengan garpu kayu, praktis dinikmati di mana saja, cocok untuk mahasiswa dan pekerja muda.",
    icon: "/images/service-box.jpg",
  },
  {
    id: 2,
    title: "Pre-Order Whole Cake",
    desc: "Kue utuh dalam loyang untuk berbagi, cocok untuk meeting, arisan, ulang tahun, dan kumpul keluarga.",
    icon: "/images/service-whole.jpg",
  },
  {
    id: 3,
    title: "Hampers & Gift",
    desc: "Kue pilihan (Box atau Whole Cake) dalam gift box dengan kartu ucapan dan stiker segel spesial. Tersedia add-on extra topping dan kartu ucapan.",
    icon: "/images/service-hampers.jpg",
  },
  {
    id: 4,
    title: "Pengiriman Dingin & Pickup",
    desc: "Dikirim lewat kurir atau ojek online dengan cooler bag di area sekitar lokasi, atau ambil langsung di titik pickup dan booth bazaar.",
    icon: "/images/service-cooler.jpg",
  },
];

export const PREORDER_STEPS = [
  {
    step: "01",
    title: "Pilih Produk",
    desc: "Pilih Amoora Box, Whole Cake, atau Hampers sesuai kebutuhanmu.",
  },
  {
    step: "02",
    title: "Kirim Pesanan",
    desc: "Hubungi Admin WhatsApp 0881082361079 pada hari Senin–Jumat pukul 09.00–20.00 WIB.",
  },
  {
    step: "03",
    title: "Pembayaran",
    desc: "Konfirmasi jadwal slot PO dan selesaikan pembayaran (DP/Lunas).",
  },
  {
    step: "04",
    title: "Pengiriman",
    desc: "Kue dipanggang segar di hari H, lalu dikirim via kurir instan dengan cooler bag atau diambil di titik pickup.",
  },
];

export const ABOUT_MISSIONS = [
  "Menghadirkan cheesecake dengan bahan berkualitas dan rasa yang konsisten.",
  "Memanggang segar setiap pesanan tanpa bahan pengawet.",
  "Memberikan pelayanan yang ramah dan informasi produk yang transparan.",
  "Terus mengembangkan varian dan pengalaman pelanggan, termasuk lewat polling dan komunitas.",
];

export const VIDEOS = [
  {
    id: "video-1",
    label: "Video 1 • YouTube",
    title: "Proses Pembuatan Cheesecake",
    desc: "Lihat bagaimana dua lapis Amoora — cheesecake panggang lembut dan ganache dark chocolate — dibuat segar setelah pesanan masuk.",
    url: "https://youtu.be/JdPLKq31_qA",
    embedId: "JdPLKq31_qA",
    platform: "YouTube",
    thumbnail: "/images/hero-cheesecake.jpg",
  },
  {
    id: "video-2",
    label: "Video 2 • YouTube",
    title: "Review Cheesecake Amoora",
    desc: "Intip reaksi dan ulasan jujur pelanggan yang sudah mencicipi perpaduan cokelat dan keju dalam satu gigitan.",
    url: "https://youtu.be/8Fi9iXJakMc?si=XHTSO8GBhdHfM_5t",
    embedId: "8Fi9iXJakMc",
    platform: "YouTube",
    thumbnail: "/images/product-box.jpg",
  },
];

export const NEWS_ARTICLES = [
  {
    id: "tips-menyimpan",
    tag: "Artikel 1 • Tips & Care",
    title: "Tips Menyimpan dan Menikmati Cheesecake agar Selalu Segar",
    readTime: "3 menit baca",
    image: "/images/product-whole.jpg",
    excerpt:
      "Karena dibuat dari bahan segar tanpa pengawet seperti cream cheese, telur, dan dark chocolate, cara menyimpan sangat menentukan cita rasa terbaiknya.",
    sections: [
      {
        heading: "Pendahuluan",
        paragraphs: [
          "Cheesecake adalah dessert yang lembut dan kaya rasa. Karena dibuat dari bahan segar seperti cream cheese, telur, dan cokelat, cara menyimpan dan menyajikannya ikut menentukan seberapa enak kue saat dimakan. Lantas, bagaimana cara menyimpan dan menikmati cheesecake agar tetap segar dan lezat?",
        ],
      },
      {
        heading: "1. Simpan di Kulkas Segera",
        paragraphs: [
          "Cheesecake sebaiknya disimpan dingin. Begitu kue diterima, masukkan ke kulkas dalam boksnya supaya bentuk, rasa, dan teksturnya tetap terjaga. Karena Amoora dibuat tanpa pengawet, penyimpanan yang tepat sangat berpengaruh pada kesegaran kue.",
          "Itulah alasan Amoora dikirim dengan cooler bag. Setelah tiba, jangan biarkan kue terlalu lama di suhu ruang, terutama di cuaca yang panas.",
        ],
      },
      {
        heading: "2. Keluarkan Sebentar Sebelum Dimakan",
        paragraphs: [
          "Cheesecake paling nikmat saat tidak terlalu dingin. Keluarkan dari kulkas sekitar 10 menit sebelum disantap agar teksturnya lebih lembut dan ganache cokelatnya terasa lebih harum.",
          "Jika ingin potongan yang rapi pada Whole Cake, gunakan pisau tajam yang dibersihkan di antara setiap potongan agar dua lapisannya terlihat jelas.",
        ],
      },
      {
        heading: "3. Habiskan Sesuai Petunjuk",
        paragraphs: [
          "Kue tanpa pengawet memiliki masa nikmat yang lebih singkat dibanding kue pabrikan. Simpan di kulkas pada suhu 2°C–5°C dan nikmati dalam 3–4 hari setelah tanggal pembuatan, atau ikuti petunjuk yang tertera pada stiker dan keterangan produk, saat kue masih dalam kondisi terbaik.",
          "Jika memesan Whole Cake untuk acara, atur waktu pemesanan agar kue tiba tidak lebih dari satu atau dua hari sebelum acara dimulai.",
        ],
      },
      {
        heading: "4. Pesan dengan Jadwal yang Tepat",
        paragraphs: [
          "Karena menggunakan sistem Pre-Order, kue dibuat sesuai kuota dan jadwal produksi. Pilih tanggal ambil atau kirim yang sesuai kebutuhan dan pesan selama PO masih dibuka agar tidak kehabisan slot. Untuk hadiah, pesan hampers lebih awal supaya kartu ucapan dan stiker segel bisa disiapkan dengan baik.",
          "Dengan penyimpanan dan penyajian yang tepat, cheesecake dapat dinikmati dengan rasa dan tekstur terbaiknya. Jika kamu mencari dessert untuk diri sendiri, keluarga, atau hadiah, kunjungi katalog produk Amoora Chocolava Cheesecake.",
        ],
      },
    ],
  },
  {
    id: "cokelat-dan-keju",
    tag: "Artikel 2 • Culinary Story",
    title: "Cokelat dan Keju: Mengenal Cheesecake dan Rahasia Perpaduan Dua Lapisnya",
    readTime: "4 menit baca",
    image: "/images/hero-cheesecake.jpg",
    excerpt:
      "Mengenal sejarah singkat cheesecake, ragam jenisnya, serta rahasia mengapa ganache dark chocolate dan baked cheesecake terasa begitu seimbang.",
    sections: [
      {
        heading: "Pendahuluan",
        paragraphs: [
          "Cheesecake adalah salah satu dessert yang disukai di banyak negara. Teksturnya yang lembut dan rasanya yang kaya membuat cheesecake cocok dinikmati kapan saja. Ketika dipadukan dengan cokelat, hasilnya menjadi dessert yang semakin menggoda.",
        ],
      },
      {
        heading: "Sejarah Singkat Cheesecake",
        paragraphs: [
          "Cheesecake dipercaya sudah dikenal sejak zaman Yunani kuno, kemudian berkembang di berbagai wilayah Eropa dengan resep yang berbeda-beda. Versi yang populer saat ini, yang menggunakan cream cheese bertekstur lembut dan padat, banyak dikaitkan dengan New York-style cheesecake dari Amerika Serikat.",
          "Sejak itu cheesecake terus berinovasi. Hampir setiap negara punya versinya sendiri, dari yang dipanggang hingga yang tidak dipanggang.",
        ],
      },
      {
        heading: "Mengenal Jenis-Jenis Cheesecake",
        paragraphs: [
          "Beberapa jenis cheesecake yang populer antara lain: New York-style yang padat dan kaya, Basque burnt cheesecake dengan permukaan gosong yang khas, no-bake cheesecake yang dingin dan lembut, serta Japanese cheesecake yang ringan dan lembut seperti kapas.",
          "Amoora termasuk cheesecake panggang yang lembut, dilengkapi lapisan ganache cokelat di atasnya.",
        ],
      },
      {
        heading: "Apa Itu Ganache?",
        paragraphs: [
          "Ganache adalah campuran cokelat dan krim yang dipanaskan lalu diaduk hingga halus dan mengilap. Rasio dan jenis cokelat menentukan kekentalannya. Pada Amoora, ganache dibuat tebal dengan dark chocolate premium sehingga rasa cokelatnya terasa jelas. Taburan kakao di atasnya menambah aroma dan sedikit rasa pahit yang menyeimbangkan manisnya kue.",
        ],
      },
      {
        heading: "Kenapa Cokelat dan Keju Cocok?",
        paragraphs: [
          "Cheesecake memiliki rasa gurih dan sedikit asam yang lembut, sementara cokelat memberi rasa manis dan pahit yang kuat. Kontras ini membuat setiap gigitan terasa seimbang dan tidak membosankan. Itulah ide di balik Amoora: dua lapis dalam satu gigitan untuk kamu yang tidak bisa memilih salah satu.",
          "Yuk, ikuti Pre-Order berikutnya dan rasakan sendiri dua lapis Amoora dalam satu gigitan.",
        ],
      },
    ],
  },
];


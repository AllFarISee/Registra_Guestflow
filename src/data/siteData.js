export const company = {
  name: "REGISTRA GUESTFLOW",
  tagline: "Smart Registration, Seamless Experience",
  slogan: "REGISTER • CONNECT • EXPERIENCE",
  adminName: "Admin",
  phone: "0851 8827 3566",
  whatsapp: "0851 8827 3566",
  address: "Jl. Contoh Raya No. 123, Kec. Coblong",
  city: "Kota Bandung, Jawa Barat 40132, Indonesia",
  email: "info@registraguestflow.com",
  hours: ["Senin – Jumat: 08.30 – 17.30 WIB", "Sabtu - Minggu :09.00 – 14.00 WIB"],
  instagram: "@registra.guestflow",
  instagramUrl: "https://instagram.com/registra.guestflow",
  // Isi dengan alamat lengkap atau nama tempat, Google Maps akan mencarinya.
  mapQuery: "Cimahi, Jawa Barat, Indonesia",
};

export const waLink = (
  text = "Halo REGISTRA GUESTFLOW, saya ingin konsultasi layanan registrasi event.",
) => `https://wa.me/6285188273566?text=Halo%2C%20saya%20tertarik%20menggunakan%20layanan%20REGISTRA%20GUESTFLOW.%20Saya%20ingin%20konsultasi%20dan%20mendapatkan%20informasi%20pemesanan%20untuk%20event%20saya.${company.whatsapp}?text=${encodeURIComponent(text)}`;

export const navLinks = [
  { label: "Home", href: "#beranda" },
  { label: "Service", href: "#layanan" },
  { label: "Package", href: "#paket" },
  { label: "About Us", href: "#tentang" },
  { label: "Contact", href: "#kontak" },
];

export const hero = {
  title: "Solusi Digital Registrasi & Manajemen Tamu Event Modern",
  subtitle:
    "Hadirkan pengalaman event yang lebih profesional, eksklusif, dan terorganisir bersama REGISTRA GUESTFLOW.",
};

export const aboutText =
  "REGISTRA GUESTFLOW merupakan solusi aplikasi digital untuk mempermudah proses registrasi, pendataan, dan pengelolaan tamu dalam berbagai jenis acara. Dengan sistem yang modern dan praktis, seluruh proses penerimaan tamu menjadi lebih cepat, efisien, dan terkontrol.";

export const aboutPoints = [
  {
    icon: "calendar",
    title: "Register",
    text: "Tamu mendaftar online dengan mudah dan langsung menerima tiket digital.",
  },
  {
    icon: "users",
    title: "Connect",
    text: "Panitia dan tamu terhubung lewat data yang terpusat dan rapi.",
  },
  {
    icon: "star",
    title: "Experience",
    text: "Pengalaman registrasi yang nyaman, eksklusif, dan berkesan.",
  },
];

export const features = [
  {
    icon: "calendar",
    title: "Digital Registration",
    text: "Pendaftaran peserta secara online dengan mudah.",
  },
  {
    icon: "qr",
    title: "QR Code Check-In",
    text: "Proses verifikasi dan kehadiran tamu lebih cepat.",
  },
  {
    icon: "users",
    title: "Guest Management",
    text: "Pengelolaan database dan daftar tamu secara terpusat.",
  },
  {
    icon: "chart",
    title: "Real-Time Monitoring",
    text: "Memantau jumlah kehadiran peserta secara langsung.",
  },
  {
    icon: "star",
    title: "Professional Guest Experience",
    text: "Memberikan pengalaman registrasi yang nyaman dan eksklusif.",
  },
];

export const eventList = [
  {
    icon: "users",
    title: "Corporate Gathering & Conference",
    text: "Acara perusahaan dan konferensi dengan alur tamu yang tertata.",
  },
  {
    icon: "calendar",
    title: "Seminar, Workshop & Exhibition",
    text: "Pendaftaran peserta dan check-in cepat untuk acara berkapasitas besar.",
  },
  {
    icon: "star",
    title: "Concert & Festival",
    text: "Verifikasi tiket QR untuk antrean masuk yang padat.",
  },
  {
    icon: "heart",
    title: "Wedding & Private Event",
    text: "Check-in tamu undangan yang rapi dan berkelas.",
  },
  {
    icon: "device",
    title: "Product Launching",
    text: "Sambut tamu dan media dengan pengalaman registrasi modern.",
  },
  {
    icon: "badge",
    title: "Awarding Night",
    text: "Kelola tamu VIP, nominator, dan undangan dengan elegan.",
  },
  {
    icon: "globe",
    title: "Community & Government Event",
    text: "Pendataan peserta terpusat untuk kegiatan komunitas dan instansi.",
  },
];

export const services = [
  {
    icon: "calendar",
    title: "Registrasi Online",
    image: `${import.meta.env.BASE_URL}/images/Registrasi.png`,
    text: "Halaman pendaftaran khusus untuk acara Anda, lengkap dengan kuota dan kategori peserta.",
    points: [
      "Formulir custom (nama, instansi, jabatan, dll.)",
      "Kategori tiket: umum, VIP, undangan, pembicara",
      "Kuota otomatis dan waiting list",
      "Tampilan responsif di HP dan komputer",
    ],
  },
  {
    icon: "qr",
    title: "Tiket Digital & QR Code",
    image: `${import.meta.env.BASE_URL}/images/Barcode.png`,
    text: "Setiap tamu mendapat tiket dengan QR unik yang sulit dipalsukan dan tidak bisa dipakai dua kali.",
    points: [
      "QR unik per peserta",
      "Dikirim via WhatsApp atau email",
      "Deteksi tiket ganda otomatis",
      "Desain tiket sesuai branding acara",
    ],
  },
  {
    icon: "device",
    title: "Check-in & Scan di Lokasi",
    image: `${import.meta.env.BASE_URL}/images/Check in dan Scan.png`,
    text: "Peserta masuk dalam hitungan detik. Scan lewat HP petugas, tablet, atau kiosk mandiri.",
    points: [
      "Beberapa gate sekaligus",
      "Mode kiosk self check-in",
      "Pencarian manual jika tamu lupa tiket",
      "Antrean masuk lebih singkat",
    ],
  },
  {
    icon: "users",
    title: "Manajemen Tamu & Undangan",
    image: `${import.meta.env.BASE_URL}/images/Manajemen Tamu.png`,
    text: "Kelola semua data tamu dalam satu dashboard, dari impor daftar sampai pengaturan tempat duduk.",
    points: [
      "Impor data dari Excel/CSV",
      "Grup tamu dan penempatan meja",
      "Status RSVP dan konfirmasi",
      "Catatan khusus (VIP, diet, aksesibilitas)",
    ],
  },
  {
    icon: "mail",
    title: "Undangan & Notifikasi",
    image: `${import.meta.env.BASE_URL}/images/Undangan dan Notif.png`,
    text: "Kirim undangan, tiket, dan pengingat acara secara massal tanpa mengetik satu per satu.",
    points: [
      "Blast WhatsApp dan email",
      "Pengingat sebelum hari acara",
      "Template pesan siap pakai",
      "Laporan terkirim dan terbaca",
    ],
  },
  {
    icon: "chart",
    title: "Dashboard & Laporan Real-time",
    image: `${import.meta.env.BASE_URL}/images/Dashboard.png`,
    text: "Pantau jumlah pendaftar dan tamu hadir secara langsung, lalu unduh rekap setelah acara selesai.",
    points: [
      "Grafik kehadiran per jam",
      "Rekap per kategori dan gate",
      "Ekspor Excel dan PDF",
      "Akses panitia dengan hak berbeda",
    ],
  },
  {
    icon: "badge",
    title: "Name Tag, ID Card & Sertifikat",
    image: `${import.meta.env.BASE_URL}/images/Nametag.png`,
    text: "Cetak badge di tempat atau kirim sertifikat digital otomatis setelah peserta check-in.",
    points: [
      "Desain badge custom",
      "Cetak on-site (opsional)",
      "Sertifikat digital dengan nama peserta",
      "Verifikasi sertifikat via QR",
    ],
  },
  {
    icon: "heart",
    title: "Tamu Pernikahan & Private Event",
    image: `${import.meta.env.BASE_URL}/images/Private Event.png`,
    text: "Solusi tamu undangan resepsi dan acara privat: undangan digital, check-in, souvenir, dan ucapan.",
    points: [
      "Undangan digital dengan nama tamu",
      "Scan QR di meja penerima tamu",
      "Pencatatan souvenir",
      "Buku tamu dan ucapan online",
    ],
  },
];

export const processSteps = [
  {
    title: "Konsultasi",
    text: "Ceritakan jenis acara, jumlah tamu, dan kebutuhan Anda.",
  },
  {
    title: "Penawaran & setup",
    text: "Kami membuat halaman registrasi, tiket QR, dan dashboard.",
  },
  {
    title: "Tamu mendaftar",
    text: "Peserta daftar online dan langsung menerima tiket digital.",
  },
  {
    title: "Hari acara",
    text: "Scan QR di pintu masuk. Kehadiran tercatat otomatis.",
  },
  {
    title: "Laporan",
    text: "Rekap kehadiran dan data peserta dikirim setelah acara.",
  },
];

// ------------------------- PAKET & HARGA -----------------------------
// Harga contoh. Ganti sesuai harga sebenarnya.
export const packages = [
  {
    id: "starter",
    name: "Starter",
    price: 1500000,
    priceNote: "per acara",
    capacity: "Hingga 150 tamu",
    desc: "Untuk acara kecil satu hari: seminar internal, workshop, atau acara privat.",
    features: [
      "Halaman registrasi online",
      "Tiket QR digital",
      "1 titik check-in",
      "Dashboard kehadiran",
      "Rekap Excel setelah acara",
      "Dukungan via WhatsApp",
    ],
  },
  {
    id: "professional",
    name: "Professional",
    price: 3500000,
    priceNote: "per acara",
    capacity: "Hingga 500 tamu",
    popular: true,
    desc: "Pilihan paling banyak dipakai untuk seminar, gathering perusahaan, dan pernikahan.",
    features: [
      "Semua fitur Starter",
      "Branding halaman dan tiket custom",
      "Blast tiket via WhatsApp & email",
      "Hingga 3 titik check-in",
      "2 petugas on-site",
      "Laporan real-time per gate",
      "Sertifikat digital",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    price: 7500000,
    priceNote: "per acara",
    capacity: "Hingga 1.500 tamu",
    desc: "Untuk konferensi besar, konser, dan expo yang butuh alur tamu cepat dan data lengkap.",
    features: [
      "Semua fitur Professional",
      "Hingga 6 titik check-in",
      "2 kiosk self check-in",
      "4 petugas on-site",
      "Cetak badge on-site",
      "Integrasi pembayaran tiket",
      "Laporan analitik lengkap",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: null,
    priceNote: "sesuai kebutuhan",
    capacity: "Di atas 1.500 tamu",
    desc: "Acara multi-hari, multi-lokasi, atau butuh integrasi dengan sistem perusahaan.",
    features: [
      "Semua fitur Premium",
      "Multi-hari dan multi-sesi",
      "Integrasi API dan sistem internal",
      "Tim khusus dan koordinator lapangan",
      "Prioritas dukungan",
    ],
  },
];

// ------------------------- KALKULATOR HARGA --------------------------
export const eventTypes = [
  { id: "seminar", label: "Seminar, Workshop & Exhibition", base: 1500000 },
  { id: "corporate", label: "Corporate Gathering & Conference", base: 1800000 },
  { id: "concert", label: "Concert & Festival", base: 3000000 },
  { id: "wedding", label: "Wedding & Private Event", base: 1200000 },
  { id: "launching", label: "Product Launching", base: 2000000 },
  { id: "awarding", label: "Awarding Night", base: 2000000 },
  { id: "community", label: "Community & Government Event", base: 1500000 },
];

// Tarif per tamu bertingkat (progresif)
export const guestTiers = [
  { upTo: 200, rate: 5000 },
  { upTo: 500, rate: 4000 },
  { upTo: 1000, rate: 3000 },
  { upTo: Infinity, rate: 2500 },
];

export const pricing = {
  extraDayFactor: 0.4, // tiap hari tambahan = +40% dari biaya inti
  extraGatePerDay: 300000, // titik check-in ke-2 dan seterusnya
  staffPerDay: 250000, // per petugas per hari
  kioskPerDay: 750000, // per unit kiosk per hari
  rangeSpread: 0.1, // rentang estimasi ±10%
};

// type: flat = sekali bayar | perGuest = x jumlah tamu | perDay = x jumlah hari
export const addons = [
  {
    id: "blast",
    label: "Blast tiket WhatsApp & email",
    type: "perGuest",
    price: 1500,
  },
  {
    id: "branding",
    label: "Branding halaman & tiket custom",
    type: "flat",
    price: 750000,
  },
  {
    id: "certificate",
    label: "Sertifikat digital",
    type: "perGuest",
    price: 2000,
  },
  {
    id: "badge",
    label: "Cetak badge / ID card on-site",
    type: "perGuest",
    price: 3500,
  },
  {
    id: "payment",
    label: "Integrasi pembayaran tiket",
    type: "flat",
    price: 1000000,
  },
  {
    id: "analytics",
    label: "Laporan analitik lengkap",
    type: "flat",
    price: 500000,
  },
  {
    id: "backup",
    label: "Teknisi standby (backup)",
    type: "perDay",
    price: 400000,
  },
];

export const addonTypeLabel = {
  flat: "sekali bayar",
  perGuest: "per tamu",
  perDay: "per hari",
};

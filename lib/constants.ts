export const CLINIC_INFO = {
  name: 'Lumière Premium Clinic',
  phone: '+6281234567890',
  address: 'Jl. Sudirman Kav. 50, Jakarta Selatan, 12190',
  email: 'hello@lumiereclinic.com',
  workingHours: 'Senin - Minggu: 09:00 - 20:00',
};

export const WA_MESSAGES = {
  hero: 'Halo, saya ingin konsultasi kulit gratis.',
  promo: 'Halo, saya mau klaim promo konsultasi gratis!',
  service: (serviceName: string) => `Halo, saya tertarik dengan ${serviceName}.`,
  general: 'Halo, saya ingin bertanya tentang Lumière Clinic.',
};

export const NAV_LINKS = [
  { label: 'Beranda', href: '#home' },
  { label: 'Layanan', href: '#services' },
  { label: 'Tentang Kami', href: '#why-us' },
  { label: 'Testimoni', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
];

export const SERVICES = [
  {
    id: 'facial-treatment',
    title: 'Facial Treatment Premium',
    description: 'Pembersihan mendalam dan nutrisi ekstra untuk kulit glowing sempurna.',
    icon: 'Sparkles',
  },
  {
    id: 'laser-rejuvenation',
    title: 'Laser Rejuvenation',
    description: 'Teknologi laser mutakhir untuk merangsang kolagen dan memudarkan flek.',
    icon: 'Zap',
  },
  {
    id: 'botox-filler',
    title: 'Botox & Filler',
    description: 'Definisi wajah ideal dan bebas kerutan dengan hasil natural.',
    icon: 'Syringe',
  },
  {
    id: 'skin-whitening',
    title: 'Skin Whitening Infusion',
    description: 'Mencerahkan kulit dari dalam dengan paduan vitamin C dan antioksidan.',
    icon: 'Droplets',
  },
  {
    id: 'body-sculpting',
    title: 'Body Sculpting',
    description: 'Menghancurkan lemak membandel dan membentuk kontur tubuh ideal.',
    icon: 'Activity',
  },
  {
    id: 'prp-therapy',
    title: 'PRP Therapy',
    description: 'Memanfaatkan plasma darah sendiri untuk regenerasi sel kulit maksimal.',
    icon: 'TestTube',
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Sarah Amalia',
    review: 'Hasil lasernya benar-benar memukau. Flek hitam saya memudar dalam 3x sesi. Dokter sangat informatif!',
    treatment: 'Laser Rejuvenation',
    rating: 5,
    avatar: 'SA',
  },
  {
    id: 2,
    name: 'Melissa Wijaya',
    review: 'Facial paling relaxing yang pernah saya coba. Pelayanannya benar-benar premium dan tidak sakit sama sekali.',
    treatment: 'Facial Treatment',
    rating: 5,
    avatar: 'MW',
  },
  {
    id: 3,
    name: 'Diana Kusuma',
    review: 'Awalnya ragu untuk botox, tapi hasilnya sangat natural. Suami bilang saya terlihat lebih muda 5 tahun.',
    treatment: 'Botox & Filler',
    rating: 5,
    avatar: 'DK',
  },
  {
    id: 4,
    name: 'Anita Rahma',
    review: 'Klinik terbersih dan paling nyaman. Dokter mendengarkan keluhan dengan teliti. Sangat recommended!',
    treatment: 'Acne Scars Treatment',
    rating: 5,
    avatar: 'AR',
  },
  {
    id: 5,
    name: 'Grace Natalie',
    review: 'Skin Whitening Infusion-nya memberikan hasil instan. Kulit terlihat lebih moist dan cerah.',
    treatment: 'Skin Whitening',
    rating: 5,
    avatar: 'GN',
  },
];

export const FAQS = [
  {
    question: 'Apakah treatment laser terasa sakit?',
    answer: 'Sebagian besar treatment laser kami didesain dengan teknologi minimal pain. Kami juga mengaplikasikan krim anestesi sebelum tindakan untuk kenyamanan maksimal.',
  },
  {
    question: 'Berapa lama hasil botox/filler dapat terlihat?',
    answer: 'Hasil filler dapat langsung terlihat, sementara botox membutuhkan waktu 3-7 hari untuk hasil maksimal. Keduanya bertahan rata-rata 6-12 bulan tergantung metabolisme tubuh.',
  },
  {
    question: 'Apakah produk yang digunakan aman?',
    answer: 'Semua produk dan mesin yang kami gunakan telah mengantongi izin BPOM dan FDA Approved. Keamanan pasien adalah prioritas utama kami.',
  },
  {
    question: 'Berapa biaya rata-rata untuk konsultasi?',
    answer: 'Saat ini kami memiliki promo KONSULTASI GRATIS untuk pasien baru. Anda dapat berbicara langsung dengan dokter spesialis kami tanpa biaya awal.',
  },
  {
    question: 'Berapa lama masa pemulihan (downtime) setelah treatment?',
    answer: 'Downtime bervariasi bergantung pada jenis treatment. Facial premium tidak memiliki downtime. Untuk laser yang lebih intensif, downtime berkisar antara 1-3 hari.',
  },
  {
    question: 'Apakah aman untuk ibu hamil/menyusui?',
    answer: 'Beberapa treatment kami aman, namun treatment spesifik seperti laser tertentu atau injeksi tidak disarankan. Konsultasikan dengan dokter kami untuk opsi yang aman.',
  },
];

export const STATS = [
  { label: 'Klien Puas', value: 2000, suffix: '+' },
  { label: 'Tahun Pengalaman', value: 10, suffix: '+' },
  { label: 'Rating', value: 4.9, suffix: '/5' },
  { label: 'Jenis Treatment', value: 15, suffix: '+' },
];


export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: 'coffee' | 'manual' | 'food' | 'mocktail';
  image?: string;
}

export interface Location {
  id: string;
  name: string;
  address: string;
  hours: string;
  image: string;
  facilities: string[];
  longDescription: string;
  reservationInfo: string;
  gallery: string[];
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Nk Cafe Signature',
    description: 'Our house blend espresso with secret creamy milk and a touch of sweetness.',
    price: '38k',
    category: 'coffee',
  },
  {
    id: '2',
    name: 'Filter Coffee',
    description: 'Rotating selection of single origin beans, brewed with precision.',
    price: '42k',
    category: 'manual',
  },
  {
    id: '3',
    name: 'Truffle Fries',
    description: 'Hand-cut potatoes tossed in truffle oil and parmesan.',
    price: '45k',
    category: 'food',
  },
  {
    id: '4',
    name: 'Sunset Nk Cafe',
    description: 'Refreshing citrus mocktail with a hint of rosemary and clarified plum.',
    price: '35k',
    category: 'mocktail',
  },
  // Adding more items for a full feel
  {
    id: '5',
    name: 'Flat White',
    description: 'Double shot of espresso with thin layer of microfoam.',
    price: '35k',
    category: 'coffee',
  },
  {
    id: '6',
    name: 'Beef Stroganoff',
    description: 'Classic beef sautéed in creamy mushroom sauce over buttered rice.',
    price: '78k',
    category: 'food',
  },
];

export const LOCATIONS: Location[] = [
  {
    id: 'bdg-1',
    name: 'Glamping',
    address: 'Area menginap dengan konsep camping modern yang nyaman dan fasilitas lengkap.',
    hours: '08:00 - 22:00',
    image: '/images/bagian/glamping.jpg',
    facilities: ['Tend Luxury', 'Private Firepit', 'Breakfast Included', 'WiFi'],
    longDescription: 'Nikmati pengalaman menginap di alam terbuka dengan kenyamanan hotel berbintang. Area glamping kami dirancang untuk memberikan ketenangan maksimal dengan pemandangan hutan yang indah.',
    reservationInfo: 'Reservasi minimal 3 hari sebelumnya via WhatsApp atau Website. DP 50% untuk konfirmasi jadwal.',
    gallery: ['/images/bagian/glamping-1.jpg', '/images/glamping-2.jpg', '/images/glamping-3.jpg', '/images/glamping-4.jpg'],
  },
  {
    id: 'jkt-1',
    name: 'Helo Helo',
    address: 'Tempat oleh oleh khas malang',
    hours: '09:00 - 23:00',
    image: '/images/bagian/helo-helo.jpg',
    facilities: ['Local Snacks', 'Handicrafts', 'Packing Service', 'Tasting Area'],
    longDescription: 'Pusat oleh-oleh terlengkap dengan kurasi produk UMKM lokal terbaik. Mulai dari keripik tempe hingga kerajinan tangan khas Malang ada di sini.',
    reservationInfo: 'Tersedia untuk pembelian langsung atau pesan antar luar kota. Hubungi admin untuk katalog lengkap.',
    gallery: ['/images/bagian/helo-1.jpg', '/images/helo-2.jpg', '/images/helo-3.jpg'],
  },
  {
    id: 'mlg-1',
    name: 'Jandez',
    address: 'Kafe yang melayani area kolam renang dan villa sebagai tempat makan, minum, dan bersantai.',
    hours: '08:00 - 23:00',
    image: '/images/bagian/jandez.jpg',
    facilities: ['Outdoor Seating', 'Pool Access', 'Live Music', 'Signature Cocktails'],
    longDescription: 'Kafe semi-outdoor dengan view kolam renang yang menyegarkan. Tempat terbaik untuk menikmati senja sambil mencicipi hidangan fusion kami.',
    reservationInfo: 'Walk-in welcome. Untuk reservasi grup (di atas 10 orang), harap hubungi H-1.',
    gallery: ['/images/bagian/jandez-1.jpg', '/images/jandez-2.jpg', '/images/jandez-3.jpg'],
  },
  {
    id: 'sur-1',
    name: 'Swimming Pool',
    address: 'Fasilitas kolam untuk berenang atau bersantai di area air.',
    hours: '08:00 - 22:00',
    image: '/images/bagian/swimming-pool.jpg',
    facilities: ['Infinity Pool', 'Kids Pool', 'Shower Room', 'Poolside Bar'],
    longDescription: 'Kolam renang luas dengan air yang selalu terjaga kebersihannya. Terbagi menjadi area dewasa dan anak-anak untuk keamanan keluarga.',
    reservationInfo: 'Tiket masuk tersedia di resepsionis. Member bulanan tersedia dengan harga khusus.',
    gallery: ['/images/bagian/pool-1.jpg', '/images/pool-2.jpg'],
  },
  {
    id: 'yog-1',
    name: 'Meeting Room',
    address: 'Ruangan yang disediakan untuk keperluan rapat, diskusi, atau kegiatan formal.',
    hours: '07:00 - 23:00',
    image: '/images/bagian/meeting-room.jpg',
    facilities: ['Projector', 'High Speed WiFi', 'Coffee Break', 'Sound System'],
    longDescription: 'Ruang pertemuan profesional yang tenang dan privat. Cocok untuk workshop kecil maupun meeting korporat yang membutuhkan konsentrasi tinggi.',
    reservationInfo: 'Booking harian atau per jam. Tersedia paket Full Day Meeting (Minimal 10 pax).',
    gallery: ['/images/bagian/meeting-1.jpg', '/images/meeting-2.jpg'],
  },
  {
    id: 'bal-1',
    name: 'Teras Bambu',
    address: 'Area bersantai dengan nuansa alami menggunakan material bambu sebagai elemen utama.',
    hours: '07:00 - 00:00',
    image: '/images/bagian/teras-bambu.jpg',
    facilities: ['Zen Garden', 'Organic Menu', 'Meditation Corner', 'Natural Breeze'],
    longDescription: 'Ruang terbuka dengan arsitektur bambu yang megah namun hangat. Tempat ideal untuk detoks digital dan kembali terhubung dengan alam.',
    reservationInfo: 'Pemesanan meja tersedia namun tidak wajib. Disarankan reservasi untuk akhir pekan.',
    gallery: ['/images/bagian/teras-1.jpg', '/images/teras-2.jpg'],
  },
  {
    id: 'sky-1',
    name: 'Villa Bambu',
    address: 'Penginapan berbentuk villa dengan desain bambu yang memberikan suasana alami dan tenang.',
    hours: '17:00 - 01:00',
    image: '/images/bagian/villa-bambu.jpg',
    facilities: ['Private Balcony', 'Eco-friendly Bath', 'Jungle View', 'King Size Bed'],
    longDescription: 'Villa eksklusif dengan desain ramah lingkungan. Setiap sudut ruangan didesain untuk memberikan ketenangan jiwa dengan material bambu pilihan.',
    reservationInfo: 'Booking via platform travel atau langsung melalui admin untuk harga spesial.',
    gallery: ['/images/bagian/villa-1.jpg', '/images/villa-2.jpg', '/images/villa-3.jpg'],
  },
];

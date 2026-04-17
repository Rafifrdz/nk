import { motion, AnimatePresence } from 'motion/react';
import {
  Coffee,
  MapPin,
  Instagram,
  Menu as MenuIcon,
  X,
  ArrowRight,
  Clock,
  Phone,
  MessageCircle,
  Facebook,
  Youtube
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { MENU_ITEMS, LOCATIONS } from './data';
import FlipbookMenu from './FlipbookMenu';
import LocationDetail from './LocationDetail';

function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const categories = [
    { id: 'coffee', label: 'Coffee' },
    { id: 'manual', label: 'Manual Brew' },
    { id: 'food', label: 'Food' },
    { id: 'mocktail', label: 'Mocktail' },
  ];

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-4 md:px-12 ${scrolled ? 'bg-white/80 backdrop-blur-md border-b border-black/5' : 'bg-transparent'
          }`}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <motion.a
            href="#"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-3"
          >
            <img
              src="/images/logo-nk.png"
              alt="Nk Cafe Logo"
              className={`h-10 md:h-14 w-auto object-contain transition-all duration-500 ${scrolled ? '' : 'brightness-0 invert'}`}
            />
          </motion.a>

          {/* Desktop Nav */}
          <div className={`hidden md:flex gap-10 items-center text-sm font-medium uppercase tracking-widest ${scrolled ? 'text-black/60' : 'text-white/80'
            }`}>
            <a href="#about" className="hover:text-black transition-colors">Tentang</a>
            <a href="#locations" className="hover:text-black transition-colors">Area</a>
            <a href="#menu" className="hover:text-black transition-colors">Menu</a>
            <a href="#contact" className="hover:text-black transition-colors">Kontak</a>
            <button
              onClick={() => window.open('https://wa.me/6281333071823?text=Halo%20Nk%20Cafe,%20saya%20ingin%20melakukan%20reservasi.', '_blank')}
              className={`px-6 py-2 rounded-full border transition-all ${scrolled
                ? 'border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white'
                : 'border-white text-white hover:bg-white hover:text-black'
                }`}>
              Reservasi
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(true)}
          >
            <MenuIcon className={scrolled ? 'text-black' : 'text-white'} />
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/drone.png"
            alt="Cafe Interior"
            className="w-full h-full object-cover scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="relative z-10 text-center px-6">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-brand-lime script text-4xl mb-6 normal-case tracking-normal"
          >
            Welcome
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="script text-white text-6xl md:text-9xl font-normal leading-tight mb-8"
          >
            Nendes Kombet Cafe.
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="max-w-2xl mx-auto mb-12"
          >
            <p className="text-white/80 text-lg md:text-xl font-medium leading-relaxed font-fredoka">
              Ruang santai dengan nuansa alam, tempat menikmati hidangan, berendam suasana, dan menciptakan momen berharga.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 1 }}
          >
            <a
              href="#locations"
              className="inline-flex items-center gap-2 text-white/90 hover:text-white transition-colors group"
            >
              <span className="tracking-widest uppercase text-xs">Jelajahi Ruang Kami</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
        >
          <div className="w-[1px] h-12 bg-white/30" />
        </motion.div>
      </section>

      {/* Concept Section / About */}
      <section id="about" className="py-32 md:py-56 bg-brand-light relative overflow-hidden">
        {/* Subtle Decorative Background Element */}
        <div className="absolute -right-24 top-1/4 w-96 h-96 bg-brand-lime/10 rounded-full blur-3xl" />
        <div className="absolute -left-24 bottom-1/4 w-96 h-96 bg-brand-orange/10 rounded-full blur-3xl opacity-50" />

        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-sm overflow-hidden shadow-2xl relative z-10 border-8 border-white">
                <img
                  src="/images/front.jpg"
                  alt="Atmosphere at Nk Cafe"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -top-6 -left-6 px-8 py-4 bg-brand-orange text-white serif text-xl font-bold z-30 shadow-lg transform -rotate-3">
                Since 2019
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <p className="script text-3xl md:text-4xl text-brand-primary mb-6">Kisah Kami</p>
              <h2 className="serif text-5xl md:text-7xl font-bold mb-10 leading-[1.1] text-brand-primary">
                Berawal dari <br />
                <span className="text-black/20">Satu Percakapan.</span>
              </h2>
              <p className="text-lg md:text-xl text-black/60 font-medium leading-relaxed mb-10 text-balance">
                Nk Cafe didirikan atas keyakinan bahwa sebuah kafe lebih dari sekadar tempat untuk minum;
                ia adalah tempat berbagi, kanvas bagi kreativitas, dan panggung bagi cerita-cerita berharga.
              </p>
              <div className="w-20 h-[2px] bg-brand-orange mb-10" />
              <p className="text-sm text-black/40 italic font-medium">
                Setiap cangkir yang kami sajikan membawa harapan agar Anda menemukan ketenangan di tengah hiruk pikuk dunia.
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-20 border-t border-brand-primary/5">
            {[
              {
                title: 'Pengalaman',
                desc: 'Simfoni momen yang memanjakan panca indra.',
                image: '/images/pilar/3.png'
              },
              {
                title: 'Keluarga Nk',
                desc: 'Kurator keramahan dengan dedikasi sepenuh hati.',
                image: '/images/pilar/2.png'
              },
              {
                title: 'Santapan Karasa',
                desc: 'Harmoni rasa autentik dari bahan-bahan pilihan.',
                image: '/images/pilar/1.png'
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="group relative aspect-[3/4] overflow-hidden rounded-sm cursor-pointer shadow-2xl"
              >
                {/* Background Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-primary via-brand-primary/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />

                {/* Content Overlay */}
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <motion.div
                    className="transform transition-transform duration-500 group-hover:-translate-y-2"
                  >
                    <h4 className="serif text-3xl font-bold text-white mb-3">{item.title}</h4>
                    <p className="text-white/80 font-fredoka text-sm leading-relaxed max-w-[240px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                      {item.desc}
                    </p>
                    <div className="w-12 h-[2px] bg-brand-lime mt-6" />
                  </motion.div>
                </div>

                {/* Corner Accent */}
                <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-8 h-8 rounded-full bg-brand-orange flex items-center justify-center text-white">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* Spaces / Locations */}
      <section id="locations" className="py-24 md:py-40 bg-brand-primary text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-20 md:mb-32">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8">
            <div>
              <p className="text-white/40 uppercase tracking-[0.3em] text-[10px] mb-4 font-bold">AREA KAMI</p>
              <h2 className="serif text-5xl md:text-6xl font-bold">Temukan Sudutmu.</h2>
            </div>
            <div className="flex items-center gap-4 text-white/30 text-[10px] uppercase tracking-widest mb-2 font-medium">
              <span>Geser untuk eksplorasi</span>
              <div className="w-12 h-[1px] bg-white/20" />
            </div>
          </div>
        </div>

        <div className="flex gap-8 md:gap-12 overflow-x-auto scrollbar-hide snap-x snap-mandatory px-6 md:px-[calc((100vw-80rem)/2+1.5rem)] pb-12">
          {LOCATIONS.map((loc, idx) => (
            <motion.div
              key={loc.id}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              onClick={() => navigate(`/location/${loc.id}`)}
              className="min-w-[85vw] md:min-w-[500px] snap-center group cursor-pointer"
            >
              <div className="aspect-[4/5] overflow-hidden mb-8 rounded-sm">
                <img
                  src={loc.image}
                  alt={loc.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex justify-between items-end">
                <div>
                  <h3 className="serif text-3xl font-bold mb-3">{loc.name}</h3>
                  <p className="text-white/50 text-sm mb-1">{loc.address}</p>
                  <div className="flex items-center gap-2 text-white/30 text-[10px] uppercase tracking-widest mt-4">
                    <Clock className="w-3 h-3" />
                    <span>{loc.hours}</span>
                  </div>
                </div>
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-brand-lime group-hover:text-brand-primary transition-all">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-24 md:py-40 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="serif text-5xl md:text-7xl font-bold mb-4">Daftar Menu</h2>
            <p className="text-black/40 uppercase tracking-[0.3em] text-[10px]">Katalog Digital — 2026</p>
          </div>

          <FlipbookMenu />
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="flex gap-4 animate-marquee whitespace-nowrap">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="w-64 md:w-80 h-80 md:h-[400px] flex-shrink-0 bg-gray-100 rounded-sm overflow-hidden border border-black/5">
              <img
                src="/images/drone.png"
                alt="Nk Cafe Atmosphere"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
          ))}
          {/* Duplicate for seamless loop */}
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={`dup-${i}`} className="w-64 md:w-80 h-80 md:h-[400px] flex-shrink-0 bg-gray-100 rounded-sm overflow-hidden border border-black/5">
              <img
                src="/images/drone.png"
                alt="Nk Cafe Atmosphere"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
          ))}

        </div>
      </section >

      {/* Footer / Contact */}
      < footer id="contact" className="bg-[#1A1A1A] text-white pt-32 pb-12" >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 mb-32">
            <div>
              <p className="text-white/40 uppercase tracking-[0.4em] text-[10px] mb-6 font-bold">RESERVASI</p>
              <h2 className="serif text-5xl md:text-7xl font-bold mb-12 leading-tight text-white">
                Pesan <br /> Meja Anda.
              </h2>
              <p className="text-white/50 text-lg font-light leading-relaxed max-w-md mb-12">
                Nikmati perpaduan sempurna antara Alam dan Kopi. Amankan sudut favoritmu di Nk Cafe untuk pelarian yang tak terlupakan.
              </p>
              <a
                href="https://wa.me/6281333071823?text=Halo%20Nk%20Cafe,%20saya%20ingin%20melakukan%20reservasi."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-4 bg-brand-lime text-brand-primary px-12 py-6 text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-brand-orange hover:text-white transition-all rounded-full group px-12"
              >
                <MessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span>Reservasi via WhatsApp</span>
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-16">
              <div>
                <h4 className="font-bold text-[10px] uppercase tracking-[0.2em] mb-8 text-white/30">KUNJUNGI KAMI</h4>
                <ul className="space-y-6 text-sm">
                  <li className="group">
                    <p className="text-white/30 text-[10px] mb-2 uppercase tracking-widest font-bold">Malang</p>
                    <p className="text-white/70 leading-relaxed font-medium">Jl. Karanglo No.138, <br />Malang, Jawa Timur</p>
                  </li>
                  <li className="flex items-center gap-3 text-white/60 font-medium">
                    <Phone className="w-4 h-4 text-white/20" />
                    <span>0813-3307-1823</span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-[10px] uppercase tracking-[0.2em] mb-8 text-white/30">IKUTI KAMI</h4>
                <div className="flex flex-col gap-6">
                  <a href="#" className="flex items-center gap-3 group">
                    <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-brand-lime group-hover:text-brand-primary transition-all">
                      <Instagram className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-medium text-white/60 group-hover:text-white transition-colors">Instagram</span>
                  </a>
                  <a href="#" className="flex items-center gap-3 group">
                    <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-brand-lime group-hover:text-brand-primary transition-all">
                      <Facebook className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-medium text-white/60 group-hover:text-white transition-colors">Facebook</span>
                  </a>
                  <a href="#" className="flex items-center gap-3 group">
                    <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-brand-lime group-hover:text-brand-primary transition-all">
                      <Youtube className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-medium text-white/60 group-hover:text-white transition-colors">YouTube</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-3">
              <img src="/images/logo-nk.png" alt="Nk Cafe Logo" className="h-10 w-auto brightness-0 invert" />
              <span className="serif text-2xl font-bold tracking-tight text-white">Nk Cafe</span>
            </div>
            <p className="text-[10px] text-white/20 uppercase tracking-[0.3em] font-medium order-3 md:order-2">
              &copy; 2026 Nk Cafe. Diciptakan untuk Ketenganan.
            </p>
            <div className="flex gap-8 text-[10px] text-white/20 uppercase tracking-[0.2em] font-medium order-2 md:order-3">
              <a href="#" className="hover:text-white transition-colors">Privasi</a>
              <a href="#" className="hover:text-white transition-colors">Syarat & Ketentuan</a>
            </div>
          </div>
        </div>
      </footer >

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {
          isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed inset-0 z-[100] bg-[#FDFCF8] flex flex-col"
            >
              <div className="p-8 flex justify-between items-center bg-white border-b border-black/5">
                <div className="flex items-center gap-3">
                  <img src="/images/logo-nk.png" alt="Nk Cafe Logo" className="h-8 w-auto" />
                  <span className="serif text-xl font-bold">Nk Cafe</span>
                </div>
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="w-12 h-12 flex items-center justify-center rounded-full border border-black/5"
                >
                  <X />
                </button>
              </div>
              <div className="flex-1 flex flex-col justify-center items-center gap-12 p-8">
                {['About', 'Menu', 'Spaces', 'Contact'].map((item, idx) => (
                  <motion.a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    onClick={() => setIsMenuOpen(false)}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 + 0.2 }}
                    className="serif text-4xl font-bold hover:text-amber-900 transition-colors"
                  >
                    {item}
                  </motion.a>
                ))}
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="mt-8 px-12 py-4 bg-black text-white text-xs uppercase tracking-[0.2em] rounded-full"
                >
                  Book a Table
                </motion.button>
              </div>
              <div className="p-12 text-center text-black/20 text-[10px] uppercase tracking-widest">
                Jakarta — Bandung
              </div>
            </motion.div>
          )
        }
      </AnimatePresence >

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div >
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/location/:id" element={<LocationDetail />} />
    </Routes>
  );
}

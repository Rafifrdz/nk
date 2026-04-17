import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Clock, MapPin, CheckCircle2, CalendarDays, Phone, Info } from 'lucide-react';
import { LOCATIONS } from './data';
import { useEffect } from 'react';

export default function LocationDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = LOCATIONS.find(loc => loc.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!location) {
    return (
      <div className="h-screen flex items-center justify-center">
        <p className="serif text-2xl font-bold">Location not found.</p>
        <button onClick={() => navigate('/')}>Return Home</button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-light text-[#1A1A1A] font-fredoka">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-black/5 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] hover:text-brand-primary transition-colors font-poppins"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Eksplorasi</span>
          </button>
          <img src="/images/logo-nk.png" alt="Nk Cafe Logo" className="h-8 w-auto" />
        </div>
      </nav>

      <main className="pt-24 pb-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Image Gallery / Hero */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="relative aspect-[4/5] rounded-sm overflow-hidden shadow-2xl"
            >
              <img
                src={location.image}
                alt={location.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
            </motion.div>

            {/* Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="mb-12">
                <p className="text-black/40 uppercase tracking-[0.3em] text-[10px] mb-4 font-bold">Detail Area</p>
                <h1 className="serif text-5xl md:text-7xl font-bold mb-6 text-brand-primary">{location.name}</h1>

                <div className="flex flex-wrap gap-6 text-sm font-medium text-black/60">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-black/20" />
                    <span>{location.address}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-black/20" />
                    <span>{location.hours}</span>
                  </div>
                </div>
              </div>

              <div className="w-12 h-[2px] bg-black/10 mb-12" />

              {/* Description */}
              <section className="mb-16">
                <h3 className="serif text-2xl font-bold mb-6 flex items-center gap-3 italic text-brand-primary/80">
                  <Info className="w-5 h-5 opacity-20" />
                  Informasi
                </h3>
                <p className="text-lg text-black/60 font-medium leading-relaxed font-fredoka">
                  {location.longDescription}
                </p>
              </section>

              {/* Facilities */}
              <section className="mb-16">
                <h3 className="serif text-2xl font-bold mb-8">Facilities</h3>
                <div className="grid grid-cols-2 gap-y-6 gap-x-12">
                  {location.facilities.map((facility, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm font-medium">
                      <CheckCircle2 className="w-4 h-4 text-emerald-900/40" />
                      <span>{facility}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Reservation */}
              <section className="p-8 md:p-12 bg-white border border-black/5 rounded-sm shadow-xl shadow-black/[0.02] mb-16">
                <h3 className="serif text-2xl font-bold mb-6 flex items-center gap-3 text-brand-orange">
                  <CalendarDays className="w-5 h-5 opacity-40" />
                  Detail Reservasi
                </h3>
                <p className="text-sm text-black/50 leading-loose mb-10 font-medium">
                  {location.reservationInfo}
                </p>
                <button 
                  onClick={() => window.open(`https://wa.me/6281333071823?text=Halo%20Nk%20Cafe,%20saya%20ingin%20melakukan%20reservasi%20untuk%20area%20${location?.name}.`, '_blank')}
                  className="w-full py-5 bg-brand-primary text-white text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-brand-lime hover:text-brand-primary transition-all flex items-center justify-center gap-3 group rounded-full"
                >
                  <Phone className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                  Pesan Meja Sekarang
                </button>
              </section>
            </motion.div>
          </div>

          {/* Gallery Section */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-32 pt-32 border-t border-black/5"
          >
            <div className="flex flex-col md:flex-row justify-between items-baseline mb-16 gap-8">
              <h2 className="serif text-4xl md:text-5xl font-bold italic text-brand-primary">Galeri</h2>
              <p className="text-black/30 text-xs uppercase tracking-[0.3em] font-bold">Momen-momen di area kami</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {location.gallery.map((img, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -10 }}
                  className={`relative overflow-hidden rounded-sm bg-gray-100 ${i === 0 ? 'md:col-span-2 md:row-span-2 aspect-video md:aspect-auto' : 'aspect-square'
                    }`}
                >
                  <img
                    src={img}
                    alt={`${location.name} Gallery ${i + 1}`}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                  />
                  {/* Placeholder overlay if image is missing */}
                  <div className="absolute inset-0 bg-black/5 pointer-events-none" />
                </motion.div>
              ))}
            </div>
          </motion.section>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-12 text-center border-t border-black/5 bg-white">
        <p className="text-[10px] text-black/20 uppercase tracking-[0.4em] font-medium">
          Nk Cafe Kopi & Ruang &copy; 2026 — Nikmati Pengalaman Nk Cafe
        </p>
      </footer>
    </div>
  );
}

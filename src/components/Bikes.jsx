import { motion } from 'framer-motion'
import { HiArrowRight } from 'react-icons/hi2'

const bikes = [
  { name: 'Venzo Rage', brand: 'Venzo', type: 'Mountain Bike', img: 'https://images.unsplash.com/photo-1576435728678-68d0fbf94946?w=700&q=80&auto=format&fit=crop', badge: 'Mas vendida' },
  { name: 'Topmega Thunder', brand: 'Topmega', type: 'Mountain Bike', img: 'https://images.unsplash.com/photo-1544191696-102dbdaeeaa0?w=700&q=80&auto=format&fit=crop', badge: null },
  { name: 'Firebird Urban', brand: 'Firebird', type: 'Urbana', img: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=700&q=80&auto=format&fit=crop', badge: 'Nueva' },
  { name: 'Venzo Raptor', brand: 'Venzo', type: 'Mountain Bike', img: 'https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=700&q=80&auto=format&fit=crop', badge: null },
  { name: 'Topmega Kids', brand: 'Topmega', type: 'Infantil', img: 'https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?w=700&q=80&auto=format&fit=crop', badge: null },
  { name: 'Firebird XC Pro', brand: 'Firebird', type: 'Ruta', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&q=80&auto=format&fit=crop', badge: 'Destacada' },
]

export default function Bikes() {
  return (
    <section id="bicicletas" className="py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-[#dc2626] text-sm font-black uppercase tracking-widest">Catalogo</span>
            <h2 className="mt-2 text-4xl sm:text-5xl font-black text-[#0a0a0a] leading-tight">
              Nuestras bicicletas
            </h2>
          </div>
          <a href="#contacto"
            className="inline-flex items-center gap-2 text-[#dc2626] font-bold hover:gap-3 transition-all text-sm">
            Consultar por mas modelos <HiArrowRight className="w-4 h-4" />
          </a>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {bikes.map((b, i) => (
            <motion.div key={b.name}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.5 }}
              className="group bg-white rounded-3xl overflow-hidden border border-gray-100 hover:shadow-2xl hover:shadow-black/8 hover:-translate-y-1 transition-all duration-300">
              <div className="relative h-60 overflow-hidden bg-gray-100">
                <img src={b.img} alt={b.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                {b.badge && (
                  <span className="absolute top-4 left-4 px-3 py-1.5 rounded-xl bg-[#dc2626] text-white text-xs font-black">
                    {b.badge}
                  </span>
                )}
                <span className="absolute bottom-4 left-4 px-3 py-1 rounded-lg bg-white/90 backdrop-blur-sm text-xs font-black text-gray-800">
                  {b.brand}
                </span>
              </div>
              <div className="p-6">
                <div className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-1">{b.type}</div>
                <h3 className="text-xl font-black text-[#0a0a0a] mb-5">{b.name}</h3>
                <a href="#contacto"
                  className="flex items-center justify-center gap-2 py-3 rounded-2xl bg-[#0a0a0a] text-white font-bold text-sm hover:bg-[#dc2626] transition-colors group/btn">
                  Consultar precio
                  <HiArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
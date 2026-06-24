import { motion } from 'framer-motion'
import { HiArrowRight, HiPhone } from 'react-icons/hi2'

export default function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1571333250630-f0230c320b6d?w=1920&q=90&auto=format&fit=crop"
          alt="360 Bike Store"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/65 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
      </div>

      <div className="absolute left-0 top-0 h-full w-1 bg-[#dc2626]" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full pt-24 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-[#dc2626] animate-pulse" />
            <span className="text-white/90 text-sm font-semibold">Carcano 165 — Tu bicicleteria de confianza</span>
          </div>

          <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black text-white leading-[0.9] tracking-tight mb-8">
            Pedaleá<br />
            con la<br />
            <span className="text-[#dc2626]">mejor.</span>
          </h1>

          <p className="text-xl text-gray-300 leading-relaxed mb-10 max-w-lg">
            Venta, reparacion y alquiler de bicicletas.
            Marcas <strong className="text-white">Venzo, Topmega y Firebird</strong>.
            Atencion personalizada en cada pedido.
          </p>

          <div className="flex flex-wrap gap-4">
            <a href="#bicicletas"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-[#dc2626] text-white font-black text-lg hover:bg-[#b91c1c] transition-all shadow-2xl shadow-red-600/40 hover:gap-3">
              Ver bicicletas <HiArrowRight className="w-5 h-5" />
            </a>
            <a href="tel:3541234372"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl border-2 border-white/30 text-white font-bold text-lg hover:bg-white/10 transition-all backdrop-blur-sm">
              <HiPhone className="w-5 h-5" /> Llamanos
            </a>
          </div>

          <div className="mt-14 flex flex-wrap gap-8">
            {['Venzo', 'Topmega', 'Firebird'].map((b) => (
              <div key={b} className="flex items-center gap-3">
                <div className="w-1 h-8 rounded-full bg-[#dc2626]" />
                <div>
                  <div className="text-white font-black">{b}</div>
                  <div className="text-gray-400 text-xs">Stock disponible</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
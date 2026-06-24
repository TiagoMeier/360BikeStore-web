import { motion } from 'framer-motion'
import { HiCheckBadge } from 'react-icons/hi2'

const puntos = [
  'Mecanicos con experiencia y dedicacion',
  'Stock permanente de Venzo, Topmega y Firebird',
  'Presupuesto sin cargo y atencion personalizada',
  'Repuestos originales siempre disponibles',
]

export default function About() {
  return (
    <section id="nosotros" className="py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7 }}
            className="relative">
            <div className="rounded-3xl overflow-hidden aspect-[4/3] shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=900&q=85&auto=format&fit=crop"
                alt="Nuestro taller"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-4 sm:-right-8 bg-[#dc2626] text-white rounded-3xl p-6 shadow-2xl shadow-red-500/30">
              <div className="text-4xl font-black">360</div>
              <div className="text-xs font-black opacity-90 uppercase tracking-wider">Bike Store</div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <span className="text-[#dc2626] text-sm font-black uppercase tracking-widest">Quienes somos</span>
            <h2 className="mt-3 text-4xl sm:text-5xl font-black text-[#0a0a0a] leading-tight mb-6">
              Mas que una<br />bicicleteria,<br />
              <span className="text-[#dc2626]">somos ciclistas.</span>
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-10">
              En 360 Bike Store encontras todo lo que necesitas para rodar.
              Estamos en Carcano 165, con atencion de lunes a sabado.
              Veni a conocernos o llamanos — te asesoramos sin compromiso.
            </p>

            <ul className="space-y-4 mb-10">
              {puntos.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <HiCheckBadge className="w-6 h-6 text-[#dc2626] shrink-0 mt-0.5" />
                  <span className="text-gray-700 font-medium">{p}</span>
                </li>
              ))}
            </ul>

            <a href="#contacto"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-[#0a0a0a] text-white font-black hover:bg-[#dc2626] transition-colors">
              Visitanos →
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
import { motion } from 'framer-motion'
import { HiShoppingBag, HiWrenchScrewdriver, HiTicket } from 'react-icons/hi2'

const services = [
  {
    icon: HiShoppingBag,
    title: 'Venta',
    desc: 'Bicicletas Venzo, Topmega y Firebird con stock permanente. El modelo ideal para cada persona y cada presupuesto.',
    phone: '3541234372',
    label: '354 123-4372',
    cta: 'Consultar stock',
  },
  {
    icon: HiWrenchScrewdriver,
    title: 'Reparacion',
    desc: 'Taller especializado con diagnostico gratuito. Frenos, cambios, pinchazos, ajuste completo y mucho mas.',
    phone: '3541396964',
    label: '3541 396964',
    cta: 'Pedir turno',
    highlight: true,
  },
  {
    icon: HiTicket,
    title: 'Alquiler',
    desc: 'Alquila por horas o dias. Ideal para paseos, conocer la ciudad o probar una bici antes de comprarla.',
    phone: '3541234372',
    label: '354 123-4372',
    cta: 'Consultar',
  },
]

export default function Services() {
  return (
    <section id="servicios" className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="mb-16">
          <span className="text-[#dc2626] text-sm font-black uppercase tracking-widest">Lo que hacemos</span>
          <h2 className="mt-2 text-4xl sm:text-5xl font-black text-[#0a0a0a] leading-tight">
            Todo lo que necesita<br />tu bicicleta
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div key={s.title}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }}
              className={`relative rounded-3xl p-8 flex flex-col ${
                s.highlight ? 'bg-[#dc2626]' : 'bg-[#0a0a0a]'
              }`}>
              <div className={`inline-flex p-3 rounded-2xl mb-6 w-fit ${s.highlight ? 'bg-white/20' : 'bg-white/10'}`}>
                <s.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-black text-white mb-3">{s.title}</h3>
              <p className={`text-sm leading-relaxed flex-1 mb-3 ${s.highlight ? 'text-white/80' : 'text-gray-400'}`}>
                {s.desc}
              </p>
              <p className={`text-sm font-bold mb-6 ${s.highlight ? 'text-white/90' : 'text-gray-300'}`}>
                Tel: {s.label}
              </p>
              <a href={`tel:${s.phone}`}
                className={`inline-flex items-center justify-center py-3 px-6 rounded-2xl font-bold text-sm transition-all ${
                  s.highlight
                    ? 'bg-white text-[#dc2626] hover:bg-gray-100'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}>
                {s.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
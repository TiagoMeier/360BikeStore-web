import { useState } from 'react'
import { motion } from 'framer-motion'
import { HiMapPin, HiPhone, HiClock, HiPaperAirplane } from 'react-icons/hi2'
import { FaWhatsapp, FaInstagram } from 'react-icons/fa'

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', service: '', message: '' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => { setLoading(false); setSent(true) }, 1000)
  }

  return (
    <section id="contacto" className="py-28 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="mb-16">
          <span className="text-[#dc2626] text-sm font-black uppercase tracking-widest">Contacto</span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-black text-white leading-tight">
            Estamos para<br />ayudarte
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="space-y-4">
            {[
              { icon: HiMapPin, label: 'Donde estamos', value: 'Carcano 165', sub: 'Veni a conocer el local' },
              { icon: HiPhone, label: 'Ventas', value: '354 123-4372', sub: 'Preguntas y disponibilidad', tel: '3541234372' },
              { icon: HiPhone, label: 'Taller y reparaciones', value: '3541 396964', sub: 'Turnos y presupuestos', tel: '3541396964' },
              { icon: HiClock, label: 'Horario', value: 'Lun a Vie 9:00 - 19:00', sub: 'Sabado 9:00 - 14:00' },
            ].map((item) => (
              <a key={item.label}
                href={item.tel ? `tel:${item.tel}` : undefined}
                className={`flex items-start gap-4 p-5 rounded-2xl bg-white/5 border border-white/10 transition-colors ${item.tel ? 'hover:border-[#dc2626]/40 cursor-pointer' : ''}`}>
                <div className="w-11 h-11 rounded-xl bg-[#dc2626] flex items-center justify-center shrink-0">
                  <item.icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-0.5">{item.label}</div>
                  <div className="text-white font-black">{item.value}</div>
                  <div className="text-gray-500 text-sm">{item.sub}</div>
                </div>
              </a>
            ))}

            <a href="https://wa.me/543541396964?text=Hola%20360%20Bike%20Store,%20quiero%20hacer%20una%20consulta"
              target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 p-4 rounded-2xl bg-[#25D366] text-white font-black hover:bg-[#128C7E] transition-colors">
              <FaWhatsapp className="w-6 h-6" /> Escribinos por WhatsApp
            </a>

            <a href="https://instagram.com/bicicleteria360bikestore"
              target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 p-4 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 text-white font-black hover:opacity-90 transition-opacity">
              <FaInstagram className="w-6 h-6" /> @bicicleteria360bikestore
            </a>
          </motion.div>

          <motion.form initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl p-8 space-y-5">
            {sent ? (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                className="text-center py-14">
                <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                  <HiPaperAirplane className="w-9 h-9 text-green-600" />
                </div>
                <h3 className="text-2xl font-black text-[#0a0a0a] mb-2">Mensaje enviado!</h3>
                <p className="text-gray-400">Te respondemos a la brevedad. Gracias!</p>
              </motion.div>
            ) : (
              <>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Tu nombre *</label>
                  <input type="text" required value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-2xl border border-gray-200 focus:border-[#dc2626] focus:ring-2 focus:ring-[#dc2626]/10 outline-none transition text-sm"
                    placeholder="Juan Garcia" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Telefono / WhatsApp *</label>
                  <input type="tel" required value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-2xl border border-gray-200 focus:border-[#dc2626] focus:ring-2 focus:ring-[#dc2626]/10 outline-none transition text-sm"
                    placeholder="354 123-4567" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Me interesa</label>
                  <select value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-2xl border border-gray-200 focus:border-[#dc2626] focus:ring-2 focus:ring-[#dc2626]/10 outline-none transition bg-white text-sm">
                    <option value="">Selecciona una opcion...</option>
                    <option value="compra">Comprar una bicicleta</option>
                    <option value="reparacion">Reparar mi bici</option>
                    <option value="alquiler">Alquilar una bici</option>
                    <option value="precio">Consultar precio</option>
                    <option value="otro">Otro</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Mensaje</label>
                  <textarea rows={4} value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-2xl border border-gray-200 focus:border-[#dc2626] focus:ring-2 focus:ring-[#dc2626]/10 outline-none transition resize-none text-sm"
                    placeholder="Contanos en que podemos ayudarte..." />
                </div>
                <button type="submit" disabled={loading}
                  className="w-full py-4 rounded-2xl bg-[#dc2626] text-white font-black text-lg hover:bg-[#b91c1c] transition-colors disabled:opacity-60 shadow-xl shadow-red-500/20">
                  {loading ? 'Enviando...' : 'Enviar consulta'}
                </button>
              </>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  )
}
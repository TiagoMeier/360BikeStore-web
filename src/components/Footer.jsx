import { FaInstagram, FaWhatsapp } from 'react-icons/fa'
import { HiMapPin, HiPhone } from 'react-icons/hi2'

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-white/10">
          <div>
            <div className="text-2xl font-black mb-3">
              <span className="text-[#dc2626]">360</span>
              <span className="text-white"> BIKE STORE</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Venta, reparacion y alquiler de bicicletas.<br />
              Marcas Venzo, Topmega y Firebird.
            </p>
          </div>
          <div>
            <h4 className="text-white font-black mb-4 text-sm uppercase tracking-wider">Contacto</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-400 text-sm">
                <HiMapPin className="w-4 h-4 text-[#dc2626] shrink-0" /> Carcano 165
              </li>
              <li className="flex items-center gap-2 text-gray-400 text-sm">
                <HiPhone className="w-4 h-4 text-[#dc2626] shrink-0" /> 354 123-4372 (Ventas)
              </li>
              <li className="flex items-center gap-2 text-gray-400 text-sm">
                <HiPhone className="w-4 h-4 text-[#dc2626] shrink-0" /> 3541 396964 (Taller)
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-black mb-4 text-sm uppercase tracking-wider">Seguinos</h4>
            <div className="flex gap-3">
              <a href="https://instagram.com/bicicleteria360bikestore" target="_blank" rel="noopener noreferrer"
                className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center text-gray-400 hover:bg-pink-500 hover:text-white transition-all">
                <FaInstagram className="w-5 h-5" />
              </a>
              <a href="https://wa.me/543541396964" target="_blank" rel="noopener noreferrer"
                className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center text-gray-400 hover:bg-[#25D366] hover:text-white transition-all">
                <FaWhatsapp className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-gray-600 text-sm">© 2024 360 Bike Store. Todos los derechos reservados.</p>
          <p className="text-gray-700 text-sm">Carcano 165</p>
        </div>
      </div>
    </footer>
  )
}
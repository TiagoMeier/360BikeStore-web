import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiBars3, HiXMark } from 'react-icons/hi2'

const links = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Bicicletas', href: '#bicicletas' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
      scrolled ? 'bg-white/95 backdrop-blur-xl shadow-sm border-b border-gray-100' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between h-20">
        <a href="#inicio" className="flex items-center gap-1">
          <span className="text-2xl font-black text-[#dc2626]">360</span>
          <span className={`text-xl font-black transition-colors duration-300 ${scrolled ? 'text-[#0a0a0a]' : 'text-white'}`}>
            BIKE STORE
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <a key={l.href} href={l.href}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
                scrolled ? 'text-gray-700 hover:text-[#dc2626] hover:bg-red-50' : 'text-white/90 hover:text-white hover:bg-white/10'
              }`}>
              {l.label}
            </a>
          ))}
        </nav>

        <a href="#contacto"
          className="hidden md:inline-flex px-5 py-2.5 rounded-xl bg-[#dc2626] text-white text-sm font-bold hover:bg-[#b91c1c] transition-colors shadow-lg shadow-red-500/20">
          Consultar ahora
        </a>

        <button onClick={() => setOpen(!open)}
          className={`md:hidden p-2 ${scrolled ? 'text-gray-800' : 'text-white'}`}>
          {open ? <HiXMark className="w-6 h-6" /> : <HiBars3 className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            className="md:hidden bg-white/98 backdrop-blur-xl border-t border-gray-100 shadow-xl">
            <div className="max-w-7xl mx-auto px-5 py-4 flex flex-col gap-1">
              {links.map((l) => (
                <a key={l.href} href={l.href} onClick={() => setOpen(false)}
                  className="px-4 py-3 rounded-xl text-gray-800 font-semibold hover:bg-red-50 hover:text-[#dc2626] transition-colors">
                  {l.label}
                </a>
              ))}
              <a href="#contacto" onClick={() => setOpen(false)}
                className="mt-2 py-3 rounded-xl bg-[#dc2626] text-white font-bold text-center">
                Consultar ahora
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
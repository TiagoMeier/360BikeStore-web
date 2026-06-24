import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import { HiXMark } from 'react-icons/hi2'

export default function FloatingWhatsApp() {
  const [show, setShow] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 2500)
    return () => clearTimeout(t)
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, scale: 0.85, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.85, y: 10 }}
                className="bg-white rounded-3xl shadow-2xl w-72 border border-gray-100 overflow-hidden">
                <div className="bg-[#25D366] p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                    <FaWhatsapp className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-white font-black text-sm">360 Bike Store</div>
                    <div className="text-white/75 text-xs">Respondemos rapido</div>
                  </div>
                </div>
                <div className="p-5">
                  <div className="bg-gray-50 rounded-2xl rounded-tl-sm p-4 mb-4">
                    <p className="text-gray-700 text-sm leading-relaxed">
                      Hola! En que te puedo ayudar? Consultas de venta, reparacion o alquiler.
                    </p>
                  </div>
                  <a href="https://wa.me/543541396964?text=Hola%20360%20Bike%20Store!"
                    target="_blank" rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-2xl bg-[#25D366] text-white font-black text-sm hover:bg-[#128C7E] transition-colors">
                    <FaWhatsapp className="w-5 h-5" /> Iniciar chat
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.button
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setOpen(!open)}
            className="relative w-16 h-16 rounded-full bg-[#25D366] text-white shadow-2xl shadow-green-500/40 flex items-center justify-center">
            {!open && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#dc2626] text-white text-xs font-black flex items-center justify-center animate-bounce">
                1
              </span>
            )}
            <AnimatePresence mode="wait">
              {open
                ? <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}><HiXMark className="w-7 h-7" /></motion.div>
                : <motion.div key="wa" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}><FaWhatsapp className="w-8 h-8" /></motion.div>
              }
            </AnimatePresence>
          </motion.button>
        </div>
      )}
    </AnimatePresence>
  )
}
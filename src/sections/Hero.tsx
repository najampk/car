import React, { useMemo } from 'react'
import { motion } from 'framer-motion'
import { Search, SlidersHorizontal, MapPinned, Mic } from 'lucide-react'

const images = ['home-1.jpg','home-2.jpg','home-3.jpg','home-4.jpg','home-5.jpg','home-7.jpg','home-8.jpg']

export default function Hero() {
  const randomHero = useMemo(() => images[Math.floor(Math.random()*images.length)], [])
  return (
    <section
      className="relative flex h-[700px] items-center justify-center bg-center bg-cover bg-fixed"
      style={{ backgroundImage: `url(/images/homeheader/${randomHero})` }}
    >
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-blue-900/30 to-purple-900/30" />

      <div className="relative z-20 w-full px-5 pt-16 sm:w-8/12 lg:w-6/12 sm:px-0">
        <div className="text-center text-white">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl lg:text-6xl font-bold bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent"
          >
            Accelerating the Future
          </motion.h1>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="mt-4 text-2xl lg:text-3xl font-light text-blue-100"
          >
            Italy's Comprehensive Cars Marketplace
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="mt-4 text-lg text-gray-200 max-w-2xl mx-auto"
          >
            Discover premium vehicles from trusted dealers across Italy. Your perfect car awaits.
          </motion.p>
        </div>

        <motion.div 
          className="mt-8 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
        >
          <div className="inline-flex overflow-hidden rounded-full bg-white/10 backdrop-blur-md ring-1 ring-white/30 shadow-lg">
            <a className="px-8 py-3 text-white bg-gradient-to-r from-blue-600 to-purple-600 font-semibold transition-all duration-300 hover:from-blue-700 hover:to-purple-700">Cars</a>
            <a className="px-8 py-3 text-white/80 hover:text-white hover:bg-white/10 transition-all duration-300">Spareparts</a>
          </div>
        </motion.div>

        <motion.div 
          className="relative mt-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
        >
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-6 w-6 text-gray-400" />
          <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
            <motion.button 
              className="hidden sm:inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/90 hover:bg-white transition-all duration-300 shadow-lg hover:shadow-xl" 
              title="Advanced Search"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <SlidersHorizontal className="h-5 w-5 text-gray-700" />
            </motion.button>
            <motion.button 
              className="hidden sm:inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/90 hover:bg-white transition-all duration-300 shadow-lg hover:shadow-xl" 
              title="Cars near me"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <MapPinned className="h-5 w-5 text-gray-700" />
            </motion.button>
            <motion.button 
              className="hidden sm:inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/90 hover:bg-white transition-all duration-300 shadow-lg hover:shadow-xl" 
              title="Voice Search"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Mic className="h-5 w-5 text-gray-700" />
            </motion.button>
          </div>
          <input className="w-full rounded-2xl border-0 bg-white/95 backdrop-blur-md px-6 py-4 pl-14 pr-48 text-lg shadow-2xl outline-none focus:ring-4 focus:ring-blue-500/50 placeholder:text-slate-500" placeholder="Search by make, model or body type / Keyword" />
        </motion.div>

        <motion.div 
          className="mt-8 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0, ease: "easeOut" }}
        >
          <p className="font-bold text-white text-lg mb-6">— OR —</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <motion.button 
              className="btn bg-white/90 hover:bg-white text-slate-700 w-[140px] shadow-lg hover:shadow-xl transition-all duration-300"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              Make / Model
            </motion.button>
            <motion.button 
              className="btn bg-white/90 hover:bg-white text-slate-700 shadow-lg hover:shadow-xl transition-all duration-300"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              Body Type
            </motion.button>
            <motion.button 
              className="btn bg-white/90 hover:bg-white text-slate-700 shadow-lg hover:shadow-xl transition-all duration-300"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              Life Style
            </motion.button>
            <motion.button 
              className="btn bg-white/90 hover:bg-white text-slate-700 shadow-lg hover:shadow-xl transition-all duration-300"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              Price Range
            </motion.button>
            <motion.button 
              className="btn bg-white/90 hover:bg-white text-slate-700 shadow-lg hover:shadow-xl transition-all duration-300"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              City
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
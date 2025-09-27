import React, { useMemo } from 'react'
import { motion } from 'framer-motion'
import { Search, SlidersHorizontal, MapPinned, Mic } from 'lucide-react'

const images = ['home-1.jpg','home-2.jpg','home-3.jpg','home-4.jpg','home-5.jpg','home-7.jpg','home-8.jpg']

export default function Hero() {
  const randomHero = useMemo(() => images[Math.floor(Math.random()*images.length)], [])
  return (
    <section
      className="relative flex h-[600px] items-center justify-center bg-center bg-cover"
      style={{ backgroundImage: `url(/images/homeheader/${randomHero})` }}
    >
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-stone-900 via-transparent" />
      <div className="absolute inset-0 z-0 bg-stone-700/40" />

      <div className="relative z-20 w-full px-5 pt-16 sm:w-6/12 sm:px-0">
        <div className="text-center text-white">
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .5 }}
            className="text-4xl font-bold"
          >
            Accelerating the Future
          </motion.h1>
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .6, delay: .1 }}
            className="mt-2 text-2xl"
          >
            Italy’s Comprehensive Cars Marketplace
          </motion.h2>
        </div>

        <div className="mt-4 text-center">
          <div className="inline-flex overflow-hidden rounded-full bg-white/10 backdrop-blur ring-1 ring-white/30">
            <a className="px-6 py-2 text-white bg-black/20 font-semibold">Cars</a>
            <a className="px-6 py-2 text-white/80 hover:text-white">Spareparts</a>
          </div>
        </div>

        <div className="relative mt-5">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-6 w-6 text-gray-400" />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
            <button className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-md bg-white/80 hover:bg-white transition" title="Advanced Search">
              <SlidersHorizontal className="h-5 w-5" />
            </button>
            <button className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-md bg-white/80 hover:bg-white transition" title="Cars near me">
              <MapPinned className="h-5 w-5" />
            </button>
            <button className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-md bg-white/80 hover:bg-white transition" title="Voice Search">
              <Mic className="h-5 w-5" />
            </button>
          </div>
          <input className="input pl-12 placeholder:text-slate-500" placeholder="Search by make, model or body type / Keyword" />
        </div>

        <div className="mt-4 text-center">
          <p className="font-bold text-white text-lg">— OR —</p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <button className="btn bg-white hover:bg-slate-50 text-slate-700 w-[140px]">Make / Model</button>
            <button className="btn bg-white hover:bg-slate-50 text-slate-700">Body Type</button>
            <button className="btn bg-white hover:bg-slate-50 text-slate-700">Life Style</button>
            <button className="btn bg-white hover:bg-slate-50 text-slate-700">Price Range</button>
            <button className="btn bg-white hover:bg-slate-50 text-slate-700">City</button>
          </div>
        </div>
      </div>
    </section>
  )
}
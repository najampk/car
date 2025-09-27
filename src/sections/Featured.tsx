import React from 'react'
import { motion } from 'framer-motion'
import { Heart, Share2, ChevronLeft, ChevronRight, MapPin, ChevronRight as Cr } from 'lucide-react'

type Car = {
  title: string
  img: string
  price: string
  location: string
  km: number
  hp: number
}

const cars: Car[] = [
  { title: 'Toyota Corolla 2019', img: '/images/cars/b.png', price: '€ 18,500', location: 'Milan, IT', km: 42000, hp: 150 },
  { title: 'Toyota Corolla 2019', img: '/images/cars/b.png', price: '€ 18,500', location: 'Rome, IT', km: 42000, hp: 150 },
  { title: 'Toyota Corolla 2019', img: '/images/cars/b.png', price: '€ 18,500', location: 'Turin, IT', km: 42000, hp: 150 },
  { title: 'Toyota Corolla 2019', img: '/images/cars/b.png', price: '€ 18,500', location: 'Naples, IT', km: 42000, hp: 150 }
]

export default function Featured() {
  return (
    <section className="py-16 bg-gradient-to-b from-white to-gray-50">
      <div className="mx-auto max-w-7xl px-4">
        <motion.div 
          className="mx-auto mb-12 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-slate-800 mb-4">Featured Used Cars</h2>
          <p className="text-lg text-slate-600 mb-6">List of featured cars curated by Baig Autos in Italy</p>
          <motion.a 
            href="#" 
            className="inline-flex items-center text-lg text-slate-600 hover:text-blue-600 transition-colors duration-300"
            whileHover={{ x: 5 }}
          >
            View all <span className="px-2 text-blue-600 font-bold">35</span> featured cars
            <Cr className="ml-2 h-5 w-5" />
          </motion.a>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {cars.map((c, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="card hover:shadow-2xl transition-all duration-500 group overflow-hidden"
            >
              <div className="relative overflow-hidden">
                <div className="absolute top-4 left-4 z-20 bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                  Featured
                </div>
                
                <motion.button 
                  className="absolute right-4 top-4 z-20 rounded-full bg-white/90 backdrop-blur-sm p-3 text-slate-700 hover:bg-white hover:text-red-500 transition-all duration-300 shadow-lg" 
                  title="Save"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Heart className="h-5 w-5" />
                </motion.button>
                
                <motion.button 
                  className="absolute right-4 top-16 z-20 rounded-full bg-white/90 backdrop-blur-sm p-3 text-slate-700 opacity-0 group-hover:opacity-100 hover:bg-white hover:text-blue-500 transition-all duration-300 shadow-lg" 
                  title="Share"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Share2 className="h-5 w-5" />
                </motion.button>
                
                <motion.button 
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-20 rounded-full bg-white/90 backdrop-blur-sm p-3 text-slate-700 opacity-0 group-hover:opacity-100 hover:bg-white transition-all duration-300 shadow-lg" 
                  title="Previous"
                  whileHover={{ scale: 1.1, x: -2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <ChevronLeft className="h-5 w-5" />
                </motion.button>
                
                <motion.button 
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-20 rounded-full bg-white/90 backdrop-blur-sm p-3 text-slate-700 opacity-0 group-hover:opacity-100 hover:bg-white transition-all duration-300 shadow-lg" 
                  title="Next"
                  whileHover={{ scale: 1.1, x: 2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <ChevronRight className="h-5 w-5" />
                </motion.button>

                <img src={c.img} className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500" alt={c.title} loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              <div className="p-6">
                <ul className="space-y-3">
                  <li>
                    <h3 className="cursor-pointer text-xl font-bold text-slate-800 hover:text-blue-600 transition-colors duration-300">{c.title}</h3>
                  </li>
                  <li className="flex items-center justify-between">
                    <div className="text-2xl font-bold text-green-600">
                      {c.price}
                    </div>
                    <div className="text-sm text-slate-500 flex items-center">
                      <MapPin className="mr-1 h-4 w-4 text-slate-400" />
                      {c.location}
                    </div>
                  </li>
                  <li className="text-slate-600 flex items-center justify-between">
                    <span className="bg-gray-100 px-3 py-1 rounded-full text-sm font-medium">{c.km.toLocaleString()} km</span>
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">{c.hp} hp</span>
                  </li>
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
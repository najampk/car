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
    <section className="py-10">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mx-auto mb-6 text-center">
          <h2 className="text-2xl font-bold text-slate-800">Featured Used Cars</h2>
          <p className="text-slate-500">List of featured cars curated by Baig Autos in Italy</p>
          <a href="#" className="mt-2 inline-flex items-center text-lg text-slate-400 hover:text-red-600">
            View all <span className="px-1 text-red-600">35</span> featured cars
            <Cr className="ml-1 h-5 w-5" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-4">
          {cars.map((c, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: .25, delay: idx * 0.05 }}
              className="card"
            >
              <div className="relative group">
                <div className="badge">Featured</div>
                <button className="absolute right-3 top-3 rounded-full bg-white/90 p-2 text-slate-700 hover:bg-white" title="Save">
                  <Heart className="h-5 w-5" />
                </button>
                <button className="absolute right-3 top-12 rounded-full bg-white/90 p-2 text-slate-700 opacity-0 transition group-hover:opacity-100 hover:bg-white" title="Share">
                  <Share2 className="h-5 w-5" />
                </button>
                <button className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-slate-700 opacity-0 transition group-hover:opacity-100 hover:bg-white" title="Prev">
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-slate-700 opacity-0 transition group-hover:opacity-100 hover:bg-white" title="Next">
                  <ChevronRight className="h-5 w-5" />
                </button>

                <img src={c.img} className="w-full object-cover" alt={c.title} />
              </div>

              <div className="p-4">
                <ul className="space-y-1">
                  <li>
                    <h3 className="cursor-pointer text-lg font-bold text-slate-800 hover:text-brandIndigo">{c.title}</h3>
                  </li>
                  <li className="flex items-center justify-between">
                    <div className="text-xl font-semibold">
                      {c.price}
                    </div>
                    <div className="text-sm text-slate-500">
                      <MapPin className="mr-1 inline h-4 w-4 text-slate-400" />
                      {c.location}
                    </div>
                  </li>
                  <li className="text-slate-600">
                    <span className="mr-3">{c.km.toLocaleString()} km</span>
                    <span>{c.hp} hp</span>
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
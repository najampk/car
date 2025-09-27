import React from 'react'
import { motion } from 'framer-motion'

const lifestyle = [
  { label: 'Electric', img: '/images/life-styles/electric.jpg', count: 12 },
  { label: 'Luxury', img: '/images/life-styles/luxury.jpg', count: 120 },
  { label: 'Economy', img: '/images/life-styles/economy.jpg', count: 10 },
  { label: 'Family', img: '/images/life-styles/family.jpg', count: 25 },
  { label: 'Sport', img: '/images/life-styles/sport.jpg', count: 5 },
  { label: 'Supercars', img: '/images/life-styles/supercars.jpg', count: 23 },
  { label: 'Adventure', img: '/images/life-styles/adventure.jpg', count: 15 },
  { label: 'Utility', img: '/images/life-styles/nnew.jpg', count: 8 },
  { label: 'Nearly New', img: '/images/life-styles/city.jpg', count: 16 },
  { label: 'City', img: '/images/life-styles/nnew.jpg', count: 18 },
]

const bodyTypes = [
  { label: 'Sedans', img: '/images/body-types/sedan-1.jpg', count: 120 },
  { label: 'Coupes', img: '/images/body-types/sedan-1.jpg', count: 120 },
  { label: 'Wagons', img: '/images/body-types/wagon-1.jpg', count: 72 },
  { label: 'Convertibles', img: '/images/body-types/convertible-1.jpg', count: 12 },
  { label: 'Trucks', img: '/images/body-types/truck-1.jpg', count: 10 },
  { label: 'SUVs', img: '/images/body-types/suv-1.jpg', count: 45 },
  { label: 'Minivans', img: '/images/body-types/minivan-1.jpg', count: 33 },
  { label: 'Crossovers', img: '/images/body-types/crossover-1.jpg', count: 20 },
]

const popularBrands = [
  { label: 'TOYOTA', img: '/images/brands/cars.me-toyota.png', count: 200 },
  { label: 'HONDA', img: '/images/brands/cars.me-honda.png', count: 120 },
  { label: 'SUZUKI', img: '/images/brands/cars.me-suzuki.png', count: 40 },
  { label: 'BENTLEY', img: '/images/brands/cars.me-bentley.png', count: 35 },
  { label: 'ALFA ROMEO', img: '/images/brands/cars.me-alfa-romeo.png', count: 5 },
  { label: 'ASTON MARTIN', img: '/images/brands/cars.me-aston-martin.png', count: 20 },
  { label: 'AUDI', img: '/images/brands/cars.me-audi.png', count: 33 },
  { label: 'BMW', img: '/images/brands/cars.me-bmw.png', count: 80 },
  { label: 'BUICK', img: '/images/brands/cars.me-buick.png', count: 10 },
  { label: 'CADILLAC', img: '/images/brands/cars.me-cadillac.png', count: 12 }
]

function SectionHeader({ title, sub }: { title: string, sub: string }) {
  return (
    <div className="mx-auto mb-6 text-center">
      <h2 className="text-2xl font-bold text-slate-800">{title}</h2>
      <p className="text-slate-500">{sub}</p>
    </div>
  )
}

export function LifeStyle() {
  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <SectionHeader title="Life Style" sub="List of trending searches across Italy" />
      </motion.div>
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          {lifestyle.map((i, idx) => (
            <motion.a
              key={idx}
              className="card group text-center hover:shadow-2xl transition-all duration-300 overflow-hidden"
              href="#"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex flex-col">
                <div className="relative overflow-hidden">
                  <img src={i.img} className="h-32 w-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="px-4 py-4">
                  <h4 className="font-bold text-gray-800 group-hover:text-blue-600 transition-colors duration-300">{i.label}</h4>
                  <p className="text-slate-500 font-medium">{String(i.count).padStart(2, '0')} cars</p>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}

export function BodyType() {
  return (
    <section className="py-16 bg-white">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <SectionHeader title="Body Type" sub="List of cars categorised by body type" />
      </motion.div>
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-2 lg:grid-cols-8 text-center gap-4 lg:gap-0 lg:divide-x lg:divide-dashed lg:divide-slate-300">
          {bodyTypes.map((i, idx) => (
            <motion.a
              key={idx}
              href="#"
              className="flex h-40 flex-col items-center justify-center p-4 rounded-lg hover:bg-gradient-to-b hover:from-blue-50 hover:to-purple-50 transition-all duration-300 group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              whileHover={{ y: -4, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="relative">
                <img src={i.img} className="h-16 w-24 object-cover rounded-lg shadow-md group-hover:shadow-xl transition-shadow duration-300" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />
              </div>
              <p className="mt-3 font-bold text-gray-800 group-hover:text-blue-600 transition-colors duration-300">{i.label}</p>
              <span className="text-slate-500 font-medium">{i.count} cars</span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}

export function PopularBrands() {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-100 to-white overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center mb-16"
      >
        <SectionHeader title="Popular Brands" sub="Discover quality used cars, meticulously categorized by leading brands." />
      </motion.div>
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-10 gap-x-4 gap-y-8 lg:gap-x-0 lg:divide-x lg:divide-dashed lg:divide-gray-300">
          {popularBrands.map((i, idx) => (
            <motion.a 
              key={idx} 
              href="#" 
              className="relative flex flex-col items-center justify-center p-6 group rounded-xl transition-all duration-500 ease-out
                         hover:bg-white hover:shadow-xl hover:shadow-blue-100 hover:scale-105
                         focus:outline-none focus:ring-4 focus:ring-blue-300 focus:ring-opacity-75"
              initial={{ opacity: 0, y: 60, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: idx * 0.07, ease: "easeOut" }}
              whileHover={{ y: -8, scale: 1.08, rotate: 2 }}
              whileTap={{ scale: 0.98, rotate: -2 }}
            >
              <div className="relative mb-4">
                <img 
                  src={i.img} 
                  alt={i.label} 
                  className="h-16 w-16 object-contain transition-transform duration-500 ease-out group-hover:scale-125 group-hover:rotate-6"
                  loading="lazy" 
                />
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full blur-sm" />
              </div>
              <p className="text-lg font-extrabold text-gray-900 group-hover:text-blue-700 transition-colors duration-500 mb-1">{i.label}</p>
              <span className="text-sm text-gray-600 font-medium group-hover:text-purple-600 transition-colors duration-500">{i.count} cars</span>
              <div className="absolute inset-0 border-2 border-transparent rounded-xl group-hover:border-blue-400 transition-all duration-500 ease-out" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}

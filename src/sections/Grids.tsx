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
    <section className="py-10">
      <SectionHeader title="Life Style" sub="List of trending searches across Italy" />
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {lifestyle.map((i, idx) => (
            <motion.a
              whileHover={{ y: -2 }}
              key={idx}
              className="card group text-center"
              href="#"
            >
              <div className="flex flex-col">
                <img src={i.img} className="h-28 w-full object-cover" />
                <div className="px-3 py-3">
                  <h4 className="font-semibold">{i.label}</h4>
                  <p className="text-slate-500">{String(i.count).padStart(2, '0')}</p>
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
    <section className="py-10">
      <SectionHeader title="Body Type" sub="List of cars categorised by body type" />
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-2 lg:grid-cols-8 text-center sm:divide-x sm:divide-dashed sm:divide-slate-400">
          {bodyTypes.map((i, idx) => (
            <motion.a
              key={idx}
              href="#"
              className="flex h-36 flex-col items-center justify-center"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: .25, delay: idx * 0.04 }}
            >
              <img src={i.img} className="h-16 w-24 object-cover rounded" />
              <p className="mt-2 font-semibold">{i.label}</p>
              <span className="text-slate-500">{i.count}</span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}

export function PopularBrands() {
  return (
    <section className="py-10">
      <SectionHeader title="Popular Brands" sub="Used cars categorised by brands" />
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-2 lg:grid-cols-10 text-center divide-y divide-x divide-dashed divide-slate-400">
          {popularBrands.map((i, idx) => (
            <a key={idx} href="#" className="px-3 py-5 hover:bg-slate-50">
              <div className="flex flex-col items-center gap-2">
                <img src={i.img} className="h-10 w-10 object-contain" />
                <p className="text-sm font-semibold">{i.label}</p>
                <span className="text-xs text-slate-500">{i.count}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
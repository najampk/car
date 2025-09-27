// Index.tsx — self-contained page with Header, Footer and full content
import React, { useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { motion } from 'framer-motion'
import {
  Menu, Heart, Bell, User, ChevronDown, Search, SlidersHorizontal,
  MapPinned, Mic, ChevronRight, ChevronLeft, Share2, MapPin
} from 'lucide-react'
import '../src/index.css' // Tailwind build from src

const HeroImages = ['home-1.jpg','home-2.jpg','home-3.jpg','home-4.jpg','home-5.jpg','home-7.jpg','home-8.jpg']

function Header({ onToggleMenu }: { onToggleMenu?: () => void }) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 h-[80px] bg-transparent transition-all duration-300 hover:bg-white hover:shadow-xl">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-5">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleMenu}
            className="mr-2 flex h-8 w-8 items-center justify-center xl:hidden text-slate-500"
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6" />
          </button>
          <motion.img initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} src="/images/cars.meb.png" alt="Baig Autos" className="h-8 w-auto cursor-pointer" />
          <nav className="ml-8 hidden items-center divide-x divide-slate-300 text-lg font-normal text-white group-hover:text-slate-800 xl:flex">
            <a className="px-3 hover:text-red-600" href="#">Used Cars</a>
            <a className="px-3 hover:text-red-600" href="#">New Cars</a>
            <a className="px-3 hover:text-red-600" href="#">Dealers</a>
            <a className="px-3 hover:text-red-600" href="#">News & Reviews</a>
            <a className="px-3 hover:text-red-600" href="#">About Us</a>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <a className="hidden sm:inline-flex h-10 items-center justify-center rounded-md px-8 font-semibold text-xl gradient-cta" href="#">Sell Car</a>
          <a className="hidden sm:flex h-20 w-10 items-center justify-center text-white group-hover:text-slate-500" href="#"><Heart className="h-6 w-6" /></a>
          <a className="relative hidden sm:flex h-20 w-10 items-center justify-center text-white group-hover:text-slate-500" href="#">
            <span className="absolute right-2 top-6 h-2 w-2 rounded-full bg-red-500" />
            <Bell className="h-6 w-6" />
          </a>
          <button className="flex h-20 items-center justify-center text-white group-hover:text-slate-700 px-2">
            <User className="h-6 w-6" />
            <ChevronDown className="ml-1 h-4 w-4" />
          </button>
          <div className="hidden sm:flex h-20 w-12 items-center justify-center text-white group-hover:text-slate-800">EUR</div>
        </div>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="mt-24 border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-6 px-5 py-10 sm:grid-cols-3">
        <div>
          <img src="/images/cars.meb.png" alt="Baig Autos" className="mb-3 h-8 w-auto" />
          <p className="text-slate-600">Baig Autos — Italy’s comprehensive cars marketplace.</p>
        </div>
        <div>
          <h4 className="mb-3 font-bold text-slate-800">Explore</h4>
          <ul className="space-y-2 text-slate-600">
            <li><a href="#" className="hover:text-brandIndigo">Used Cars</a></li>
            <li><a href="#" className="hover:text-brandIndigo">New Cars</a></li>
            <li><a href="#" className="hover:text-brandIndigo">Dealers</a></li>
            <li><a href="#" className="hover:text-brandIndigo">Spareparts</a></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 font-bold text-slate-800">Contact</h4>
          <ul className="space-y-2 text-slate-600">
            <li>Italy</li>
            <li>support@baigautos.it</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-200 py-4 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Baig Autos. All rights reserved.
      </div>
    </footer>
  )
}

function Hero() {
  const randomHero = useMemo(() => HeroImages[Math.floor(Math.random()*HeroImages.length)], [])
  return (
    <section className="relative flex h-[600px] items-center justify-center bg-cover bg-center" style={{ backgroundImage: `url(/images/homeheader/${randomHero})` }}>
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-stone-900 via-transparent" />
      <div className="absolute inset-0 z-0 bg-stone-700/40" />
      <div className="relative z-20 w-full px-5 pt-16 sm:w-6/12 sm:px-0">
        <div className="text-center text-white">
          <h1 className="text-4xl font-bold">Accelerating the Future</h1>
          <h2 className="mt-2 text-2xl">Italy’s Comprehensive Cars Marketplace</h2>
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
            <button className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-md bg-white/80 hover:bg-white" title="Advanced Search"><SlidersHorizontal className="h-5 w-5" /></button>
            <button className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-md bg-white/80 hover:bg-white" title="Cars near me"><MapPinned className="h-5 w-5" /></button>
            <button className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-md bg-white/80 hover:bg-white" title="Voice Search"><Mic className="h-5 w-5" /></button>
          </div>
          <input className="input pl-12 placeholder:text-slate-500" placeholder="Search by make, model or body type / Keyword" />
        </div>
      </div>
    </section>
  )
}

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
  { label: 'CADILLAC', img: '/images/brands/cars.me-cadillac.png', count: 12 },
]

function SectionHeader({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="mx-auto mb-6 text-center">
      <h2 className="text-2xl font-bold text-slate-800">{title}</h2>
      <p className="text-slate-500">{sub}</p>
    </div>
  )
}

function LifeStyle() {
  return (
    <section className="py-10">
      <SectionHeader title="Life Style" sub="List of trending searches across Italy" />
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {lifestyle.map((i, idx) => (
            <a key={idx} href="#" className="card group text-center">
              <div className="flex flex-col">
                <img src={i.img} className="h-28 w-full object-cover" />
                <div className="px-3 py-3">
                  <h4 className="font-semibold">{i.label}</h4>
                  <p className="text-slate-500">{String(i.count).padStart(2, '0')}</p>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

function BodyType() {
  return (
    <section className="py-10">
      <SectionHeader title="Body Type" sub="List of cars categorised by body type" />
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-2 text-center sm:divide-x sm:divide-dashed sm:divide-slate-400 lg:grid-cols-8">
          {bodyTypes.map((i, idx) => (
            <a key={idx} href="#" className="flex h-36 flex-col items-center justify-center">
              <img src={i.img} className="h-16 w-24 rounded object-cover" />
              <p className="mt-2 font-semibold">{i.label}</p>
              <span className="text-slate-500">{i.count}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

function PopularBrands() {
  return (
    <section className="py-10">
      <SectionHeader title="Popular Brands" sub="Used cars categorised by brands" />
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-2 divide-y divide-x divide-dashed divide-slate-400 text-center lg:grid-cols-10">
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

type Car = { title: string; img: string; price: string; location: string; km: number; hp: number }
const cars: Car[] = [
  { title: 'Toyota Corolla 2019', img: '/images/cars/b.png', price: '€ 18,500', location: 'Milan, IT', km: 42000, hp: 150 },
  { title: 'Toyota Corolla 2019', img: '/images/cars/b.png', price: '€ 18,500', location: 'Rome, IT', km: 42000, hp: 150 },
  { title: 'Toyota Corolla 2019', img: '/images/cars/b.png', price: '€ 18,500', location: 'Turin, IT', km: 42000, hp: 150 },
  { title: 'Toyota Corolla 2019', img: '/images/cars/b.png', price: '€ 18,500', location: 'Naples, IT', km: 42000, hp: 150 },
]

function Featured() {
  return (
    <section className="py-10">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mx-auto mb-6 text-center">
          <h2 className="text-2xl font-bold text-slate-800">Featured Used Cars</h2>
          <p className="text-slate-500">List of featured cars curated by Baig Autos in Italy</p>
          <a href="#" className="mt-2 inline-flex items-center text-lg text-slate-400 hover:text-red-600">
            View all <span className="px-1 text-red-600">35</span> featured cars
            <ChevronRight className="ml-1 h-5 w-5" />
          </a>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-4">
          {cars.map((c, idx) => (
            <div key={idx} className="card">
              <div className="group relative">
                <div className="badge">Featured</div>
                <button className="absolute right-3 top-3 rounded-full bg-white/90 p-2 text-slate-700 hover:bg-white" title="Save"><Heart className="h-5 w-5" /></button>
                <button className="absolute right-3 top-12 rounded-full bg-white/90 p-2 text-slate-700 opacity-0 transition group-hover:opacity-100 hover:bg-white" title="Share"><Share2 className="h-5 w-5" /></button>
                <button className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-slate-700 opacity-0 transition group-hover:opacity-100 hover:bg-white" title="Prev"><ChevronLeft className="h-5 w-5" /></button>
                <button className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-slate-700 opacity-0 transition group-hover:opacity-100 hover:bg-white" title="Next"><ChevronRight className="h-5 w-5" /></button>
                <img src={c.img} className="w-full object-cover" />
              </div>
              <div className="p-4">
                <ul className="space-y-1">
                  <li><h3 className="cursor-pointer text-lg font-bold text-slate-800 hover:text-brandIndigo">{c.title}</h3></li>
                  <li className="flex items-center justify-between">
                    <div className="text-xl font-semibold">{c.price}</div>
                    <div className="text-sm text-slate-500"><MapPin className="mr-1 inline h-4 w-4 text-slate-400" />{c.location}</div>
                  </li>
                  <li className="text-slate-600"><span className="mr-3">{c.km.toLocaleString()} km</span><span>{c.hp} hp</span></li>
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Page() {
  const [open, setOpen] = useState(false)
  return (
    <div className={open ? 'overflow-hidden' : ''}>
      <Header onToggleMenu={() => setOpen(o => !o)} />
      <main className="pt-[80px]">
        <Hero />
        <LifeStyle />
        <BodyType />
        <PopularBrands />
        <Featured />
      </main>
      <Footer />
    </div>
  )
}

// Mount only if you want this to be the entry:
const el = document.getElementById('root')
if (el) createRoot(el).render(<Page />)

export default Page
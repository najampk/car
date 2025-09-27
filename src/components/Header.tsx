import React from 'react'
import { Menu, Heart, Bell, User, ChevronDown } from 'lucide-react'
import { motion } from 'framer-motion'

type Props = {
  onToggleMenu?: () => void
}

export default function Header({ onToggleMenu }: Props) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 h-[var(--header-height)] bg-white/95 backdrop-blur-md shadow-2xl transition-all duration-500 hover:bg-transparent hover:shadow-none group">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-5">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleMenu}
            className="mr-2 flex h-8 w-8 items-center justify-center xl:hidden text-slate-700 group-hover:text-slate-500 transition-colors"
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6" />
          </button>

          <motion.img
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            src="/images/cars.meb.png"
            alt="Baig Autos Italy"
            className="h-10 w-auto cursor-pointer hover:scale-105 transition-transform duration-300"
          />

          <nav className="ml-8 hidden items-center divide-x divide-slate-300 text-lg font-medium text-slate-800 group-hover:text-white xl:flex">
            <a className="nav-link hover:text-blue-600 transition-colors duration-300" href="#">Used Cars</a>
            <a className="nav-link hover:text-blue-600 transition-colors duration-300" href="#">New Cars</a>
            <a className="nav-link hover:text-blue-600 transition-colors duration-300" href="#">Dealers</a>
            <a className="nav-link hover:text-blue-600 transition-colors duration-300" href="#">News & Reviews</a>
            <a className="nav-link hover:text-blue-600 transition-colors duration-300" href="#">About Us</a>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <motion.a 
            className="btn btn-primary hidden h-10 sm:inline-flex hover:shadow-lg hover:scale-105 transition-all duration-300" 
            href="#"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Sell Car
          </motion.a>

          <a className="hidden h-20 w-10 items-center justify-center text-slate-500 group-hover:text-white hover:text-red-500 sm:flex transition-colors duration-300" href="#" title="Favorites">
            <Heart className="h-6 w-6 hover:scale-110 transition-transform duration-300" />
          </a>

          <a className="relative hidden h-20 w-10 items-center justify-center text-slate-500 group-hover:text-white hover:text-blue-500 sm:flex transition-colors duration-300" href="#" title="Alerts">
            <span className="absolute right-2 top-6 h-2 w-2 rounded-full bg-red-500 animate-pulse" />
            <Bell className="h-6 w-6 hover:scale-110 transition-transform duration-300" />
          </a>

          <div className="relative">
            <button className="flex h-20 items-center justify-center text-slate-700 group-hover:text-white hover:text-blue-600 px-2 transition-colors duration-300" title="My Account">
              <User className="h-6 w-6 hover:scale-110 transition-transform duration-300" />
              <ChevronDown className="ml-1 h-4 w-4" />
            </button>
          </div>

          <div className="hidden items-center justify-center h-20 w-12 sm:flex text-slate-800 group-hover:text-white font-semibold">
            EUR
          </div>
        </div>
      </div>
    </header>
  )
}
import React from 'react'
import { Menu, Heart, Bell, User, ChevronDown } from 'lucide-react'
import { motion } from 'framer-motion'

type Props = {
  onToggleMenu?: () => void
}

export default function Header({ onToggleMenu }: Props) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 h-[var(--header-height)] bg-transparent transition-all duration-300 hover:bg-white hover:shadow-xl">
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

          <motion.img
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            src="/images/cars.meb.png"
            alt="Baig Autos"
            className="h-8 w-auto cursor-pointer"
          />

          <nav className="ml-8 hidden items-center divide-x divide-slate-300 text-lg font-normal text-white group-hover:text-slate-800 xl:flex">
            <a className="nav-link" href="#">Used Cars</a>
            <a className="nav-link" href="#">New Cars</a>
            <a className="nav-link" href="#">Dealers</a>
            <a className="nav-link" href="#">News & Reviews</a>
            <a className="nav-link" href="#">About Us</a>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <a className="btn btn-primary hidden h-10 sm:inline-flex" href="#">
            Sell Car
          </a>

          <a className="hidden h-20 w-10 items-center justify-center text-white group-hover:text-slate-500 sm:flex" href="#" title="Favorites">
            <Heart className="h-6 w-6" />
          </a>

          <a className="relative hidden h-20 w-10 items-center justify-center text-white group-hover:text-slate-500 sm:flex" href="#" title="Alerts">
            <span className="absolute right-2 top-6 h-2 w-2 rounded-full bg-red-500" />
            <Bell className="h-6 w-6" />
          </a>

          <div className="relative">
            <button className="flex h-20 items-center justify-center text-white group-hover:text-slate-700 px-2" title="My Account">
              <User className="h-6 w-6" />
              <ChevronDown className="ml-1 h-4 w-4" />
            </button>
          </div>

          <div className="hidden items-center justify-center h-20 w-12 sm:flex text-white group-hover:text-slate-800">
            EUR
          </div>
        </div>
      </div>
    </header>
  )
}
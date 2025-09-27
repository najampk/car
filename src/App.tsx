import React, { useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import { LifeStyle, BodyType, PopularBrands } from './sections/Grids'
import Featured from './sections/Featured'

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <div className={menuOpen ? 'overflow-hidden' : ''}>
      <Header onToggleMenu={() => setMenuOpen(m => !m)} />
      <main className="pt-[var(--header-height)]">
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
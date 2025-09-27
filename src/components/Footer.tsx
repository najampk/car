import React from 'react'

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-5 py-10 grid gap-6 sm:grid-cols-3">
        <div>
          <img src="/images/cars.meb.png" alt="Baig Autos" className="h-8 w-auto mb-3" />
          <p className="text-slate-600">
            Baig Autos — Italy’s comprehensive cars marketplace. Find, sell and explore cars with confidence.
          </p>
        </div>
        <div>
          <h4 className="font-bold text-slate-800 mb-3">Explore</h4>
          <ul className="space-y-2 text-slate-600">
            <li><a href="#" className="hover:text-brandIndigo">Used Cars</a></li>
            <li><a href="#" className="hover:text-brandIndigo">New Cars</a></li>
            <li><a href="#" className="hover:text-brandIndigo">Dealers</a></li>
            <li><a href="#" className="hover:text-brandIndigo">Spareparts</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-slate-800 mb-3">Contact</h4>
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
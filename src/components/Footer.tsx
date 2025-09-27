import React from 'react'

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-slate-200 bg-gradient-to-b from-gray-50 to-white">
      <div className="mx-auto max-w-7xl px-5 py-12 grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        <div className="col-span-1 sm:col-span-2 lg:col-span-1">
          <img src="/images/cars.meb.png" alt="Baig Autos Italy" className="h-10 w-auto mb-4 hover:scale-105 transition-transform duration-300" />
          <p className="text-slate-600 leading-relaxed max-w-sm">
            Baig Autos — Italy's comprehensive cars marketplace. Find, sell and explore premium vehicles with confidence and trust.
          </p>
          <div className="mt-6 flex space-x-4">
            <a href="#" className="text-slate-400 hover:text-blue-600 transition-colors duration-300">
              <span className="sr-only">Facebook</span>
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/>
              </svg>
            </a>
            <a href="#" className="text-slate-400 hover:text-blue-600 transition-colors duration-300">
              <span className="sr-only">Instagram</span>
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987s11.987-5.367 11.987-11.987C24.014 5.367 18.647.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297C4.198 14.895 3.708 13.744 3.708 12.447s.49-2.448 1.297-3.323c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.807.875 1.297 2.026 1.297 3.323s-.49 2.448-1.297 3.323c-.875.807-2.026 1.297-3.323 1.297z"/>
              </svg>
            </a>
            <a href="#" className="text-slate-400 hover:text-blue-600 transition-colors duration-300">
              <span className="sr-only">Twitter</span>
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"/>
              </svg>
            </a>
          </div>
        </div>
        
        <div>
          <h4 className="font-bold text-slate-800 mb-4 text-lg">Explore</h4>
          <ul className="space-y-3 text-slate-600">
            <li><a href="#" className="hover:text-blue-600 transition-colors duration-300 flex items-center group">
              <span className="group-hover:translate-x-1 transition-transform duration-300">Used Cars</span>
            </a></li>
            <li><a href="#" className="hover:text-blue-600 transition-colors duration-300 flex items-center group">
              <span className="group-hover:translate-x-1 transition-transform duration-300">New Cars</span>
            </a></li>
            <li><a href="#" className="hover:text-blue-600 transition-colors duration-300 flex items-center group">
              <span className="group-hover:translate-x-1 transition-transform duration-300">Dealers</span>
            </a></li>
            <li><a href="#" className="hover:text-blue-600 transition-colors duration-300 flex items-center group">
              <span className="group-hover:translate-x-1 transition-transform duration-300">Spareparts</span>
            </a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-bold text-slate-800 mb-4 text-lg">Contact</h4>
          <ul className="space-y-3 text-slate-600">
            <li className="flex items-center">
              <svg className="h-5 w-5 mr-2 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Italy
            </li>
            <li className="flex items-center">
              <svg className="h-5 w-5 mr-2 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <a href="mailto:support@baigautos.it" className="hover:text-blue-600 transition-colors duration-300">
                support@baigautos.it
              </a>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="border-t border-slate-200 py-6 text-center">
        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} Baig Autos Italy. All rights reserved. | 
          <a href="#" className="hover:text-blue-600 transition-colors duration-300 ml-1">Privacy Policy</a> | 
          <a href="#" className="hover:text-blue-600 transition-colors duration-300 ml-1">Terms of Service</a>
        </p>
      </div>
    </footer>
  )
}
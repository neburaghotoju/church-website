import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-brand-blue text-brand-white pt-16 pb-8 border-t-4 border-brand-gold">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h3 className="text-xl font-bold mb-4 text-brand-gold tracking-tight">Divine Grace Global Ministry</h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              Raising Kingdom Ambassadors. We are a family of believers committed to worship, fellowship, and spreading the Gospel to all nations.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4 text-brand-gold tracking-tight">Quick Links</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><Link href="/about" className="hover:text-brand-white hover:translate-x-1 inline-block transition-all">About Us</Link></li>
              <li><Link href="/sermons" className="hover:text-brand-white hover:translate-x-1 inline-block transition-all">Sermons</Link></li>
              <li><Link href="/events" className="hover:text-brand-white hover:translate-x-1 inline-block transition-all">Upcoming Events</Link></li>
              <li><Link href="/give" className="hover:text-brand-white hover:translate-x-1 inline-block transition-all">Give Online</Link></li>
              <li><Link href="/visitor" className="text-brand-gold font-semibold hover:text-white hover:translate-x-1 inline-block transition-all">🎉 Are you a new visitor?</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4 text-brand-gold tracking-tight">Contact Info</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-start">
                <span className="mr-2 mt-0.5">📍</span>
                <span>123 Kingdom Avenue, Ikeja, Lagos, Nigeria</span>
              </li>
              <li className="flex items-center">
                <span className="mr-2">📞</span>
                <a href="tel:+2348000000000" className="hover:text-brand-white transition-colors">+234 (0) 800 000 0000</a>
              </li>
              <li className="flex items-center">
                <span className="mr-2">✉️</span>
                <a href="mailto:info@divinegraceglobal.org" className="hover:text-brand-white transition-colors">info@divinegraceglobal.org</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-white/20 text-center flex flex-col items-center">
            <p className="text-sm text-gray-400">
              &copy; {new Date().getFullYear()} Divine Grace Global Ministry. All rights reserved.
            </p>
            <p className="text-xs text-brand-gold/50 mt-2">
              Website designed intentionally with faith and excellence.
            </p>
        </div>
      </div>
    </footer>
  );
}

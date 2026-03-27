"use client";
import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Sermons", href: "/sermons" },
  { name: "Events", href: "/events" },
  { name: "Give", href: "/give" },
  { name: "Contact", href: "/contact" },
  { name: "New Visitor", href: "/visitor" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="bg-brand-white text-brand-blue sticky top-0 z-50 shadow-md">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 border-b-2 border-brand-gold h-20 flex items-center justify-between" aria-label="Global">
        <div className="flex lg:flex-1 font-bold text-2xl tracking-tighter text-brand-blue">
          <Link href="/" className="-m-1.5 p-1.5 flex items-center space-x-2">
            <div className="w-10 h-10 bg-brand-gold rounded-full flex items-center justify-center text-brand-blue font-extrabold text-xl shadow-sm">
               DG
            </div>
            <span className="text-brand-blue hidden sm:inline-block">Divine Grace</span>
          </Link>
        </div>
        <div className="flex lg:hidden">
          <button
            type="button"
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-brand-blue hover:bg-gray-100 transition-colors"
            onClick={() => setMobileMenuOpen(true)}
          >
            <span className="sr-only">Open main menu</span>
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </button>
        </div>
        <div className="hidden lg:flex lg:gap-x-8">
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link key={item.name} href={item.href} className={`text-sm font-semibold leading-6 transition-all border-b-2 py-1 ${isActive ? 'text-brand-blue border-brand-gold' : 'text-brand-blue/80 border-transparent hover:text-brand-blue hover:border-brand-gold/50'}`}>
                {item.name}
              </Link>
            )
          })}
        </div>
      </nav>
      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
          <div className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-brand-white px-6 py-6 sm:max-w-sm shadow-xl animate-in slide-in-from-right-full duration-300">
            <div className="flex items-center justify-between">
              <Link href="/" className="-m-1.5 p-1.5 flex items-center space-x-2" onClick={() => setMobileMenuOpen(false)}>
                <div className="w-8 h-8 bg-brand-gold rounded-full flex items-center justify-center text-brand-blue font-bold text-sm">
                  DG
                </div>
                <span className="font-bold text-lg text-brand-blue">Divine Grace</span>
              </Link>
              <button
                type="button"
                className="-m-2.5 rounded-md p-2.5 text-brand-blue hover:bg-gray-100 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="sr-only">Close menu</span>
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="mt-8 flow-root">
              <div className="-my-6 divide-y divide-gray-100">
                <div className="space-y-2 py-6">
                  {navigation.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`-mx-3 block rounded-lg px-3 py-3 text-base font-semibold leading-7 transition-colors ${isActive ? 'text-brand-blue bg-brand-gold/10' : 'text-brand-blue/80 hover:bg-gray-50 hover:text-brand-blue'}`}
                      >
                        {item.name}
                      </Link>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

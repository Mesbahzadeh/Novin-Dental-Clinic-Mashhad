import React, { useState } from 'react';
import { Menu, X, Stethoscope } from 'lucide-react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'خانه', href: '#hero' },
    { name: 'خدمات', href: '#services' },
    { name: 'پزشکان', href: '#doctors' },
    { name: 'نوبت‌دهی', href: '#appointment' },
    { name: 'تماس با ما', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-md border-b border-slate-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="bg-teal-600 p-2 rounded-lg text-white">
              <Stethoscope size={28} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800">کلینیک نوین</h1>
              <p className="text-xs text-slate-500">تخصصی‌ترین مرکز در مشهد</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-slate-600 hover:text-teal-600 font-medium transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <a
              href="#appointment"
              className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-2.5 rounded-full font-bold transition-all shadow-lg hover:shadow-teal-500/30"
            >
              دریافت نوبت
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-slate-600 p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 absolute w-full shadow-xl">
          <div className="flex flex-col p-4 gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-slate-600 font-medium p-2 hover:bg-slate-50 rounded-md"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a
              href="#appointment"
              className="bg-teal-600 text-center text-white px-6 py-3 rounded-lg font-bold"
              onClick={() => setIsMenuOpen(false)}
            >
              دریافت نوبت آنلاین
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;

'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaFacebookF, FaTwitter, FaLinkedinIn, FaPlusCircle, FaBars, FaTimes } from 'react-icons/fa';
import { FiHeart, FiUser } from 'react-icons/fi';
import { LuArrowLeftRight } from 'react-icons/lu';
import { motion, AnimatePresence } from 'framer-motion';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  // On home page, header starts transparent (over hero). On inner pages, always solid.
  const isHome = pathname === '/';
  const isTransparent = isHome && !isScrolled;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Fixed header — always in place */}
      <header
        className={`w-full fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isTransparent
            ? 'bg-transparent'
            : 'bg-white shadow-md'
        }`}
      >
        {/* Top Bar — only shown on desktop & when transparent (home hero) */}
        {isTransparent && (
          <div className="hidden lg:flex justify-between items-center px-6 xl:px-16 py-2 text-sm border-b border-white/20 text-white">
            <div className="flex flex-wrap gap-6">
              <span className="flex items-center gap-2"><FaPhoneAlt className="text-primary" /> +123 596 000</span>
              <span className="flex items-center gap-2"><FaEnvelope className="text-primary" /> info@example.com</span>
              <span className="hidden xl:flex items-center gap-2"><FaMapMarkerAlt className="text-primary" /> 121 King St, Melbourne VIC 3000</span>
            </div>
            <div className="flex gap-4">
              <Link href="#" className="hover:text-primary transition-colors"><FaFacebookF /></Link>
              <Link href="#" className="hover:text-primary transition-colors"><FaTwitter /></Link>
              <Link href="#" className="hover:text-primary transition-colors"><FaLinkedinIn /></Link>
            </div>
          </div>
        )}

        {/* Main Navigation Bar */}
        <div
          className={`px-4 sm:px-6 xl:px-16 py-4 flex justify-between items-center transition-all duration-300 ${
            isTransparent ? 'text-white' : 'text-gray-800'
          }`}
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-heading font-bold text-lg">H</span>
            </div>
            <span className="font-heading font-bold text-xl sm:text-2xl">Homlisti</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 font-heading font-medium">
            {[
              { href: '/', label: 'Home' },
              { href: '/about', label: 'About' },
              { href: '/properties', label: 'Properties' },
              { href: '/contact', label: 'Contact' },
            ].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`transition-colors hover:text-primary ${
                  pathname === href
                    ? 'text-primary'
                    : isTransparent ? 'text-white' : 'text-gray-800'
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden lg:flex gap-2">
              {[LuArrowLeftRight, FiHeart, FiUser].map((Icon, idx) => (
                <button
                  key={idx}
                  className={`p-2 rounded-full border transition-colors hover:bg-primary hover:text-white hover:border-primary ${
                    isTransparent ? 'border-white/40 text-white' : 'border-gray-200 text-gray-600'
                  }`}
                >
                  <Icon size={17} />
                </button>
              ))}
            </div>

            <Link
              href="/add-property"
              className="hidden sm:flex items-center gap-2 bg-primary hover:bg-primary-hover text-white px-4 py-2.5 rounded-md font-medium text-sm transition-colors whitespace-nowrap"
            >
              <FaPlusCircle size={13} /> Add Property
            </Link>

            {/* Mobile Hamburger */}
            <button
              className={`lg:hidden p-2 rounded-md transition-colors ${isTransparent ? 'text-white' : 'text-gray-800'}`}
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <FaBars size={22} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Off-Canvas Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/60 z-[100] lg:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="absolute left-0 top-0 bottom-0 w-[300px] max-w-[85vw] bg-white h-full overflow-y-auto shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Drawer Header */}
              <div className="px-5 py-4 flex justify-between items-center border-b border-gray-100">
                <Link href="/" className="flex items-center gap-2" onClick={() => setIsMobileMenuOpen(false)}>
                  <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                    <span className="text-white font-heading font-bold text-base">H</span>
                  </div>
                  <span className="font-heading font-bold text-xl text-gray-800">Homlisti</span>
                </Link>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-100 hover:text-primary transition-colors"
                  aria-label="Close menu"
                >
                  <FaTimes size={18} />
                </button>
              </div>

              {/* Drawer Navigation */}
              <nav className="flex flex-col px-2 py-3">
                {[
                  { href: '/', label: 'Home' },
                  { href: '/about', label: 'About' },
                  { href: '/properties', label: 'Properties' },
                  { href: '/contact', label: 'Contact' },
                ].map(({ href, label }) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`px-4 py-3.5 rounded-lg font-heading font-medium transition-colors ${
                      pathname === href
                        ? 'bg-primary/10 text-primary'
                        : 'text-gray-700 hover:bg-gray-50 hover:text-primary'
                    }`}
                  >
                    {label}
                  </Link>
                ))}
              </nav>

              {/* Drawer Footer */}
              <div className="px-5 py-4 border-t border-gray-100 mt-2">
                <Link
                  href="/add-property"
                  className="flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white px-5 py-3 rounded-md font-medium transition-colors w-full"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <FaPlusCircle /> Add Property
                </Link>

                {/* Contact info in mobile drawer */}
                <div className="mt-6 flex flex-col gap-3 text-sm text-gray-500">
                  <span className="flex items-center gap-2"><FaPhoneAlt className="text-primary" /> +123 596 000</span>
                  <span className="flex items-center gap-2"><FaEnvelope className="text-primary" /> info@example.com</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

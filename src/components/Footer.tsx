'use client';
import { useState } from 'react';
import Link from 'next/link';
import {
  FaFacebookF, FaTwitter, FaLinkedinIn, FaYoutube, FaInstagram,
  FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaArrowRight,
} from 'react-icons/fa';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <footer className="w-full bg-[#0f1120] text-gray-400">
      {/* Main Footer */}
      <div className="w-full max-w-screen-xl mx-auto px-4 sm:px-6 xl:px-16 pt-16 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-white font-heading font-bold text-lg">H</span>
              </div>
              <span className="font-heading font-bold text-2xl text-white">Homlisti</span>
            </Link>
            <p className="leading-relaxed text-sm mb-6">
              We are the best real estate agency in the region. We help you find your dream house, apartment, or commercial property with ease.
            </p>
            <div className="flex gap-3 flex-wrap">
              {[
                { icon: FaFacebookF, href: '#' },
                { icon: FaTwitter, href: '#' },
                { icon: FaLinkedinIn, href: '#' },
                { icon: FaInstagram, href: '#' },
                { icon: FaYoutube, href: '#' },
              ].map(({ icon: Icon, href }, idx) => (
                <a
                  key={idx}
                  href={href}
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary hover:text-white transition-all text-sm"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-heading font-semibold text-lg mb-5 relative pb-3 after:absolute after:bottom-0 after:left-0 after:w-10 after:h-0.5 after:bg-primary after:rounded-full">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-3">
              {[
                { href: '/', label: 'Home' },
                { href: '/about', label: 'About Us' },
                { href: '/properties', label: 'Properties' },
                { href: '/contact', label: 'Contact Us' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="flex items-center gap-2 text-sm hover:text-primary hover:gap-3 transition-all"
                  >
                    <FaArrowRight size={10} className="text-primary" /> {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-heading font-semibold text-lg mb-5 relative pb-3 after:absolute after:bottom-0 after:left-0 after:w-10 after:h-0.5 after:bg-primary after:rounded-full">
              Contact Info
            </h4>
            <ul className="flex flex-col gap-4 text-sm">
              <li className="flex gap-3">
                <FaMapMarkerAlt className="text-primary mt-0.5 flex-shrink-0" />
                <span>121 King St, Melbourne VIC 3000, Australia</span>
              </li>
              <li className="flex gap-3 items-center">
                <FaPhoneAlt className="text-primary flex-shrink-0" />
                <a href="tel:+123596000" className="hover:text-primary transition-colors">+123 596 000</a>
              </li>
              <li className="flex gap-3 items-center">
                <FaEnvelope className="text-primary flex-shrink-0" />
                <a href="mailto:info@example.com" className="hover:text-primary transition-colors">info@example.com</a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-heading font-semibold text-lg mb-5 relative pb-3 after:absolute after:bottom-0 after:left-0 after:w-10 after:h-0.5 after:bg-primary after:rounded-full">
              Newsletter
            </h4>
            <p className="text-sm mb-5 leading-relaxed">
              Subscribe to get the latest news, property listings, and market insights.
            </p>
            {submitted ? (
              <div className="bg-primary/20 border border-primary/40 text-primary rounded-xl px-4 py-3 text-sm text-center">
                ✓ Thank you for subscribing!
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:outline-none focus:border-primary text-white placeholder:text-gray-500 text-sm"
                  required
                />
                <button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary-hover text-white font-semibold py-3 rounded-xl transition-colors text-sm"
                >
                  Subscribe Now
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="w-full border-t border-white/5" />

      {/* Bottom Bar */}
      <div className="w-full py-5 bg-[#090b18]">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 xl:px-16 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs sm:text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Homlisti. All Rights Reserved.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
            <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="/sitemap" className="hover:text-primary transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

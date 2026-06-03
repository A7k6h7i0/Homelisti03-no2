'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaSearch, FaMapMarkerAlt, FaHome, FaDollarSign } from 'react-icons/fa';

export default function Hero() {
  const [activeTab, setActiveTab] = useState('Rent');

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
      {/* Full-bleed Background */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2200&q=85')",
        }}
      >
        {/* Dark overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/45 to-black/60" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 w-full px-4 sm:px-6 xl:px-16 text-center text-white pt-28 pb-16 md:pb-20">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 bg-primary/20 border border-primary/40 text-primary rounded-full px-5 py-2 text-sm font-medium mb-6 backdrop-blur-sm"
        >
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          10,000+ Properties Available
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-heading mb-6 leading-tight"
        >
          Find Your{' '}
          <span className="text-primary relative">
            Dream
            <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M2 10C50 4 100 2 150 4C200 6 250 4 298 2" stroke="#00c194" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </span>{' '}
          Home
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-base sm:text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto"
        >
          We help families find the perfect place to call home. Browse thousands of listings and connect with top agents.
        </motion.p>

        {/* Search Box */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-5xl mx-auto"
        >
          {/* Tabs */}
          <div className="flex gap-1 mb-0">
            {['Rent', 'Buy', 'Sold'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 sm:px-8 py-3 rounded-t-xl font-heading font-semibold text-sm sm:text-base transition-all ${
                  activeTab === tab
                    ? 'bg-white text-gray-900 shadow-lg'
                    : 'bg-white/15 text-white hover:bg-primary/80 backdrop-blur-sm'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Search Form Panel */}
          <div className="bg-white rounded-b-2xl rounded-tr-2xl p-5 sm:p-6 shadow-2xl">
            <form
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4"
              onSubmit={(e) => e.preventDefault()}
            >
              {/* Keyword */}
              <div className="relative sm:col-span-2 lg:col-span-1">
                <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                <input
                  type="text"
                  placeholder="Enter keyword..."
                  className="w-full pl-10 pr-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-gray-700 text-sm"
                />
              </div>

              {/* Location */}
              <div className="relative">
                <FaMapMarkerAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm pointer-events-none" />
                <select className="w-full pl-10 pr-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-gray-700 text-sm appearance-none">
                  <option value="">Any Location</option>
                  <option value="ny">New York</option>
                  <option value="la">Los Angeles</option>
                  <option value="ch">Chicago</option>
                </select>
              </div>

              {/* Property Type */}
              <div className="relative">
                <FaHome className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm pointer-events-none" />
                <select className="w-full pl-10 pr-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-gray-700 text-sm appearance-none">
                  <option value="">All Types</option>
                  <option value="apartment">Apartment</option>
                  <option value="house">House</option>
                  <option value="commercial">Commercial</option>
                </select>
              </div>

              {/* Price Range */}
              <div className="relative">
                <FaDollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm pointer-events-none" />
                <select className="w-full pl-10 pr-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-gray-700 text-sm appearance-none">
                  <option value="">Any Price</option>
                  <option value="0-50k">$0 – $50K</option>
                  <option value="50k-100k">$50K – $100K</option>
                  <option value="100k+">$100K+</option>
                </select>
              </div>

              {/* Search Button */}
              <button
                type="submit"
                className="bg-primary hover:bg-primary-hover text-white font-semibold py-3 rounded-lg transition-colors w-full flex items-center justify-center gap-2 text-sm sm:text-base shadow-md hover:shadow-primary/30 hover:shadow-lg"
              >
                <FaSearch size={14} /> Search
              </button>
            </form>

            <div className="mt-3 flex flex-wrap justify-between items-center text-xs sm:text-sm text-gray-400 gap-2">
              <span className="cursor-pointer hover:text-primary transition-colors font-medium">
                + Advanced Search
              </span>
              <span className="text-gray-300">|</span>
              <div className="flex flex-wrap gap-3 text-gray-400">
                {['Apartment', 'House', 'Office', 'Villa'].map((type) => (
                  <span key={type} className="cursor-pointer hover:text-primary transition-colors">
                    {type}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-wrap justify-center gap-6 sm:gap-10 mt-12"
        >
          {[
            { value: '10K+', label: 'Properties' },
            { value: '5K+', label: 'Happy Clients' },
            { value: '140+', label: 'Expert Agents' },
          ].map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className="text-2xl sm:text-3xl font-heading font-bold text-white">{stat.value}</div>
              <div className="text-white/60 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

'use client';
import { useState } from 'react';
import Link from 'next/link';
import Hero from '@/components/Hero';
import PropertyCard from '@/components/PropertyCard';
import { motion } from 'framer-motion';
import {
  FaBuilding, FaHome, FaCity, FaStore, FaWarehouse,
  FaArrowRight, FaMapMarkerAlt, FaStar, FaQuoteLeft,
} from 'react-icons/fa';
import { FiHome, FiShield, FiUserCheck, FiTrendingUp } from 'react-icons/fi';

const mockProperties = [
  {
    id: 1,
    title: 'Luxury Villa in Beverly Hills',
    price: 2500,
    pricePer: 'Month',
    location: '123 Beverly Hills, CA',
    beds: 4, baths: 3, sqft: 3200,
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80',
    category: 'Rent',
    isFeatured: true,
    agent: { name: 'John Doe', image: 'https://randomuser.me/api/portraits/men/32.jpg' },
  },
  {
    id: 2,
    title: 'Modern Apartment in Downtown',
    price: 850000,
    location: '456 Downtown, NY',
    beds: 2, baths: 2, sqft: 1500,
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80',
    category: 'Sale',
    isFeatured: false,
    agent: { name: 'Jane Smith', image: 'https://randomuser.me/api/portraits/women/44.jpg' },
  },
  {
    id: 3,
    title: 'Cozy Beachfront Cottage',
    price: 1200,
    pricePer: 'Month',
    location: '789 Ocean Drive, FL',
    beds: 3, baths: 2, sqft: 2100,
    image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=800&q=80',
    category: 'Rent',
    isFeatured: true,
    agent: { name: 'Mike Johnson', image: 'https://randomuser.me/api/portraits/men/62.jpg' },
  },
  {
    id: 4,
    title: 'Penthouse with City View',
    price: 2100000,
    location: '101 Highrise Ave, IL',
    beds: 5, baths: 4, sqft: 4500,
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
    category: 'Sale',
    isFeatured: false,
    agent: { name: 'Emily Davis', image: 'https://randomuser.me/api/portraits/women/68.jpg' },
  },
  {
    id: 5,
    title: 'Suburban Family Home',
    price: 650000,
    location: '202 Maple Street, TX',
    beds: 4, baths: 3, sqft: 2800,
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
    category: 'Sale',
    isFeatured: true,
    agent: { name: 'Sarah Wilson', image: 'https://randomuser.me/api/portraits/women/90.jpg' },
  },
  {
    id: 6,
    title: 'Artist Studio Loft',
    price: 900,
    pricePer: 'Month',
    location: '303 Artist District, WA',
    beds: 1, baths: 1, sqft: 800,
    image: 'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?auto=format&fit=crop&w=800&q=80',
    category: 'Rent',
    isFeatured: false,
    agent: { name: 'David Brown', image: 'https://randomuser.me/api/portraits/men/22.jpg' },
  },
];

const categories = [
  { icon: FaBuilding, name: 'Apartment', count: 120, color: 'from-blue-400/20 to-blue-600/20' },
  { icon: FaHome, name: 'House', count: 85, color: 'from-green-400/20 to-green-600/20' },
  { icon: FaCity, name: 'Office', count: 42, color: 'from-purple-400/20 to-purple-600/20' },
  { icon: FaStore, name: 'Commercial', count: 28, color: 'from-orange-400/20 to-orange-600/20' },
  { icon: FaWarehouse, name: 'Industrial', count: 17, color: 'from-red-400/20 to-red-600/20' },
];

const agents = [
  { name: 'John Doe', role: 'Senior Agent', image: 'https://randomuser.me/api/portraits/men/32.jpg', listings: 48, rating: 4.9 },
  { name: 'Jane Smith', role: 'Property Expert', image: 'https://randomuser.me/api/portraits/women/44.jpg', listings: 35, rating: 4.8 },
  { name: 'Mike Johnson', role: 'Luxury Specialist', image: 'https://randomuser.me/api/portraits/men/62.jpg', listings: 61, rating: 5.0 },
  { name: 'Emily Davis', role: 'Commercial Agent', image: 'https://randomuser.me/api/portraits/women/68.jpg', listings: 29, rating: 4.7 },
];

const testimonials = [
  { name: 'Robert Evans', role: 'Homeowner', text: 'Homlisti made finding our dream home so easy. The agents were incredibly helpful and the listings were accurate and up-to-date.', rating: 5, image: 'https://randomuser.me/api/portraits/men/45.jpg' },
  { name: 'Sarah Connor', role: 'Investor', text: 'I have used many real estate platforms, but Homlisti stands out with its clean interface and amazing selection of properties.', rating: 5, image: 'https://randomuser.me/api/portraits/women/55.jpg' },
  { name: 'David Park', role: 'First-time Buyer', text: 'As a first-time buyer I was nervous, but the Homlisti team guided me through every step. Could not be happier!', rating: 5, image: 'https://randomuser.me/api/portraits/men/72.jpg' },
];

const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Home() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered =
    activeFilter === 'All'
      ? mockProperties
      : mockProperties.filter((p) =>
          activeFilter === 'For Rent' ? p.category === 'Rent' : p.category === 'Sale',
        );

  return (
    <>
      <Hero />

      {/* ── Featured Properties ────────────────────────────────────── */}
      <section className="w-full py-16 md:py-24 bg-white">
        <div className="w-full max-w-screen-xl mx-auto px-4 sm:px-6 xl:px-16">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12"
          >
            <div>
              <span className="text-primary font-semibold tracking-widest uppercase text-xs sm:text-sm mb-2 block">
                Our Listings
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-gray-800">
                Featured Properties
              </h2>
              <div className="w-12 h-1 bg-primary mt-3 rounded-full" />
            </div>
            <Link
              href="/properties"
              className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all text-sm sm:text-base"
            >
              View All Properties <FaArrowRight size={14} />
            </Link>
          </motion.div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 mb-10">
            {['All', 'For Rent', 'For Sale'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveFilter(tab)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  activeFilter === tab
                    ? 'bg-primary text-white shadow-md shadow-primary/30'
                    : 'bg-gray-100 text-gray-600 hover:bg-primary/10 hover:text-primary'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filtered.map((property, idx) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                <PropertyCard property={property} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Property Categories ────────────────────────────────────── */}
      <section className="w-full py-16 md:py-24 bg-gray-50">
        <div className="w-full max-w-screen-xl mx-auto px-4 sm:px-6 xl:px-16">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-primary font-semibold tracking-widest uppercase text-xs sm:text-sm mb-2 block">
              Browse by Category
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-gray-800">
              Explore Property Types
            </h2>
            <div className="w-12 h-1 bg-primary mx-auto mt-3 rounded-full" />
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
            {categories.map((cat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-xl transition-all group cursor-pointer border border-gray-100 hover:border-primary/30"
              >
                <div
                  className={`w-16 h-16 mx-auto bg-gradient-to-br ${cat.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                >
                  <cat.icon className="text-2xl text-primary" />
                </div>
                <h3 className="font-heading text-base sm:text-lg font-bold text-gray-800 mb-1 group-hover:text-primary transition-colors">
                  {cat.name}
                </h3>
                <p className="text-gray-400 text-sm">{cat.count} Properties</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ─────────────────────────────────────────── */}
      <section className="w-full py-16 md:py-24 bg-white overflow-hidden">
        <div className="w-full max-w-screen-xl mx-auto px-4 sm:px-6 xl:px-16">
          <div className="flex flex-col lg:flex-row gap-12 xl:gap-20 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="w-full lg:w-1/2 relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900&q=85"
                  alt="Why choose us"
                  className="w-full h-[300px] sm:h-[400px] md:h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              </div>
              {/* Floating card */}
              <div className="absolute -bottom-6 -right-4 sm:-right-8 bg-white rounded-2xl shadow-2xl p-5 border border-gray-100 hidden sm:block">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center flex-shrink-0">
                    <FiTrendingUp className="text-white text-xl" />
                  </div>
                  <div>
                    <div className="font-heading font-bold text-xl text-gray-800">25+</div>
                    <div className="text-gray-500 text-sm">Years of Experience</div>
                  </div>
                </div>
              </div>
              {/* Second floating card */}
              <div className="absolute -top-6 -left-4 sm:-left-8 bg-primary rounded-2xl shadow-2xl p-4 hidden sm:block">
                <div className="text-white text-center">
                  <div className="font-heading font-bold text-2xl">85K+</div>
                  <div className="text-white/80 text-xs mt-1">Happy Clients</div>
                </div>
              </div>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="w-full lg:w-1/2"
            >
              <span className="text-primary font-semibold tracking-widest uppercase text-xs sm:text-sm mb-2 block">
                Why Choose Us
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-gray-800 mb-5">
                We Provide the Right Choice of Properties You Need
              </h2>
              <p className="text-gray-500 mb-8 leading-relaxed">
                With over 25 years in the real estate industry, we have built a reputation for integrity, professionalism, and results. Our dedicated team of agents is here to guide you every step of the way.
              </p>

              <div className="flex flex-col gap-5">
                {[
                  { icon: FiHome, title: 'Find Your Future Home', desc: 'Browse thousands of curated listings matched to your lifestyle and budget.' },
                  { icon: FiUserCheck, title: 'Experienced Agents', desc: 'Our agents are local market experts with proven track records.' },
                  { icon: FiShield, title: 'Safe & Secure Transactions', desc: 'Your data and payments are always protected with industry-leading security.' },
                  { icon: FiTrendingUp, title: 'Best Market Value', desc: 'We ensure you get the best price whether buying, selling or renting.' },
                ].map((feature, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="flex gap-4 items-start"
                  >
                    <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center">
                      <feature.icon className="text-lg text-primary" />
                    </div>
                    <div>
                      <h4 className="font-heading text-base sm:text-lg font-bold text-gray-800 mb-1">
                        {feature.title}
                      </h4>
                      <p className="text-gray-500 text-sm leading-relaxed">{feature.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Stats Banner ───────────────────────────────────────────── */}
      <section className="w-full py-16 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-white rounded-full -translate-y-1/2" />
          <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-white rounded-full translate-y-1/2" />
        </div>
        <div className="relative w-full max-w-screen-xl mx-auto px-4 sm:px-6 xl:px-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { count: '85K+', label: 'Properties Sold' },
              { count: '45+', label: 'Awards Won' },
              { count: '65K+', label: 'Happy Clients' },
              { count: '140+', label: 'Expert Agents' },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <div className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-white mb-2">
                  {stat.count}
                </div>
                <div className="text-white/80 font-medium text-sm sm:text-base">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Our Agents ─────────────────────────────────────────────── */}
      <section className="w-full py-16 md:py-24 bg-gray-50">
        <div className="w-full max-w-screen-xl mx-auto px-4 sm:px-6 xl:px-16">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12"
          >
            <div>
              <span className="text-primary font-semibold tracking-widest uppercase text-xs sm:text-sm mb-2 block">
                Our Team
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-gray-800">
                Meet Our Agents
              </h2>
              <div className="w-12 h-1 bg-primary mt-3 rounded-full" />
            </div>
            <Link
              href="/agents"
              className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all text-sm sm:text-base"
            >
              View All Agents <FaArrowRight size={14} />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {agents.map((agent, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all group border border-gray-100 hover:border-primary/30"
              >
                <div className="relative overflow-hidden h-56">
                  <img
                    src={agent.image}
                    alt={agent.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="p-5 text-center">
                  <h3 className="font-heading font-bold text-gray-800 text-lg group-hover:text-primary transition-colors">
                    {agent.name}
                  </h3>
                  <p className="text-gray-400 text-sm mb-3">{agent.role}</p>
                  <div className="flex justify-center items-center gap-4 text-sm text-gray-500">
                    <span>
                      <strong className="text-gray-800">{agent.listings}</strong> Listings
                    </span>
                    <span className="flex items-center gap-1 text-yellow-500 font-semibold">
                      <FaStar size={12} /> {agent.rating}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ───────────────────────────────────────────── */}
      <section className="w-full py-16 md:py-24 bg-white">
        <div className="w-full max-w-screen-xl mx-auto px-4 sm:px-6 xl:px-16">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-primary font-semibold tracking-widest uppercase text-xs sm:text-sm mb-2 block">
              Client Reviews
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-gray-800">
              What Our Clients Say
            </h2>
            <div className="w-12 h-1 bg-primary mx-auto mt-3 rounded-full" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                className="bg-gray-50 rounded-2xl p-7 border border-gray-100 hover:shadow-lg transition-all relative"
              >
                <FaQuoteLeft className="text-primary/20 text-4xl absolute top-6 right-6" />
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <FaStar key={i} className="text-yellow-400" size={14} />
                  ))}
                </div>
                <p className="text-gray-600 leading-relaxed mb-6 text-sm sm:text-base">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-11 h-11 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-heading font-bold text-gray-800 text-sm">{t.name}</div>
                    <div className="text-gray-400 text-xs">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ─────────────────────────────────────────────── */}
      <section
        className="w-full py-16 md:py-24 relative overflow-hidden"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1560184897-ae75f418493e?auto=format&fit=crop&w=2000&q=80')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/50" />
        <div className="relative w-full max-w-screen-xl mx-auto px-4 sm:px-6 xl:px-16 text-center text-white">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <span className="text-primary font-semibold tracking-widest uppercase text-xs sm:text-sm mb-3 block">
              Get Started Today
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold mb-5 max-w-2xl mx-auto">
              Are You Looking for a Home or Want to Sell?
            </h2>
            <p className="text-white/70 mb-8 max-w-xl mx-auto text-sm sm:text-base">
              Whether you're a buyer, seller, or investor — we have the expertise and listings to meet your needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/properties"
                className="bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded-xl font-semibold transition-all hover:shadow-xl hover:shadow-primary/30 inline-block"
              >
                Browse Properties
              </Link>
              <Link
                href="/contact"
                className="bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/30 text-white px-8 py-4 rounded-xl font-semibold transition-all inline-block"
              >
                Contact an Agent
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Locations ──────────────────────────────────────────────── */}
      <section className="w-full py-16 md:py-24 bg-white">
        <div className="w-full max-w-screen-xl mx-auto px-4 sm:px-6 xl:px-16">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-primary font-semibold tracking-widest uppercase text-xs sm:text-sm mb-2 block">
              Top Locations
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-gray-800">
              Explore by Location
            </h2>
            <div className="w-12 h-1 bg-primary mx-auto mt-3 rounded-full" />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { city: 'New York', count: 210, img: 'https://images.unsplash.com/photo-1499092346589-b9b6be3e94b2?auto=format&fit=crop&w=800&q=80' },
              { city: 'Los Angeles', count: 185, img: 'https://images.unsplash.com/photo-1534190760961-74e8c1c5c3da?auto=format&fit=crop&w=800&q=80' },
              { city: 'Chicago', count: 143, img: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=800&q=80' },
              { city: 'Miami', count: 98, img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80' },
              { city: 'San Francisco', count: 76, img: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=800&q=80' },
              { city: 'Seattle', count: 52, img: 'https://images.unsplash.com/photo-1474567992277-fb33c33c15c5?auto=format&fit=crop&w=800&q=80' },
            ].map((loc, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="relative rounded-2xl overflow-hidden group cursor-pointer h-48 sm:h-56"
              >
                <img
                  src={loc.img}
                  alt={loc.city}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute bottom-5 left-5 text-white">
                  <div className="flex items-center gap-2 mb-1">
                    <FaMapMarkerAlt className="text-primary" size={14} />
                    <h3 className="font-heading font-bold text-lg">{loc.city}</h3>
                  </div>
                  <p className="text-white/70 text-sm">{loc.count} Properties</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

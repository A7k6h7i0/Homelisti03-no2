'use client';
import Link from 'next/link';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';

export default function Contact() {
  return (
    <>
      {/* Header spacer — accounts for fixed navbar */}
      <div className="h-16 md:h-[72px] w-full" />

      {/* Banner */}
      <div 
        className="h-[220px] sm:h-[280px] md:h-[320px] relative flex items-center justify-center w-full"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')", backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-heading text-white mb-4">Contact Us</h1>
          <div className="flex gap-2 justify-center text-white/80 font-medium">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <span>/</span>
            <span className="text-primary">Contact</span>
          </div>
        </div>
      </div>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-10">
          <div className="flex flex-col lg:flex-row gap-12">
            
            {/* Contact Info */}
            <div className="lg:w-1/3">
              <span className="text-primary font-medium tracking-wider uppercase text-sm mb-2 block">Keep In Touch</span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-gray-800 mb-6">Contact Information</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
              </p>
              
              <div className="flex flex-col gap-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                    <FaMapMarkerAlt size={20} />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-lg text-gray-800 mb-1">Our Location</h4>
                    <p className="text-gray-600">121 King St, Melbourne VIC 3000, Australia</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                    <FaPhoneAlt size={20} />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-lg text-gray-800 mb-1">Phone Number</h4>
                    <p className="text-gray-600">+123 596 000</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                    <FaEnvelope size={20} />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-lg text-gray-800 mb-1">Email Address</h4>
                    <p className="text-gray-600">info@example.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:w-2/3">
              <div className="bg-white rounded-lg p-8 md:p-10 border border-gray-200 shadow-sm">
                <h3 className="font-heading text-2xl font-bold text-gray-800 mb-6">Send Us A Message</h3>
                <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">First Name *</label>
                    <input type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded focus:outline-none focus:border-primary" required />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Last Name *</label>
                    <input type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded focus:outline-none focus:border-primary" required />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Email Address *</label>
                    <input type="email" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded focus:outline-none focus:border-primary" required />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Phone Number</label>
                    <input type="tel" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded focus:outline-none focus:border-primary" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-gray-700 font-medium mb-2">Your Message *</label>
                    <textarea rows={6} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded focus:outline-none focus:border-primary resize-none" required></textarea>
                  </div>
                  <div className="md:col-span-2">
                    <button type="button" className="bg-primary hover:bg-primary-hover text-white font-medium py-3 px-8 rounded transition-colors inline-block">
                      Submit Message
                    </button>
                  </div>
                </form>
              </div>
            </div>
            
          </div>
        </div>
      </section>
    </>
  );
}

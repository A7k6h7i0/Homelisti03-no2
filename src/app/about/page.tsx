'use client';
import Link from 'next/link';
import { FaCheck } from 'react-icons/fa';

export default function About() {
  return (
    <>
      {/* Header spacer — accounts for fixed navbar */}
      <div className="h-16 md:h-[72px] w-full" />

      {/* Banner */}
      <div 
        className="h-[220px] sm:h-[280px] md:h-[320px] relative flex items-center justify-center w-full"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')", backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-heading text-white mb-4">About Us</h1>
          <div className="flex gap-2 justify-center text-white/80 font-medium">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <span>/</span>
            <span className="text-primary">About Us</span>
          </div>
        </div>
      </div>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-10">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="About Us" 
                  className="rounded-lg shadow-xl"
                />
                <div className="absolute -bottom-8 -right-8 bg-white p-4 rounded-lg shadow-xl hidden md:block">
                  <div className="border border-primary rounded px-8 py-6 text-center">
                    <span className="block text-4xl font-heading font-bold text-primary mb-1">25+</span>
                    <span className="text-gray-600 font-medium">Years of Experience</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="lg:w-1/2 mt-8 lg:mt-0">
              <span className="text-primary font-medium tracking-wider uppercase text-sm mb-2 block">About Homlisti</span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-gray-800 mb-6">We are the best real estate company in the region</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo. Donec rutrum congue leo eget malesuada.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Proin eget tortor risus. Cras ultricies ligula sed magna dictum porta. Vivamus suscipit tortor eget felis porttitor volutpat. Curabitur arcu erat, accumsan id imperdiet et, porttitor at sem.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {[
                  'Outstanding Property', 'Provide the best services', 'Modern City Locations', 'Professional Agent'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-gray-700 font-medium">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                      <FaCheck size={10} />
                    </div>
                    {item}
                  </div>
                ))}
              </div>
              
              <Link href="/contact" className="inline-block bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded font-medium transition-colors">
                Contact With Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 lg:px-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { count: '85K+', label: 'Properties Sold' },
              { count: '45+', label: 'Awards Winning' },
              { count: '65K+', label: 'Happy Clients' },
              { count: '140+', label: 'Expert Agents' },
            ].map((stat, idx) => (
              <div key={idx}>
                <div className="text-4xl md:text-5xl font-heading font-bold text-white mb-2">{stat.count}</div>
                <div className="text-white/80 font-medium text-lg">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

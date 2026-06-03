'use client';
import { useState } from 'react';
import PropertyCard from '@/components/PropertyCard';
import { FaThLarge, FaList, FaSearch } from 'react-icons/fa';

export default function Properties() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  
  // Mock data for properties
  const mockProperties = [
    {
      id: 1,
      title: "Luxury Villa in Beverly Hills",
      price: 2500,
      pricePer: "Month",
      location: "123 Beverly Hills, CA",
      beds: 4,
      baths: 3,
      sqft: 3200,
      image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Rent",
      isFeatured: true,
      agent: { name: "John Doe", image: "https://randomuser.me/api/portraits/men/32.jpg" }
    },
    {
      id: 2,
      title: "Modern Apartment in Downtown",
      price: 850000,
      location: "456 Downtown, NY",
      beds: 2,
      baths: 2,
      sqft: 1500,
      image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Sale",
      isFeatured: false,
      agent: { name: "Jane Smith", image: "https://randomuser.me/api/portraits/women/44.jpg" }
    },
    {
      id: 3,
      title: "Cozy Beachfront Cottage",
      price: 1200,
      pricePer: "Month",
      location: "789 Ocean Drive, FL",
      beds: 3,
      baths: 2,
      sqft: 2100,
      image: "https://images.unsplash.com/photo-1494526585095-c41746248156?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Rent",
      isFeatured: true,
      agent: { name: "Mike Johnson", image: "https://randomuser.me/api/portraits/men/62.jpg" }
    },
    {
      id: 4,
      title: "Penthouse with City View",
      price: 2100000,
      location: "101 Highrise Ave, IL",
      beds: 5,
      baths: 4,
      sqft: 4500,
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Sale",
      isFeatured: false,
      agent: { name: "Emily Davis", image: "https://randomuser.me/api/portraits/women/68.jpg" }
    },
    {
      id: 5,
      title: "Suburban Family Home",
      price: 650000,
      location: "202 Maple Street, TX",
      beds: 4,
      baths: 3,
      sqft: 2800,
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Sale",
      isFeatured: true,
      agent: { name: "Sarah Wilson", image: "https://randomuser.me/api/portraits/women/90.jpg" }
    },
    {
      id: 6,
      title: "Studio Loft",
      price: 900,
      pricePer: "Month",
      location: "303 Artist District, WA",
      beds: 1,
      baths: 1,
      sqft: 800,
      image: "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Rent",
      isFeatured: false,
      agent: { name: "David Brown", image: "https://randomuser.me/api/portraits/men/22.jpg" }
    }
  ];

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
          <h1 className="text-4xl md:text-5xl font-bold font-heading text-white mb-4">Properties Archive</h1>
          <div className="flex gap-2 justify-center text-white/80 font-medium">
            <span>Home</span>
            <span>/</span>
            <span className="text-primary">Properties</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-10">
          <div className="flex flex-col lg:flex-row gap-8">
            
            {/* Sidebar / Filters */}
            <div className="lg:w-1/3 xl:w-1/4">
              <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm sticky top-24">
                <h3 className="font-heading text-xl font-bold text-gray-800 mb-6 pb-4 border-b">Filter Properties</h3>
                
                <form className="flex flex-col gap-5">
                  <div>
                    <label className="block text-gray-700 mb-2 font-medium">Keyword</label>
                    <input type="text" placeholder="Enter keyword..." className="w-full px-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:border-primary" />
                  </div>
                  
                  <div>
                    <label className="block text-gray-700 mb-2 font-medium">Location</label>
                    <select className="w-full px-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:border-primary bg-white text-gray-700">
                      <option value="">Any Location</option>
                      <option value="ny">New York</option>
                      <option value="la">Los Angeles</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-gray-700 mb-2 font-medium">Property Status</label>
                    <select className="w-full px-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:border-primary bg-white text-gray-700">
                      <option value="">Any Status</option>
                      <option value="rent">For Rent</option>
                      <option value="sale">For Sale</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-gray-700 mb-2 font-medium">Bedrooms</label>
                    <select className="w-full px-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:border-primary bg-white text-gray-700">
                      <option value="">Any</option>
                      <option value="1">1</option>
                      <option value="2">2</option>
                      <option value="3">3+</option>
                    </select>
                  </div>
                  
                  <button type="button" className="bg-primary hover:bg-primary-hover text-white font-medium py-3 rounded-md transition-colors w-full flex items-center justify-center gap-2 mt-4">
                    <FaSearch /> Find Property
                  </button>
                </form>
              </div>
            </div>

            {/* Properties List */}
            <div className="lg:w-2/3 xl:w-3/4">
              {/* Toolbar */}
              <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm flex flex-wrap justify-between items-center mb-8 gap-4">
                <p className="text-gray-600">Showing 1 - {mockProperties.length} of 24 Results</p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 text-gray-600">
                    <span>Sort by:</span>
                    <select className="border border-gray-200 rounded px-2 py-1 focus:outline-none">
                      <option>Default Order</option>
                      <option>Price (Low to High)</option>
                      <option>Price (High to Low)</option>
                    </select>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => setViewMode('grid')}
                      className={`p-2 rounded transition-colors ${viewMode === 'grid' ? 'bg-primary text-white' : 'bg-gray-100 text-gray-600 hover:bg-primary hover:text-white'}`}
                    >
                      <FaThLarge />
                    </button>
                    <button 
                      onClick={() => setViewMode('list')}
                      className={`p-2 rounded transition-colors ${viewMode === 'list' ? 'bg-primary text-white' : 'bg-gray-100 text-gray-600 hover:bg-primary hover:text-white'}`}
                    >
                      <FaList />
                    </button>
                  </div>
                </div>
              </div>

              {/* Grid / List */}
              <div className={`grid gap-8 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`}>
                {mockProperties.map((property) => (
                  <PropertyCard key={property.id} property={property} view={viewMode} />
                ))}
              </div>
              
              {/* Pagination */}
              <div className="flex justify-center mt-12 gap-2">
                <button className="w-10 h-10 rounded flex items-center justify-center border border-gray-200 text-gray-600 hover:bg-primary hover:text-white hover:border-primary transition-colors">1</button>
                <button className="w-10 h-10 rounded flex items-center justify-center bg-primary text-white font-medium border border-primary">2</button>
                <button className="w-10 h-10 rounded flex items-center justify-center border border-gray-200 text-gray-600 hover:bg-primary hover:text-white hover:border-primary transition-colors">3</button>
                <button className="w-10 h-10 rounded flex items-center justify-center border border-gray-200 text-gray-600 hover:bg-primary hover:text-white hover:border-primary transition-colors">&gt;</button>
              </div>
            </div>
            
          </div>
        </div>
      </section>
    </>
  );
}

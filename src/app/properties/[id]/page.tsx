'use client';
import { useState } from 'react';
import Link from 'next/link';
import { FaMapMarkerAlt, FaBed, FaBath, FaVectorSquare, FaCheck, FaPhoneAlt, FaEnvelope, FaShareAlt, FaPrint } from 'react-icons/fa';
import { FiHeart } from 'react-icons/fi';

export default function SingleProperty() {
  const [activeTab, setActiveTab] = useState('description');
  
  // Mock single property data
  const property = {
    id: 1,
    title: "Luxury Villa in Beverly Hills",
    price: 2500,
    pricePer: "Month",
    location: "123 Beverly Hills, CA",
    beds: 4,
    baths: 3,
    sqft: 3200,
    images: [
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    ],
    category: "Rent",
    isFeatured: true,
    agent: { 
      name: "John Doe", 
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      phone: "+123 456 7890",
      email: "john@example.com",
      company: "Radius Realty"
    },
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis id vestibulum dolor. Aenean sodales tellus quis magna eleifend varius. Phasellus accumsan sapien ac nisl auctor, a hendrerit nisl sagittis. Maecenas commodo non ipsum vitae feugiat. Sed accumsan arcu eget nisi lacinia vulputate. Morbi vel tincidunt enim. Vestibulum scelerisque, sapien non ultrices pellentesque, augue enim porttitor ante, vel auctor magna felis id est.\n\nDonec egestas justo sit amet libero tempus, nec tempor velit luctus. Phasellus ac tincidunt tortor, ac ullamcorper enim. Cras facilisis ipsum at tempor cursus. Praesent dignissim nulla ac nisi commodo commodo. Nam elementum varius orci id eleifend.",
    amenities: [
      "Air Conditioning", "Swimming Pool", "Central Heating", "Laundry Room", "Gym", 
      "Alarm", "Window Covering", "Internet", "Pets Allow", "Free WiFi", "Car Parking"
    ],
    details: [
      { label: "Property ID", value: "HZ29" },
      { label: "Home Area", value: "3200 sqft" },
      { label: "Rooms", value: "8" },
      { label: "Baths", value: "3" },
      { label: "Year Built", value: "2018" },
      { label: "Property Type", value: "Villa" },
      { label: "Property Status", value: "For Rent" },
    ]
  };

  return (
    <>
      {/* Header spacer — accounts for fixed navbar */}
      <div className="h-16 md:h-[72px] w-full" />

      {/* Page Header */}
      <div className="bg-gray-100 py-4 border-b border-gray-200">
        <div className="container mx-auto px-4 lg:px-10 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <span>/</span>
            <Link href="/properties" className="hover:text-primary transition-colors">Properties</Link>
            <span>/</span>
            <span className="text-gray-800">{property.title}</span>
          </div>
          
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-white rounded border border-gray-200 text-gray-600 hover:bg-primary hover:text-white hover:border-primary transition-colors text-sm">
              <FaShareAlt /> Share
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-white rounded border border-gray-200 text-gray-600 hover:bg-primary hover:text-white hover:border-primary transition-colors text-sm">
              <FiHeart /> Save
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-white rounded border border-gray-200 text-gray-600 hover:bg-primary hover:text-white hover:border-primary transition-colors text-sm">
              <FaPrint /> Print
            </button>
          </div>
        </div>
      </div>

      <section className="py-12 bg-background">
        <div className="container mx-auto px-4 lg:px-10">
          {/* Title & Price Row */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-6">
            <div>
              <div className="flex items-center gap-3 mb-3">
                {property.isFeatured && (
                  <span className="bg-[#ff9642] text-white text-xs font-bold px-3 py-1 rounded-sm uppercase tracking-wide">
                    Featured
                  </span>
                )}
                <span className="bg-primary text-white text-xs font-bold px-3 py-1 rounded-sm uppercase tracking-wide">
                  For {property.category}
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold font-heading text-gray-800 mb-2">{property.title}</h1>
              <p className="flex items-center gap-2 text-gray-500">
                <FaMapMarkerAlt className="text-primary" /> {property.location}
              </p>
            </div>
            
            <div className="text-left lg:text-right">
              <div className="text-primary font-heading font-bold text-4xl mb-1">
                ${property.price.toLocaleString()} {property.pricePer && <span className="text-gray-500 text-xl font-normal">/ {property.pricePer}</span>}
              </div>
              <div className="flex flex-wrap gap-4 text-gray-600 font-medium">
                <div className="flex items-center gap-2"><FaBed className="text-gray-400" /> {property.beds} Beds</div>
                <div className="flex items-center gap-2"><FaBath className="text-gray-400" /> {property.baths} Baths</div>
                <div className="flex items-center gap-2"><FaVectorSquare className="text-gray-400" /> {property.sqft} sqft</div>
              </div>
            </div>
          </div>

          {/* Main Content & Sidebar */}
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="lg:w-2/3 xl:w-3/4">
              {/* Image Gallery */}
              <div className="mb-10 rounded-xl overflow-hidden">
                <img src={property.images[0]} alt={property.title} className="w-full h-[500px] object-cover" />
                <div className="grid grid-cols-4 gap-2 mt-2">
                  {property.images.slice(0,4).map((img, idx) => (
                    <div key={idx} className="h-24 md:h-32 rounded cursor-pointer overflow-hidden opacity-80 hover:opacity-100 transition-opacity">
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Property Details Tabs */}
              <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden mb-10">
                <div className="flex border-b border-gray-200 overflow-x-auto">
                  {['description', 'features', 'floor-plans', 'video'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-6 py-4 font-heading font-bold capitalize whitespace-nowrap transition-colors ${
                        activeTab === tab 
                          ? 'bg-primary text-white' 
                          : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {tab.replace('-', ' ')}
                    </button>
                  ))}
                </div>
                
                <div className="p-8">
                  {activeTab === 'description' && (
                    <div className="animate-fade-in">
                      <h3 className="font-heading text-xl font-bold text-gray-800 mb-6 pb-4 border-b">Description</h3>
                      <p className="text-gray-600 leading-relaxed whitespace-pre-line mb-8">
                        {property.description}
                      </p>

                      <h3 className="font-heading text-xl font-bold text-gray-800 mb-6 pb-4 border-b mt-10">Property Details</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8">
                        {property.details.map((detail, idx) => (
                          <div key={idx} className="flex justify-between border-b border-gray-100 pb-2">
                            <span className="font-medium text-gray-800">{detail.label}:</span>
                            <span className="text-gray-600">{detail.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === 'features' && (
                    <div className="animate-fade-in">
                      <h3 className="font-heading text-xl font-bold text-gray-800 mb-6 pb-4 border-b">Amenities & Features</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-y-4">
                        {property.amenities.map((amenity, idx) => (
                          <div key={idx} className="flex items-center gap-3 text-gray-600">
                            <FaCheck className="text-primary flex-shrink-0" />
                            <span>{amenity}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {(activeTab === 'floor-plans' || activeTab === 'video') && (
                    <div className="animate-fade-in py-10 text-center text-gray-500">
                      Content for {activeTab} goes here.
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:w-1/3 xl:w-1/4">
              {/* Agent Contact Widget */}
              <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm sticky top-24">
                <h3 className="font-heading text-xl font-bold text-gray-800 mb-6 pb-4 border-b">Contact Agent</h3>
                
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full overflow-hidden bg-gray-200">
                    <img src={property.agent.image} alt={property.agent.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-lg text-gray-800">{property.agent.name}</h4>
                    <p className="text-gray-500 text-sm">{property.agent.company}</p>
                  </div>
                </div>

                <div className="flex flex-col gap-3 mb-6">
                  <div className="flex items-center gap-3 text-gray-600">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                      <FaPhoneAlt size={12} />
                    </div>
                    <span>{property.agent.phone}</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-600">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                      <FaEnvelope size={12} />
                    </div>
                    <span>{property.agent.email}</span>
                  </div>
                </div>

                <form className="flex flex-col gap-4">
                  <input type="text" placeholder="Your Name" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded focus:outline-none focus:border-primary" />
                  <input type="email" placeholder="Your Email" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded focus:outline-none focus:border-primary" />
                  <input type="tel" placeholder="Your Phone" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded focus:outline-none focus:border-primary" />
                  <textarea placeholder="Message" rows={4} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded focus:outline-none focus:border-primary resize-none"></textarea>
                  <button type="button" className="bg-primary hover:bg-primary-hover text-white font-medium py-3 rounded transition-colors w-full">
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

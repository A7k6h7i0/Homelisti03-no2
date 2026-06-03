'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FaMapMarkerAlt, FaBed, FaBath, FaVectorSquare, FaCamera } from 'react-icons/fa';
import { FiHeart } from 'react-icons/fi';
import { motion } from 'framer-motion';

export interface PropertyProps {
  id: string | number;
  title: string;
  price: number;
  pricePer?: string;
  location: string;
  beds: number;
  baths: number;
  sqft: number;
  image: string;
  category: string;
  isFeatured?: boolean;
  agent: {
    name: string;
    image: string;
  };
}

interface PropertyCardProps {
  property: PropertyProps;
  view?: 'grid' | 'list';
}

export default function PropertyCard({ property, view = 'grid' }: PropertyCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);

  const isList = view === 'list';

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`bg-white rounded-lg border border-gray-200 overflow-hidden group hover:shadow-lg transition-shadow ${isList ? 'flex flex-col md:flex-row' : 'flex flex-col'}`}
    >
      {/* Image Wrapper */}
      <div className={`relative overflow-hidden ${isList ? 'md:w-2/5 md:min-h-[250px]' : 'h-64 w-full'}`}>
        <img 
          src={property.image} 
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {property.isFeatured && (
            <span className="bg-[#ff9642] text-white text-xs font-bold px-3 py-1 rounded-sm uppercase tracking-wide">
              Featured
            </span>
          )}
          <span className="bg-primary text-white text-xs font-bold px-3 py-1 rounded-sm uppercase tracking-wide">
            For {property.category}
          </span>
        </div>

        {/* Action Buttons */}
        <div className="absolute top-4 right-4 flex gap-2">
          <button 
            onClick={() => setIsFavorite(!isFavorite)}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${isFavorite ? 'bg-primary text-white' : 'bg-white/80 text-gray-700 hover:bg-primary hover:text-white'}`}
          >
            <FiHeart size={16} className={isFavorite ? 'fill-current' : ''} />
          </button>
        </div>

        {/* Camera Icon */}
        <div className="absolute bottom-4 right-4 bg-black/50 text-white px-2 py-1 rounded flex items-center gap-1 text-xs">
          <FaCamera /> 5
        </div>
      </div>

      {/* Content Wrapper */}
      <div className={`p-6 ${isList ? 'md:w-3/5' : ''}`}>
        <div className="flex justify-between items-start mb-2">
          <Link href={`/properties/${property.id}`}>
            <h3 className="font-heading text-xl font-bold text-gray-800 hover:text-primary transition-colors line-clamp-1">
              {property.title}
            </h3>
          </Link>
        </div>
        
        <p className="flex items-center gap-2 text-gray-500 text-sm mb-4">
          <FaMapMarkerAlt className="text-gray-400" /> {property.location}
        </p>

        <div className="text-primary font-heading font-bold text-2xl mb-4">
          ${property.price.toLocaleString('en-US')} {property.pricePer && <span className="text-gray-500 text-base font-normal">/ {property.pricePer}</span>}
        </div>

        <div className="flex flex-wrap gap-4 text-gray-600 text-sm mb-6 border-b border-gray-100 pb-4">
          <div className="flex items-center gap-2">
            <FaBed className="text-gray-400 text-lg" /> {property.beds} Beds
          </div>
          <div className="flex items-center gap-2">
            <FaBath className="text-gray-400 text-lg" /> {property.baths} Baths
          </div>
          <div className="flex items-center gap-2">
            <FaVectorSquare className="text-gray-400 text-lg" /> {property.sqft} sqft
          </div>
        </div>

        <div className="flex justify-between items-center text-sm">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full overflow-hidden bg-gray-200">
              <img src={property.agent.image} alt={property.agent.name} className="w-full h-full object-cover" />
            </div>
            <span className="font-medium text-gray-700">{property.agent.name}</span>
          </div>
          <Link 
            href={`/properties/${property.id}`}
            className="border border-gray-200 rounded px-4 py-2 hover:bg-primary hover:text-white hover:border-primary transition-colors font-medium text-gray-600"
          >
            Details
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

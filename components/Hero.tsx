import React from 'react';
import { MapPin, Clock } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const Hero: React.FC = () => {
  return (
    <div id="home" className="relative bg-gray-900 h-[600px] flex items-center">
      {/* Background Image Overlay */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="https://picsum.photos/1920/1080?grayscale"
          alt="Homer Spit View"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ocean-900/90 via-transparent to-transparent"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
        <h1 className="text-4xl md:text-6xl font-serif font-extrabold text-white tracking-tight mb-4 shadow-black drop-shadow-lg">
          Fresh From The <span className="text-orange-500">Alaskan</span> Waters
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-200">
          {BUSINESS_INFO.description}
        </p>
        
        <div className="mt-8 flex flex-col md:flex-row justify-center gap-4 text-white">
          <div className="flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-lg border border-white/20">
            <MapPin className="text-orange-400" />
            <span>{BUSINESS_INFO.address}, {BUSINESS_INFO.cityStateZip}</span>
          </div>
           <div className="flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-lg border border-white/20">
            <Clock className="text-orange-400" />
            <span>{BUSINESS_INFO.yearsInBusiness} Years in Business</span>
          </div>
        </div>

        <div className="mt-10">
          <a
            href="#menu"
            className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-bold rounded-md text-white bg-orange-600 hover:bg-orange-700 md:text-lg transition-transform transform hover:scale-105 shadow-xl"
          >
            View Our Menu
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;
import React from 'react';
import { BUSINESS_INFO } from '../constants';
import { Phone, MapPin, Clock } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-gray-800 text-gray-300 border-t border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-serif font-bold text-white mb-4">{BUSINESS_INFO.name}</h3>
            <p className="text-sm leading-relaxed mb-6">
              Serving the finest local seafood on the Homer Spit for over {BUSINESS_INFO.yearsInBusiness} years.
              Come for the food, stay for the view.
            </p>
            <div className="flex gap-4">
                 {/* Social placeholders */}
                 <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors cursor-pointer">
                    <span className="font-bold text-white">F</span>
                 </div>
                 <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors cursor-pointer">
                    <span className="font-bold text-white">I</span>
                 </div>
                 <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors cursor-pointer">
                    <span className="font-bold text-white">T</span>
                 </div>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold text-white mb-4 uppercase tracking-wider">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-orange-500 mt-1 flex-shrink-0" />
                <span>
                  {BUSINESS_INFO.address}<br />
                  {BUSINESS_INFO.cityStateZip}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-orange-500 flex-shrink-0" />
                <a href={`tel:${BUSINESS_INFO.phone}`} className="hover:text-white transition-colors">
                  {BUSINESS_INFO.phone}
                </a>
              </li>
            </ul>
             <div className="mt-6">
                <button className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded text-sm font-bold w-full transition-colors">
                    Get Directions
                </button>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-lg font-bold text-white mb-4 uppercase tracking-wider">Hours</h4>
            <ul className="space-y-2">
              {BUSINESS_INFO.hours.map((h, idx) => (
                <li key={idx} className="flex justify-between border-b border-gray-700 pb-2">
                    <span className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-gray-500" />
                        {h.day}
                    </span>
                    <span className="text-white font-medium">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-12 pt-8 text-center text-sm text-gray-500">
            <p>&copy; {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
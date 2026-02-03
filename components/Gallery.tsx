import React from 'react';
import { GALLERY_IMAGES } from '../constants';

const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-20 bg-ocean-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-extrabold sm:text-4xl">Gallery</h2>
            <p className="mt-2 text-ocean-100">A glimpse into the Captain Pattie's experience.</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {GALLERY_IMAGES.map((img) => (
                <div key={img.id} className="relative group overflow-hidden rounded-lg aspect-square">
                    <img 
                        src={img.src} 
                        alt={img.alt} 
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <span className="text-white font-medium tracking-wider border border-white px-4 py-2 uppercase text-sm">
                            {img.alt}
                        </span>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
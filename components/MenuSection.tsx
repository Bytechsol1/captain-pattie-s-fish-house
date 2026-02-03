import React from 'react';
import { MENU_ITEMS } from '../constants';
import { MenuItem } from '../types';
import { Utensils, Coffee, IceCream } from 'lucide-react';

const MenuCard = ({ item }: { item: MenuItem }) => (
  <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col h-full border border-sand-200">
    {item.image && (
      <div className="h-48 overflow-hidden relative group">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
        />
        {item.highlight && (
          <div className="absolute top-4 right-4 bg-orange-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md uppercase tracking-wide">
            Popular
          </div>
        )}
      </div>
    )}
    <div className="p-6 flex flex-col flex-grow">
      <div className="flex justify-between items-start mb-2">
        <h4 className="text-xl font-bold text-ocean-900 font-serif leading-tight">{item.name}</h4>
        {item.price && <span className="text-lg font-bold text-orange-600 ml-3 shrink-0">{item.price}</span>}
      </div>
      <p className="text-gray-600 italic text-sm mb-4 leading-relaxed flex-grow">{item.description}</p>
    </div>
  </div>
);

const MenuSection: React.FC = () => {
  const appetizers = MENU_ITEMS.filter(item => item.category === 'Appetizer');
  const entrees = MENU_ITEMS.filter(item => item.category === 'Entree');
  const desserts = MENU_ITEMS.filter(item => item.category === 'Dessert');
  const beverages = MENU_ITEMS.filter(item => item.category === 'Beverage');

  return (
    <section id="menu" className="py-24 bg-sand-100 relative">
      <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <span className="text-orange-600 font-bold tracking-widest uppercase text-sm">Delicious Flavors</span>
          <h2 className="mt-2 text-4xl leading-tight font-serif font-extrabold text-ocean-900 sm:text-5xl">
            Our Menu
          </h2>
          <div className="w-24 h-1 bg-orange-500 mx-auto mt-6 rounded-full"></div>
          <p className="mt-4 text-xl text-gray-500 max-w-2xl mx-auto">
            Freshly caught local seafood prepared with passion and served with a view.
          </p>
        </div>

        {/* Appetizers */}
        <div className="mb-20">
          <h3 className="text-3xl font-serif font-bold text-ocean-800 mb-10 flex items-center gap-3 border-b-2 border-ocean-200 pb-4 inline-block pr-12">
            <Utensils className="w-8 h-8 text-orange-500" />
            Appetizers
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {appetizers.map(item => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
        </div>

        {/* Entrees */}
        <div>
          <h3 className="text-3xl font-serif font-bold text-ocean-800 mb-10 flex items-center gap-3 border-b-2 border-ocean-200 pb-4 inline-block pr-12">
            <Utensils className="w-8 h-8 text-orange-500" />
            Entrées
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {entrees.map(item => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
        </div>

        {/* Desserts */}
        <div className="mt-20">
          <h3 className="text-3xl font-serif font-bold text-ocean-800 mb-10 flex items-center gap-3 border-b-2 border-ocean-200 pb-4 inline-block pr-12">
            <IceCream className="w-8 h-8 text-orange-500" />
            Desserts
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {desserts.map(item => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
        </div>

        {/* Beverages */}
        <div className="mt-20">
          <h3 className="text-3xl font-serif font-bold text-ocean-800 mb-10 flex items-center gap-3 border-b-2 border-ocean-200 pb-4 inline-block pr-12">
            <Coffee className="w-8 h-8 text-orange-500" />
            Beverages
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {beverages.map(item => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
        </div>

        <div className="mt-16 text-center bg-white p-6 rounded-xl shadow-inner border border-sand-200 max-w-3xl mx-auto">
          <p className="text-gray-600 text-sm italic">
            * Menu items and prices are subject to change based on market availability and the daily catch.
            Please inform your server of any allergies.
          </p>
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import ReviewsSection from './components/ReviewsSection';
import Gallery from './components/Gallery';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <MenuSection />
        <Gallery />
        <ReviewsSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
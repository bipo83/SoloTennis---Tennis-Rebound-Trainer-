import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import Videos from './components/Videos';
import UGCAds from './components/UGCAds';
import MetaAds from './components/MetaAds';
import Testimonials from './components/Testimonials';
import AliExpressReviews from './components/AliExpressReviews';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen text-gray-800">
      <Header />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Videos />
        <UGCAds />
        <MetaAds />
        <Testimonials />
        <AliExpressReviews />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
};

export default App;
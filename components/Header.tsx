import React, { useState } from 'react';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white/80 backdrop-blur-md shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <a href="#" className="flex items-center space-x-2">
              <svg className="h-8 w-8 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <circle cx="12" cy="12" r="10" strokeWidth="2" />
                <path strokeWidth="2" d="M3.5 12C3.5 7.85786 7.85786 3.5 12 3.5C16.1421 3.5 20.5 7.85786 20.5 12C20.5 13.911 19.8344 15.6843 18.7291 17.0711" transform="rotate(-45 12 12)" />
              </svg>
              <span className="text-2xl font-bold text-primary">SoloTennis</span>
            </a>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <a href="#features" className="text-gray-600 hover:bg-gray-100 hover:text-primary px-3 py-2 rounded-md text-sm font-medium">Features</a>
              <a href="#how-it-works" className="text-gray-600 hover:bg-gray-100 hover:text-primary px-3 py-2 rounded-md text-sm font-medium">How to Use</a>
              <a href="#videos" className="text-gray-600 hover:bg-gray-100 hover:text-primary px-3 py-2 rounded-md text-sm font-medium">Videos</a>
              <a href="#ugc-ads" className="text-gray-600 hover:bg-gray-100 hover:text-primary px-3 py-2 rounded-md text-sm font-medium">UGC Ads</a>
              <a href="#meta-ads" className="text-gray-600 hover:bg-gray-100 hover:text-primary px-3 py-2 rounded-md text-sm font-medium">Meta Ads</a>
              <a href="#testimonials" className="text-gray-600 hover:bg-gray-100 hover:text-primary px-3 py-2 rounded-md text-sm font-medium">Reviews</a>
              <a href="#aliexpress-reviews" className="text-gray-600 hover:bg-gray-100 hover:text-primary px-3 py-2 rounded-md text-sm font-medium">Global Reviews</a>
              <a href="#faq" className="text-gray-600 hover:bg-gray-100 hover:text-primary px-3 py-2 rounded-md text-sm font-medium">FAQ</a>
            </div>
          </div>
          <div className="hidden md:block">
            <a href="#" className="bg-accent text-primary px-4 py-2 rounded-md text-sm font-medium hover:bg-yellow-400 transition duration-300">
              Order Now
            </a>
          </div>
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="bg-gray-100 inline-flex items-center justify-center p-2 rounded-md text-primary hover:text-white hover:bg-primary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-100 focus:ring-white"
              aria-controls="mobile-menu"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {!isOpen ? (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#features" className="text-gray-600 hover:bg-gray-100 hover:text-primary block px-3 py-2 rounded-md text-base font-medium">Features</a>
            <a href="#how-it-works" className="text-gray-600 hover:bg-gray-100 hover:text-primary block px-3 py-2 rounded-md text-base font-medium">How to Use</a>
            <a href="#videos" className="text-gray-600 hover:bg-gray-100 hover:text-primary block px-3 py-2 rounded-md text-base font-medium">Videos</a>
            <a href="#ugc-ads" className="text-gray-600 hover:bg-gray-100 hover:text-primary block px-3 py-2 rounded-md text-base font-medium">UGC Ads</a>
            <a href="#meta-ads" className="text-gray-600 hover:bg-gray-100 hover:text-primary block px-3 py-2 rounded-md text-base font-medium">Meta Ads</a>
            <a href="#testimonials" className="text-gray-600 hover:bg-gray-100 hover:text-primary block px-3 py-2 rounded-md text-base font-medium">Reviews</a>
            <a href="#aliexpress-reviews" className="text-gray-600 hover:bg-gray-100 hover:text-primary block px-3 py-2 rounded-md text-base font-medium">Global Reviews</a>
            <a href="#faq" className="text-gray-600 hover:bg-gray-100 hover:text-primary block px-3 py-2 rounded-md text-base font-medium">FAQ</a>
            <a href="#" className="bg-accent text-primary block px-3 py-2 rounded-md text-base font-medium text-center mt-2 hover:bg-yellow-400 transition duration-300">
              Order Now
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
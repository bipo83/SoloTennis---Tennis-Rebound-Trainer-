import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8 xl:col-span-1">
             <a href="#" className="flex items-center space-x-2">
                <svg className="h-8 w-8 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <circle cx="12" cy="12" r="10" strokeWidth="2" />
                    <path strokeWidth="2" d="M3.5 12C3.5 7.85786 7.85786 3.5 12 3.5C16.1421 3.5 20.5 7.85786 20.5 12C20.5 13.911 19.8344 15.6843 18.7291 17.0711" transform="rotate(-45 12 12)" />
                </svg>
              <span className="text-2xl font-bold text-white">SoloTennis</span>
            </a>
            <p className="text-gray-300 text-base">
              The revolutionary way to improve your tennis skills.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-8 xl:mt-0 xl:col-span-2">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase">Product</h3>
                <ul className="mt-4 space-y-4">
                  <li>
                    <a href="#features" className="text-base text-gray-300 hover:text-white">Features</a>
                  </li>
                  <li>
                    <a href="#how-it-works" className="text-base text-gray-300 hover:text-white">How to Use</a>
                  </li>
                   <li>
                    <a href="#videos" className="text-base text-gray-300 hover:text-white">Videos</a>
                  </li>
                   <li>
                    <a href="#ugc-ads" className="text-base text-gray-300 hover:text-white">UGC Ads</a>
                  </li>
                   <li>
                    <a href="#meta-ads" className="text-base text-gray-300 hover:text-white">Meta Ads</a>
                  </li>
                  <li>
                    <a href="#faq" className="text-base text-gray-300 hover:text-white">FAQ</a>
                  </li>
                </ul>
              </div>
              <div className="mt-12 md:mt-0">
                <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase">Support</h3>
                <ul className="mt-4 space-y-4">
                  <li>
                    <a href="#" className="text-base text-gray-300 hover:text-white">Help Center</a>
                  </li>
                  <li>
                    <a href="#" className="text-base text-gray-300 hover:text-white">Contact Us</a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase">Company</h3>
                <ul className="mt-4 space-y-4">
                  <li>
                    <a href="#" className="text-base text-gray-300 hover:text-white">About Us</a>
                  </li>
                  <li>
                    <a href="#testimonials" className="text-base text-gray-300 hover:text-white">Reviews</a>
                  </li>
                   <li>
                    <a href="#aliexpress-reviews" className="text-base text-gray-300 hover:text-white">Global Reviews</a>
                  </li>
                </ul>
              </div>
              <div className="mt-12 md:mt-0">
                <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase">Legal</h3>
                <ul className="mt-4 space-y-4">
                  <li>
                    <a href="#" className="text-base text-gray-300 hover:text-white">Privacy</a>
                  </li>
                  <li>
                    <a href="#" className="text-base text-gray-300 hover:text-white">Terms</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-blue-900 pt-8">
          <p className="text-base text-gray-300 xl:text-center">&copy; {new Date().getFullYear()} SoloTennis, Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
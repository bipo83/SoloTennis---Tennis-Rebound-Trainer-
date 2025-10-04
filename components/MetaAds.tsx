import React from 'react';
import type { MetaAd } from '../types';

const metaAdsData: MetaAd[] = [
    {
        id: 1,
        accountName: 'SoloTennis Gear',
        image: 'https://images.unsplash.com/photo-1551863413-59518b342939?q=80&w=1740&auto=format&fit=crop',
        headline: 'The Practice Partner That Never Gets Tired.',
        copy: 'Tired of finding a hitting partner? With SoloTennis, your court is wherever you are. Get yours and start training today!',
    },
    {
        id: 2,
        accountName: 'SoloTennis Gear',
        image: 'https://images.unsplash.com/photo-1560089023-74534a62e881?q=80&w=1740&auto=format&fit=crop',
        headline: 'Your Backyard is Your New Tennis Court.',
        copy: 'Transform any space into your personal training ground. The SoloTennis trainer is easy to set up and perfect for all skill levels. Tap to level up your game!',
    },
    {
        id: 3,
        accountName: 'SoloTennis Gear',
        image: 'https://images.unsplash.com/photo-1599587620300-cb8373397067?q=80&w=1740&auto=format&fit=crop',
        headline: 'Practice in 60 Seconds. Seriously.',
        copy: "1. Fill the base. 2. Unwind the cord. 3. Start swinging! It's that simple. Get hours of practice without the hassle. #solotennis #tennisdrills",
    }
];

const MetaAds: React.FC = () => {
  return (
    <section id="meta-ads" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-base text-primary font-semibold tracking-wide uppercase">As Seen On Meta</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            You've Probably Seen Us
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
            Here's a look at some of our campaigns running on Facebook and Instagram.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-3 sm:grid-cols-2 grid-cols-1">
          {metaAdsData.map((ad) => (
            <div key={ad.id} className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col">
              <div className="p-4 flex items-center gap-3 border-b border-gray-200">
                <div className="h-10 w-10 bg-primary rounded-full flex items-center justify-center">
                   <svg className="h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                     <circle cx="12" cy="12" r="10" strokeWidth="2" />
                     <path strokeWidth="2" d="M3.5 12C3.5 7.85786 7.85786 3.5 12 3.5C16.1421 3.5 20.5 7.85786 20.5 12C20.5 13.911 19.8344 15.6843 18.7291 17.0711" transform="rotate(-45 12 12)" />
                   </svg>
                </div>
                <div>
                    <p className="font-semibold text-sm text-gray-800">{ad.accountName}</p>
                    <p className="text-xs text-gray-500">Sponsored</p>
                </div>
              </div>
              <img src={ad.image} alt={`Meta ad for ${ad.headline}`} className="w-full h-64 object-cover" />
              <div className="p-4 flex-grow flex flex-col">
                <p className="text-gray-600 text-sm mb-4 flex-grow">
                    <span className="font-bold text-gray-800">{ad.accountName}</span> {ad.copy}
                </p>
                <div className="mt-auto pt-4 border-t border-gray-100 flex justify-between items-center">
                    <p className="text-gray-800 font-bold">{ad.headline}</p>
                    <a href="#" className="bg-gray-100 text-primary px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-200 transition duration-300">
                        Shop Now
                    </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MetaAds;
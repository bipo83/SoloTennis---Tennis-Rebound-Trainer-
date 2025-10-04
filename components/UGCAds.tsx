import React from 'react';

const ugcData = [
  {
    creator: '@tennis_dad',
    quote: "Got this for my daughter and now I use it too! So simple and so effective.",
    thumbnail: 'https://images.unsplash.com/photo-1549454322-5f340837f5f4?q=80&w=1740&auto=format&fit=crop',
  },
  {
    creator: '@jenna_serves',
    quote: "My backhand has improved so much in just two weeks. Best purchase for my game!",
    thumbnail: 'https://images.unsplash.com/photo-1596724335902-de3f1de2520f?q=80&w=1887&auto=format&fit=crop',
  },
  {
    creator: '@backyard_barty',
    quote: "Perfect for a quick session after work. No court required!",
    thumbnail: 'https://images.unsplash.com/photo-1554167123-52b0f4554b7a?q=80&w=1740&auto=format&fit=crop',
  },
  {
    creator: '@ace_practice',
    quote: "The setup is seriously a minute. So convenient for daily practice.",
    thumbnail: 'https://images.unsplash.com/photo-1612874426776-35b8f64b48b4?q=80&w=1740&auto=format&fit=crop',
  }
];

const UGCAds: React.FC = () => {
  return (
    <section id="ugc-ads" className="py-20 bg-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-base text-primary font-semibold tracking-wide uppercase">Real Players, Real Results</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            From Our Community
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
            Check out these videos from creators who love their SoloTennis trainer.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-4 sm:grid-cols-2 grid-cols-1">
          {ugcData.map((ad) => (
            <div key={ad.creator} className="group cursor-pointer flex flex-col">
              <div className="relative rounded-lg overflow-hidden shadow-lg transform group-hover:scale-105 group-hover:shadow-2xl transition-transform duration-300">
                <img src={ad.thumbnail} alt={`UGC ad from ${ad.creator}`} className="w-full h-80 object-cover" />
                <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                  <svg className="h-16 w-16 text-white opacity-70 group-hover:opacity-100 transition-opacity" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
              <div className="mt-4 text-center">
                <p className="text-base text-gray-600 italic">"{ad.quote}"</p>
                <p className="mt-2 text-sm font-semibold text-primary">{ad.creator}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UGCAds;
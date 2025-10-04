import React from 'react';

const videoData = [
  {
    title: 'Quick Setup Guide',
    description: 'Follow our simple 60-second guide to get your SoloTennis trainer ready for action.',
    thumbnail: 'https://images.unsplash.com/photo-1594499456964-91053d495b69?q=80&w=1740&auto=format&fit=crop',
    duration: '1:02'
  },
  {
    title: 'Master Your Forehand',
    description: 'Watch professional drills you can do to develop a powerful and consistent forehand swing.',
    thumbnail: 'https://images.unsplash.com/photo-1529653558137-f4e9a5b6f0b1?q=80&w=1740&auto=format&fit=crop',
    duration: '5:33'
  },
  {
    title: 'Backhand Drills for Beginners',
    description: 'Learn the fundamentals of the backhand stroke with these easy-to-follow exercises.',
    thumbnail: 'https://images.unsplash.com/photo-1622203529342-57a2db28315a?q=80&w=1740&auto=format&fit=crop',
    duration: '4:15'
  }
];

const Videos: React.FC = () => {
  return (
    <section id="videos" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-base text-primary font-semibold tracking-wide uppercase">See it in Action</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Watch How SoloTennis Works
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
            These short videos will show you how to get the most out of your new training partner.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-3 sm:grid-cols-2 grid-cols-1">
          {videoData.map((video) => (
            <div key={video.title} className="group cursor-pointer">
              <div className="relative rounded-lg overflow-hidden shadow-lg transform group-hover:scale-105 group-hover:shadow-2xl transition-transform duration-300">
                <img src={video.thumbnail} alt={video.title} className="w-full h-56 object-cover" />
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                  <svg className="h-16 w-16 text-white opacity-80 group-hover:opacity-100 transition-opacity" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                  </svg>
                </div>
                 <div className="absolute bottom-2 right-2 bg-black bg-opacity-70 text-white text-xs font-semibold px-2 py-1 rounded">
                  {video.duration}
                </div>
              </div>
              <div className="mt-4">
                <h3 className="text-lg font-semibold text-gray-900">{video.title}</h3>
                <p className="mt-2 text-base text-gray-600">{video.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Videos;
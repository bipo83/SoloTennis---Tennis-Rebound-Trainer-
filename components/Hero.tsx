import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="bg-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center py-24 md:py-32">
          <div className="text-center md:text-left">
            <h1 className="text-4xl tracking-tight font-extrabold text-primary sm:text-5xl md:text-6xl">
              <span className="block">Master Your Swing,</span>
              <span className="block text-secondary">Anytime, Anywhere</span>
            </h1>
            <p className="mt-3 max-w-md mx-auto text-base text-gray-600 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl md:mx-0">
              The ultimate tennis rebound trainer for solo practice. Perfect your forehand, backhand, and serve without a partner or a court.
            </p>
            <div className="mt-5 max-w-md mx-auto sm:flex sm:justify-center md:justify-start md:mt-8">
              <div className="rounded-md shadow">
                <a href="#" className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-primary bg-accent hover:bg-yellow-400 md:py-4 md:text-lg md:px-10 transform transition duration-300 hover:scale-105">
                  Order Now
                </a>
              </div>
              <div className="mt-3 rounded-md shadow sm:mt-0 sm:ml-3">
                <a href="#how-it-works" className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-primary bg-white hover:bg-gray-100 md:py-4 md:text-lg md:px-10">
                  How it Works
                </a>
              </div>
            </div>
          </div>
          <div className="mt-12 md:mt-0">
            <img 
              className="w-full rounded-lg shadow-2xl" 
              src="https://images.unsplash.com/photo-1543349927-23a73985799a?q=80&w=1740&auto=format&fit=crop" 
              alt="Tennis player mid-swing" 
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
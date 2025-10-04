import React from 'react';

const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="py-20 bg-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <h2 className="text-base text-primary font-semibold tracking-wide uppercase">Simple Setup</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Get started in 3 easy steps
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
            You'll be practicing your swing in just a few minutes with our simple setup process.
          </p>
        </div>

        <div className="mt-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Step 1 */}
            <div className="relative">
              <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary text-white font-bold text-xl">
                1
              </div>
              <h3 className="text-lg font-medium text-gray-900 mt-5">Fill the Base</h3>
              <p className="mt-2 text-base text-gray-500">
                Unscrew the cap and fill the high-density base with water or sand for maximum stability on any surface.
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative">
              <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary text-white font-bold text-xl">
                2
              </div>
              <h3 className="text-lg font-medium text-gray-900 mt-5">Unwind & Place</h3>
              <p className="mt-2 text-base text-gray-500">
                Let the durable, anti-tangle elastic cord with the attached tennis ball unwind freely. Place it on the ground.
              </p>
            </div>

            {/* Step 3 */}
            <div className="relative">
              <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary text-white font-bold text-xl">
                3
              </div>
              <h3 className="text-lg font-medium text-gray-900 mt-5">Start Swinging!</h3>
              <p className="mt-2 text-base text-gray-500">
                You're all set! Start hitting and watch as the ball returns to you every time, ready for your next shot.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
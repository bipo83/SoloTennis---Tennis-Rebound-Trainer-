import React from 'react';
import type { Testimonial } from '../types';

const testimonials: Testimonial[] = [
  {
    quote: "This has completely changed my practice sessions. I can get a great workout and hundreds of hits in my own backyard. My forehand has never been better!",
    name: 'Alex R.',
    role: 'Tennis Enthusiast',
    avatar: 'https://i.pravatar.cc/100?img=12',
  },
  {
    quote: "My son loves it! It's a fantastic way for him to burn off energy and improve his hand-eye coordination. Setup was super easy, too.",
    name: 'Maria G.',
    role: 'Parent',
    avatar: 'https://i.pravatar.cc/100?img=45',
  },
   {
    quote: "As a coach, I recommend this to all my students for solo drills. It's perfect for building muscle memory and improving consistency without needing a partner.",
    name: 'David Chen',
    role: 'Certified Tennis Coach',
    avatar: 'https://i.pravatar.cc/100?img=68',
  },
];

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="bg-secondary py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold text-white text-center">What Our Players Are Saying</h2>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div key={testimonial.name} className="bg-white p-8 rounded-lg shadow-lg">
              <p className="text-gray-600 italic">"{testimonial.quote}"</p>
              <div className="mt-6 flex items-center">
                <img className="h-12 w-12 rounded-full" src={testimonial.avatar} alt={testimonial.name} />
                <div className="ml-4">
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
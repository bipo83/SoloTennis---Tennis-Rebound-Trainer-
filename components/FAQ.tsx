import React, { useState } from 'react';
import type { FaqItem } from '../types';

const faqData: FaqItem[] = [
  {
    question: 'How heavy is the base when filled?',
    answer: 'When filled with water, the base weighs approximately 3 lbs (1.4 kg), providing excellent stability for intense play. Using sand will make it even heavier and more stable.',
  },
  {
    question: 'Is the elastic cord durable?',
    answer: 'Absolutely. The cord is made from a high-quality, durable elastic designed to withstand thousands of hits. It is also designed to be anti-tangle for a smooth practice session.',
  },
  {
    question: 'Is this suitable for children and beginners?',
    answer: 'Yes! It\'s a fantastic tool for players of all skill levels. It helps beginners develop hand-eye coordination and proper swing form in a fun, low-pressure way.',
  },
  {
    question: 'What\'s included in the box?',
    answer: 'The package includes one high-density training base with an anti-tangle cord attachment point, and one high-performance tennis ball attached to a durable elastic cord.',
  },
];

const FaqItemComponent: React.FC<{ item: FaqItem; isOpen: boolean; onClick: () => void }> = ({ item, isOpen, onClick }) => {
  return (
    <div className="border-b-2 border-gray-200 py-6">
      <dt>
        <button
          onClick={onClick}
          className="w-full flex justify-between items-start text-left text-gray-500"
          aria-expanded={isOpen}
        >
          <span className="text-lg font-medium text-gray-900">{item.question}</span>
          <span className="ml-6 h-7 flex items-center">
            <svg className={`h-6 w-6 transform transition-transform duration-300 ${isOpen ? '-rotate-180' : 'rotate-0'}`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </span>
        </button>
      </dt>
      {isOpen && (
        <dd className="mt-4 pr-12">
          <p className="text-base text-gray-600">{item.answer}</p>
        </dd>
      )}
    </div>
  );
};

const FAQ: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const handleToggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

  return (
    <section id="faq" className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <h2 className="text-3xl font-extrabold text-gray-900">Frequently Asked Questions</h2>
          <p className="mt-4 text-xl text-gray-500">
            Have questions? We have answers. If you can't find what you're looking for, feel free to contact us.
          </p>
        </div>
        <div className="mt-12 max-w-3xl mx-auto">
          <dl className="space-y-4">
            {faqData.map((faq, index) => (
              <FaqItemComponent
                key={index}
                item={faq}
                isOpen={openIndex === index}
                onClick={() => handleToggle(index)}
              />
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
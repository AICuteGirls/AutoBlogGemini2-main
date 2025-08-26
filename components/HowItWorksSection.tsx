
import React from 'react';
import { HOW_IT_WORKS_ITEMS } from '../constants';

const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);


const HowItWorksSection: React.FC = () => {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">Как проходит обучение</h2>
        <div className="space-y-6">
          {HOW_IT_WORKS_ITEMS.map((item, index) => (
            <div key={index} className="flex items-start p-6 bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700 transition-all duration-300 hover:bg-slate-800 hover:border-violet-500/50 hover:scale-[1.02] transform">
              <div className="flex-shrink-0 mr-4 mt-1">
                <CheckIcon />
              </div>
              <p className="text-lg text-slate-200">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;

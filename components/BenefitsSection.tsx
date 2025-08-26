
import React from 'react';
import { BENEFITS } from '../constants';

const BenefitsSection: React.FC = () => {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-4xl text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12">Что вы получите</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {BENEFITS.map((benefit, index) => (
            <div key={index} className="text-center font-semibold text-lg py-4 px-6 rounded-lg border-2 border-dashed border-violet-500/50 bg-violet-500/10 text-violet-200 transition-all duration-300 hover:border-solid hover:bg-violet-500/20 hover:scale-105 hover:border-violet-400">
              {benefit}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;


import React from 'react';
import { AUDIENCE_ITEMS } from '../constants';

const AudienceSection: React.FC = () => {
  return (
    <section className="py-20 px-4 bg-slate-900/70">
      <div className="container mx-auto max-w-5xl text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12">Кому это подходит</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {AUDIENCE_ITEMS.map((item, index) => (
            <div key={index} className="flex flex-col items-center p-6 bg-slate-800 rounded-2xl border border-slate-700 transition-all duration-300 transform hover:-translate-y-2 hover:border-violet-400 hover:shadow-lg hover:shadow-violet-400/10">
              <div className="text-5xl md:text-6xl h-20 w-20 mb-4 flex items-center justify-center">
                {item.icon}
              </div>
              <h3 className="text-md md:text-lg font-semibold text-slate-200 h-12 flex items-center text-center">{item.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AudienceSection;

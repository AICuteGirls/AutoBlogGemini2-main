
import React from 'react';
import { LEARNING_FORMATS } from '../constants';

const LearningFormatsSection: React.FC = () => {
  return (
    <section className="py-20 px-4 bg-gray-950/40">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Обучение в удобном формате</h2>
          <p className="text-lg text-slate-400 mt-2">Особенность курса "Блог на автомате" в мультиформатности.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {LEARNING_FORMATS.map((format, index) => (
            <div key={index} className="bg-gray-900 p-8 rounded-2xl border border-slate-800 shadow-lg flex flex-col items-center text-center transition-all duration-300 hover:border-violet-500/50 hover:bg-slate-800/20 transform hover:-translate-y-2">
              <div className="text-5xl text-violet-400 mb-4">
                <format.icon />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">{format.title}</h3>
              <p className="text-slate-400 mb-6 flex-grow">{format.description}</p>
              <ul className="space-y-2 text-slate-300">
                {format.items.map((item, i) => (
                  <li key={i} className="flex items-center">
                    <span className="text-violet-500 mr-2">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LearningFormatsSection;

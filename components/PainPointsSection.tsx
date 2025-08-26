
import React from 'react';
import { PAIN_POINTS } from '../constants';

const PainPointsSection: React.FC = () => {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-4xl text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Главные боли</h2>
        <p className="text-lg text-slate-400 mb-12">Знакомо? Вы не одиноки.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PAIN_POINTS.map((point, index) => (
            <div key={index} className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700 shadow-lg hover:border-violet-500/60 hover:shadow-violet-500/10 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl">
              <p className="text-lg text-slate-200">{point}</p>
            </div>
          ))}
        </div>
        <p className="mt-12 text-xl font-semibold text-slate-300 max-w-3xl mx-auto">
          Этот курс заменит копирайтера, дизайнера и маркетолога — и сэкономит десятки часов.
        </p>
      </div>
    </section>
  );
};

export default PainPointsSection;

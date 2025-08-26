
import React from 'react';
import { TESTIMONIALS } from '../constants';

const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">Отзывы</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, index) => (
            <div key={index} className="flex flex-col p-6 bg-slate-800 rounded-lg border border-slate-700 transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-violet-500/20 hover:border-violet-500">
              <div className="flex items-center mb-4">
                <img src={testimonial.avatar} alt={testimonial.name} className="w-14 h-14 rounded-full mr-4 border-2 border-violet-400" />
                <div>
                  <h3 className="font-bold text-white">{testimonial.name}</h3>
                  <a href={testimonial.link} target="_blank" rel="noopener noreferrer" className="text-sm text-violet-400 hover:text-violet-300 transition-colors">
                    Профиль
                  </a>
                </div>
              </div>
              <p className="text-slate-300 flex-grow">"{testimonial.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

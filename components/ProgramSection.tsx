
import React from 'react';
import AccordionItem from './AccordionItem';
import { PROGRAM_MODULES } from '../constants';

const ProgramSection: React.FC = () => {
  return (
    <section id="program" className="py-20 px-4 bg-slate-900/70">
      <div className="container mx-auto max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Программа курса</h2>
          <p className="text-lg text-violet-300 mt-2">1–2 месяца, 8 модулей</p>
        </div>
        <div className="space-y-4">
          {PROGRAM_MODULES.map((module, index) => (
            <AccordionItem key={index} title={module.title} content={module.description} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProgramSection;

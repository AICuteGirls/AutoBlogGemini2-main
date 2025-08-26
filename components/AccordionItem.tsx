
import React, { useState } from 'react';

interface AccordionItemProps {
  title: string;
  content: string;
}

const AccordionItem: React.FC<AccordionItemProps> = ({ title, content }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`border border-slate-700 rounded-lg overflow-hidden bg-slate-800/50 backdrop-blur-sm transition-all duration-300 ${isOpen ? 'bg-slate-800' : ''}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center text-left p-5 focus:outline-none transition-colors duration-300 hover:bg-slate-700/50"
      >
        <span className="text-lg font-semibold text-slate-100">{title}</span>
        <span className={`text-2xl text-violet-400 transform transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}>
          +
        </span>
      </button>
      <div
        className="grid transition-all duration-500 ease-in-out"
        style={{
          gridTemplateRows: isOpen ? '1fr' : '0fr',
        }}
      >
        <div className="overflow-hidden">
          <p className="px-5 pb-5 text-slate-300">{content}</p>
        </div>
      </div>
    </div>
  );
};

export default AccordionItem;

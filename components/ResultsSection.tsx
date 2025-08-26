
import React from 'react';
import { RESULTS_ITEMS } from '../constants';

const StarIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-amber-400" viewBox="0 0 20 20" fill="currentColor">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
)

const ResultsSection: React.FC = () => {
  return (
    <section className="py-20 px-4 bg-slate-900/70">
      <div className="container mx-auto max-w-4xl text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Результаты</h2>
        <p className="text-lg text-slate-300 mb-10">Ты создашь:</p>
        <div className="max-w-md mx-auto text-left space-y-4 mb-10">
          {RESULTS_ITEMS.map((item, index) => (
            <div key={index} className="flex items-center">
                <StarIcon/>
                <p className="ml-3 text-lg text-slate-200">{item}</p>
            </div>
          ))}
        </div>
        <p className="text-lg text-slate-300 font-semibold max-w-2xl mx-auto">
          Всё своими руками — без команды и подрядчиков. Будет не просто портфолио, а полностью готовый коммерческий блог — для себя или для клиента.
        </p>
      </div>
    </section>
  );
};

export default ResultsSection;

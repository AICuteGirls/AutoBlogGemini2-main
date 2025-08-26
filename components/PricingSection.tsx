
import React from 'react';
import { PRICING_TIERS } from '../constants';
import { FaTelegram, FaVk, FaWhatsapp } from 'react-icons/fa6';

const PricingSection: React.FC = () => {
  return (
    <section id="pricing" className="py-20 px-4 bg-gray-950/70">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">Тарифы и запись</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRICING_TIERS.map((tier, index) => (
            <div 
              key={index} 
              className={`relative flex flex-col rounded-2xl border transition-all duration-300 backdrop-blur-sm 
                ${index === 1 
                  ? 'pt-12 px-6 pb-6 border-violet-500 md:scale-105 bg-slate-800 shadow-lg shadow-violet-500/20' 
                  : 'p-6 border-slate-700 bg-slate-800/50 hover:border-violet-400 hover:bg-slate-800'
                }`
              }
            >
              {index === 1 && (
                <div className="absolute top-0 -translate-y-1/2 w-full flex justify-center" aria-hidden="true">
                    <span className="bg-violet-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Популярный</span>
                </div>
              )}

              <h3 className="text-2xl font-bold text-violet-300 text-center">{tier.name}</h3>
              <p className="text-center text-slate-400 mt-4 flex-grow">{tier.features}</p>
              <div className="mt-8 text-center">
                <p className="text-slate-400 text-sm">Для первых 10 учеников</p>
                <p className="text-4xl font-extrabold text-white my-1">{tier.priceEarly.toLocaleString('ru-RU')} ₽</p>
                <p className="text-slate-500 line-through">{tier.priceRegular.toLocaleString('ru-RU')} ₽</p>
              </div>
              <a href="#signup" className={`mt-8 w-full text-center px-6 py-3 font-bold rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105 ${index === 1 ? 'bg-violet-600 text-white shadow-violet-500/30 hover:bg-violet-700' : 'bg-slate-700 hover:bg-slate-600 text-slate-200'}`}>
                Выбрать тариф
              </a>
            </div>
          ))}
        </div>

        <div id="signup" className="text-center mt-20">
          <h3 className="text-2xl font-bold text-white mb-6">Записаться на курс</h3>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a href="https://t.me/tolgsky" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-full sm:w-auto px-8 py-4 bg-sky-500 text-white font-bold rounded-lg shadow-lg shadow-sky-500/30 hover:bg-sky-600 transition-all duration-300 transform hover:scale-105">
              <FaTelegram className="mr-3 text-2xl" /> Telegram
            </a>
            <a href="https://vk.com/tolgsky" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-full sm:w-auto px-8 py-4 bg-blue-600 text-white font-bold rounded-lg shadow-lg shadow-blue-600/30 hover:bg-blue-700 transition-all duration-300 transform hover:scale-105">
              <FaVk className="mr-3 text-2xl" /> VK
            </a>
            <a href="https://wa.me/79062800393" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-full sm:w-auto px-8 py-4 bg-green-500 text-white font-bold rounded-lg shadow-lg shadow-green-500/30 hover:bg-green-600 transition-all duration-300 transform hover:scale-105">
              <FaWhatsapp className="mr-3 text-2xl" /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
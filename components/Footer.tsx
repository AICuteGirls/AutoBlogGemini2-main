
import React from 'react';
import { FaTelegram } from 'react-icons/fa6';

const Footer: React.FC = () => {
  return (
    <footer className="py-16 px-4 text-center bg-gray-900">
      <div className="container mx-auto max-w-3xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10 text-left md:text-center">
          <div className="space-y-3">
            <p>✅ Контент работает на продажи — без выгорания</p>
            <p>✅ Освободишь десятки часов для ключевых задач</p>
          </div>
          <div className="space-y-3">
            <p>✅ Поток клиентов, а не просто публикации</p>
            <p>✅ Полная автоматизация под твоим контролем</p>
          </div>
        </div>
        <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
          Готовы включить блог на автопилот?
        </h3>
        <p className="text-slate-300 mb-8">
          Заполните заявку и получите доступ к курсу!
        </p>
        <a 
          href="https://t.me/tolgsky"
          target="_blank" 
          rel="noopener noreferrer" 
          className="inline-flex items-center justify-center px-6 py-3 bg-sky-500 text-white font-bold rounded-lg shadow-lg shadow-sky-500/30 hover:bg-sky-600 transition-all duration-300 transform hover:scale-105"
        >
          <FaTelegram className="mr-2" />
          Написать в Telegram
        </a>
      </div>
    </footer>
  );
};

export default Footer;

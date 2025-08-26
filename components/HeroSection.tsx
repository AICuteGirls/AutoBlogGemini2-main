
import React from 'react';

const HolographicElement = ({ children, className }: { children: React.ReactNode, className?: string }) => (
  <div className={`border border-violet-500/30 bg-black/30 p-4 rounded-lg backdrop-blur-sm shadow-[0_0_15px_rgba(139,92,246,0.3)] ${className}`}>
    {children}
  </div>
);

const HeroSection: React.FC = () => {
  return (
    <section className="w-full min-h-screen flex items-center justify-center text-white overflow-hidden p-4">
      {/* Clarity & Control Section */}
      <div className="w-full h-full flex items-center justify-center relative">
         <div className="absolute inset-0 bg-grid-violet-800/20 [mask-image:linear-gradient(to_bottom,white_30%,transparent_100%)]"></div>
        <style>{`.bg-grid-violet-800\\/20{background-image:linear-gradient(to right, rgba(124, 58, 237, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(124, 58, 237, 0.1) 1px, transparent 1px);background-size: 2rem 2rem;}`}</style>
        
        <div className="relative z-10 text-center md:text-left max-w-[700px]">
          <HolographicElement>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white drop-shadow-[0_0_10px_#fff]">
              «Блог на автомате»
            </h1>
            <p className="mt-3 text-2xl md:text-3xl font-semibold text-violet-300 drop-shadow-[0_0_5px_#a78bfa]">
              — твой отдел продаж и команда маркетинга
            </p>
          </HolographicElement>
          
          <HolographicElement className="mt-6">
             <p className="text-lg md:text-xl text-slate-300">
              Получай заявки и новых клиентов благодаря системному контенту без найма и рутины — твой блог работает за тебя, даже когда ты занят бизнесом.
            </p>
          </HolographicElement>

          <div className="mt-10 flex flex-col sm:flex-row items-stretch md:items-center justify-center md:justify-start gap-4">
            <a
              href="#pricing"
              className="w-full sm:w-auto text-center px-8 py-4 bg-violet-600 text-white font-bold rounded-lg shadow-[0_0_20px_rgba(192,132,252,0.4)] hover:bg-violet-700 transition-all duration-300 transform hover:scale-105"
            >
              Записаться на курс
            </a>
            <a
              href="#program"
              className="w-full sm:w-auto text-center px-8 py-4 bg-white/10 backdrop-blur-sm border border-violet-400 text-violet-300 font-bold rounded-lg shadow-lg hover:bg-white/20 hover:border-violet-300 transition-all duration-300 transform hover:scale-105"
            >
              Программа курса
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

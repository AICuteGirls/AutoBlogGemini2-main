
import React from 'react';
import HeroSection from './components/HeroSection';
import PainPointsSection from './components/PainPointsSection';
import AudienceSection from './components/AudienceSection';
import BenefitsSection from './components/BenefitsSection';
import ProgramSection from './components/ProgramSection';
import HowItWorksSection from './components/HowItWorksSection';
import ResultsSection from './components/ResultsSection';
import TestimonialsSection from './components/TestimonialsSection';
import PricingSection from './components/PricingSection';
import Footer from './components/Footer';
import AnimatedSection from './components/AnimatedSection';
import LearningFormatsSection from './components/LearningFormatsSection';

function App() {
  return (
    <div className="bg-slate-950 text-slate-200 min-h-screen overflow-x-hidden relative">
       {/* Static Gradient Background */}
       <div className="absolute top-0 left-0 w-full h-full -z-10 overflow-hidden">
        <div className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-gradient-radial from-violet-600/20 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-gradient-radial from-sky-600/15 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-gradient-radial from-indigo-700/10 to-transparent rounded-full blur-3xl"></div>
      </div>

      <main className="relative z-10">
        <HeroSection />
        <AnimatedSection><LearningFormatsSection /></AnimatedSection>
        <AnimatedSection><PainPointsSection /></AnimatedSection>
        <AnimatedSection><AudienceSection /></AnimatedSection>
        <AnimatedSection><BenefitsSection /></AnimatedSection>
        <AnimatedSection><ProgramSection /></AnimatedSection>
        <AnimatedSection><HowItWorksSection /></AnimatedSection>
        <AnimatedSection><ResultsSection /></AnimatedSection>
        <AnimatedSection><TestimonialsSection /></AnimatedSection>
        <AnimatedSection><PricingSection /></AnimatedSection>
      </main>
      <AnimatedSection><Footer /></AnimatedSection>
    </div>
  );
}

export default App;

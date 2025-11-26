import React from 'react';
import { Sparkles } from 'lucide-react';
import FadeIn from './ui/FadeIn';

const PromiseSection: React.FC = () => {
  return (
    <section className="w-full py-24 bg-brand-black border-y border-white/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <FadeIn>
          <div className="mx-auto w-12 h-12 bg-gradient-to-br from-brand-purple to-brand-blue rounded-xl flex items-center justify-center mb-8 shadow-lg shadow-brand-purple/20">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 tracking-tight">
            Transforme seu negócio tradicional em uma <br className="hidden md:block" />
            máquina de vendas automatizada
          </h2>
          
          <p className="text-lg text-gray-400 leading-relaxed font-light max-w-2xl mx-auto">
            Neste encontro gratuito, você vai aprender a transformar seu negócio tradicional em uma máquina de vendas automatizada usando inteligência artificial de forma simples e estratégica — <strong className="font-semibold text-brand-purple">mesmo que você não entenda nada de tecnologia.</strong>
          </p>
        </FadeIn>
      </div>
    </section>
  );
};

export default PromiseSection;
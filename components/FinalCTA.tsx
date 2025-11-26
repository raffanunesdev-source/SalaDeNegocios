import React from 'react';
import Button from './ui/Button';
import FadeIn from './ui/FadeIn';

const FinalCTA: React.FC = () => {
  return (
    <section className="w-full py-32 bg-white relative overflow-hidden">
        {/* Subtle decorative gradient */}
        <div className="absolute inset-0 opacity-30 pointer-events-none bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-brand-purple/10 via-white to-white" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <FadeIn>
          <h2 className="text-4xl md:text-5xl font-bold text-brand-black mb-10 tracking-tight">
            Pronta para aprender a <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-brand-blue">
              vender todos os dias?
            </span>
          </h2>
          
          <div className="flex flex-col items-center gap-6">
            <Button 
              variant="primary" 
              className="text-lg px-10 py-5 w-full sm:w-auto shadow-2xl shadow-brand-purple/30"
              href="https://chat.whatsapp.com/IFyvSdkKhcO3vye11C2wOr"
            >
              QUERO MINHA VAGA GRATUITA
            </Button>
            
            <p className="text-sm text-gray-400 font-medium tracking-wide uppercase">
              Não exige cartão • Evento gratuito • Vagas limitadas
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default FinalCTA;
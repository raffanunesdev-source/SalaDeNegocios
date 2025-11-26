
import React from 'react';
import { ArrowRight, Calendar, Clock, Video } from 'lucide-react';
import Button from './ui/Button';
import FadeIn from './ui/FadeIn';

const Hero: React.FC = () => {
  return (
    <section className="relative w-full min-h-[90vh] flex items-center justify-start overflow-hidden pt-20 pb-16 px-4 sm:px-6 lg:px-8 bg-brand-black">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        {/* 
           IMPORTANTE: Substitua a URL abaixo pelo caminho da sua imagem "pronta".
           Exemplo: src="https://raffanunes.com.br/wp-content/img_raffa/fundo.png" (se estiver na pasta public)
        */}
        <img 
          src="https://raffanunes.com.br/wp-content/img_raffa/fundo.png?q=80&w=2600&auto=format&fit=crop" 
          alt="Fundo Futurista IA" 
          className="w-full h-full object-cover object-center"
        />
        
        {/* Gradient Overlay: Dark on the left (for text), transparent on the right (for the speaker) */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-black/95 via-brand-black/60 to-transparent sm:via-brand-black/40"></div>
        
        {/* Bottom fade for smooth transition to next section */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-brand-black to-transparent"></div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2">
        <div className="text-center md:text-left md:max-w-2xl">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white text-sm font-medium mb-8 backdrop-blur-md shadow-[0_0_15px_rgba(141,0,218,0.3)] mx-auto md:mx-0">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-blue opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-blue"></span>
              </span>
              SALA DE NEGÓCIOS: Empresa Inteligente
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.1]">
              Como usar <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-brand-blue drop-shadow-lg">IA para vender</span> todos os dias.
            </h1>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="text-lg md:text-xl text-gray-200 mb-8 leading-relaxed font-light drop-shadow-md">
              Descubra como monitorar seus concorrentes, atrair clientes pelas redes sociais e montar um atendimento com IA que trabalha por você 24/7.
            </p>
          </FadeIn>

          {/* Event Details Section */}
          <FadeIn delay={0.25} className="flex flex-wrap items-center justify-center md:justify-start gap-3 sm:gap-6 mb-10">
              <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full backdrop-blur-sm">
                  <Calendar className="w-5 h-5 text-brand-purple" />
                  <span className="text-white font-medium">01/12</span>
              </div>
              <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full backdrop-blur-sm">
                  <Clock className="w-5 h-5 text-brand-blue" />
                  <span className="text-white font-medium">20h</span>
              </div>
              <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full backdrop-blur-sm">
                  <Video className="w-5 h-5 text-red-500" />
                  <span className="text-white font-medium uppercase text-sm tracking-wide">Ao vivo no Google Meet</span>
              </div>
          </FadeIn>

          <FadeIn delay={0.3} className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
            <Button 
              variant="primary" 
              className="w-full sm:w-auto text-lg group shadow-[0_0_30px_-5px_rgba(141,0,218,0.6)] hover:shadow-[0_0_40px_-5px_rgba(141,0,218,0.8)] border border-white/10"
              href="https://chat.whatsapp.com/IFyvSdkKhcO3vye11C2wOr"
            >
              QUERO PARTICIPAR DO ENCONTRO
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </FadeIn>

          <FadeIn delay={0.4} className="mt-6">
            <p className="text-sm text-gray-400 font-medium">
              Encontro 100% online e gratuito
            </p>
          </FadeIn>
        </div>
        
        {/* Right side is intentionally empty to show the background image (Speaker) */}
        <div className="hidden md:block"></div>
      </div>
    </section>
  );
};

export default Hero;

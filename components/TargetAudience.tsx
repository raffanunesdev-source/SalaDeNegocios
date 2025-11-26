import React from 'react';
import { CheckCircle2, User, Clock, TrendingUp, Cpu } from 'lucide-react';
import FadeIn from './ui/FadeIn';

const points = [
  {
    icon: <User className="w-5 h-5 text-brand-purple" />,
    text: "Empresárias cansadas de depender de indicações ou da sorte para vender."
  },
  {
    icon: <Clock className="w-5 h-5 text-brand-blue" />,
    text: "Quem tem pouco tempo e quer um modelo de vendas mais eficiente."
  },
  {
    icon: <TrendingUp className="w-5 h-5 text-brand-purple" />,
    text: "Quem deseja se destacar da concorrência e aumentar o lucro com menos esforço."
  },
  {
    icon: <Cpu className="w-5 h-5 text-brand-blue" />,
    text: "Quem quer aprender ferramentas modernas sem precisar de uma equipe de TI."
  },
  {
    icon: <CheckCircle2 className="w-5 h-5 text-brand-purple" />,
    text: "Quem está disposta a se atualizar para liderar no novo mercado."
  }
];

const TargetAudience: React.FC = () => {
  return (
    <section className="w-full py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-12 items-start md:items-center">
          
          {/* Header Area */}
          <div className="w-full md:w-1/3">
            <FadeIn>
              <h2 className="text-3xl md:text-4xl font-bold text-brand-black mb-6">
                Para quem é esse Webinário?
              </h2>
              <div className="h-1 w-20 bg-gradient-to-r from-brand-purple to-brand-blue rounded-full"></div>
            </FadeIn>
          </div>

          {/* Cards Grid */}
          <div className="w-full md:w-2/3 grid gap-4">
            {points.map((point, index) => (
              <FadeIn key={index} delay={index * 0.1} className="w-full">
                <div className="group bg-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md hover:border-brand-purple/20 transition-all duration-300 flex items-start gap-4">
                  <div className="shrink-0 p-2 bg-gray-50 rounded-full group-hover:bg-brand-purple/5 transition-colors">
                    {point.icon}
                  </div>
                  <p className="text-gray-700 font-medium leading-relaxed pt-1">
                    {point.text}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default TargetAudience;
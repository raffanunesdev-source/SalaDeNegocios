import React from 'react';
import { Search, Users, Bot, Wrench, DollarSign } from 'lucide-react';
import FadeIn from './ui/FadeIn';

const topics = [
  {
    icon: <Search className="w-6 h-6 text-white" />,
    title: "A fórmula para espionar seus concorrentes",
    description: "Como descobrir exatamente o que está funcionando nas campanhas e estratégias de quem vende o mesmo que você.",
    color: "bg-brand-purple"
  },
  {
    icon: <Users className="w-6 h-6 text-white" />,
    title: "Atrair clientes qualificados",
    description: "Mesmo que você não tenha milhares de seguidores, usando técnicas de conteúdo orientado por IA.",
    color: "bg-brand-blue"
  },
  {
    icon: <Bot className="w-6 h-6 text-white" />,
    title: "Atendimento com IA 24h",
    description: "Chatbots, automações e fluxos inteligentes que encantam e convertem, sem parecer “robô”.",
    color: "bg-brand-purple"
  },
  {
    icon: <Wrench className="w-6 h-6 text-white" />,
    title: "Ferramentas essenciais",
    description: "Ferramentas que fazem o trabalho de uma equipe inteira, mas cabem no seu bolso (e na sua rotina).",
    color: "bg-brand-blue"
  },
  {
    icon: <DollarSign className="w-6 h-6 text-white" />,
    title: "Como vender todos os dias",
    description: "Estrutura prática para transformar seu Instagram, WhatsApp e site em vendedores automáticos.",
    color: "bg-neutral-800"
  }
];

const LearningPoints: React.FC = () => {
  return (
    <section className="w-full py-24 bg-brand-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            O que você vai aprender
          </h2>
          <p className="text-gray-400">
            Um guia prático e direto ao ponto.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topics.map((topic, index) => (
            <FadeIn key={index} delay={index * 0.1} className="h-full">
              <div className="h-full p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-brand-purple/50 shadow-lg shadow-black/20 hover:shadow-glow-purple/20 hover:-translate-y-1 transition-all duration-300 flex flex-col items-start backdrop-blur-sm">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${topic.color} shadow-lg mb-6`}>
                  {topic.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {topic.title}
                </h3>
                <p className="text-gray-400 leading-relaxed text-sm">
                  {topic.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LearningPoints;
import React from 'react';
import { Heart, Package, ShieldCheck, MessageCircle } from 'lucide-react';

export const BenefitsSection: React.FC = () => {
  const benefits = [
    {
      icon: Heart,
      title: "100% Feito à Mão",
      description: "Cada detalhe modelado e produzido com cuidado artesanal e matérias-primas selecionadas."
    },
    {
      icon: Package,
      title: "Embalagem para Presente",
      description: "Todas as peças são enviadas com embalagem delicada, perfumada e pronta para encantar."
    },
    {
      icon: ShieldCheck,
      title: "Envio Cuidadoso",
      description: "Proteção máxima para que sua peça chegue perfeitamente intacta à sua porta."
    },
    {
      icon: MessageCircle,
      title: "Atendimento Afetivo",
      description: "Tire dúvidas, personalize detalhes e fale direto com o ateliê pelo WhatsApp oficial."
    }
  ];

  return (
    <section className="py-10 bg-[#FDFBF7] border-b border-[#E8D9C5]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="flex items-start gap-4 p-4 rounded-xl bg-[#F9F5F0]/70 border border-[#E8D9C5]/60 hover:border-[#C4A574] hover:shadow-xs transition-all duration-200"
              >
                <div className="w-12 h-12 rounded-xl bg-[#7A5C3A]/10 text-[#7A5C3A] flex items-center justify-center flex-shrink-0">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif font-semibold text-sm text-[#7A5C3A] mb-1">
                    {benefit.title}
                  </h3>
                  <p className="text-xs text-[#4A3C2A]/80 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

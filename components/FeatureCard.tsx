import { LucideIcon } from 'lucide-react';
import { TiltCard } from './TiltCard';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  accent?: boolean;
}

export const FeatureCard = ({ icon: Icon, title, description, accent }: FeatureCardProps) => (
  <TiltCard
    className={`h-full p-6 sm:p-7 rounded-2xl transition-all shadow-lg shadow-black/40 group ${
      accent
        ? 'glass-panel border border-cyan-400/40 shadow-cyan-950/40'
        : 'glass-panel metallic-border hover:border-cyan-400/40 hover:shadow-cyan-950/40'
    }`}
    intensity={4}
  >
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 ${accent ? 'bg-gradient-primary text-white shadow-lg shadow-cyan-500/30' : 'bg-cyan-950/60 border border-cyan-500/30 text-cyan-300'}`}>
      <Icon size={24} />
    </div>
    <h3 className="font-bold text-white text-base sm:text-lg mb-2">{title}</h3>
    <p className="text-sm text-slate-300 leading-relaxed">{description}</p>
  </TiltCard>
);

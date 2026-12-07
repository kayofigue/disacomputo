import { LucideIcon } from 'lucide-react';

interface ModuleCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const ModuleCard = ({ icon: Icon, title, description }: ModuleCardProps) => (
  <div className="group relative p-5 rounded-2xl glass-panel metallic-border hover:border-cyan-400/40 transition-all hover:shadow-xl hover:shadow-cyan-950/40 overflow-hidden">
    <div className="absolute -top-8 -right-8 w-24 h-24 bg-cyan-500/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
    <div className="relative">
      <div className="w-11 h-11 rounded-xl bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 flex items-center justify-center mb-3 group-hover:bg-gradient-primary group-hover:text-white group-hover:shadow-lg group-hover:shadow-cyan-500/30 transition-all">
        <Icon size={22} />
      </div>
      <h3 className="font-bold text-white text-sm sm:text-base mb-1.5">{title}</h3>
      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{description}</p>
    </div>
  </div>
);

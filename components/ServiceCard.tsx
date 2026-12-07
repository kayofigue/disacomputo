import { LucideIcon } from 'lucide-react';

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  items: string[];
}

export const ServiceCard = ({ icon: Icon, title, description, items }: ServiceCardProps) => (
  <div className="group relative p-6 sm:p-7 rounded-2xl glass-panel metallic-border hover:border-cyan-400/40 transition-all hover:shadow-xl hover:shadow-cyan-950/40 hover-lift overflow-hidden">
    <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
    <div className="relative">
      <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center mb-4 shadow-lg shadow-cyan-500/20 group-hover:scale-110 transition-transform">
        <Icon size={24} className="text-white" />
      </div>
      <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
      <p className="text-sm text-slate-300 leading-relaxed mb-4">{description}</p>
      <ul className="space-y-2">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-2.5 text-sm text-slate-300">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 flex-shrink-0 group-hover:scale-125 transition-transform shadow-[0_0_6px_#00f2fe]" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

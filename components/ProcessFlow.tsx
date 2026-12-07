import { useState } from 'react';
import {
  FileText, DollarSign, CreditCard, Package, Users, ShoppingCart,
  BarChart3, Settings, ArrowRight, Workflow, ShieldCheck
} from 'lucide-react';

const processSteps = [
  { icon: ShoppingCart, label: 'Compras', color: '#38bdf8' },
  { icon: Package, label: 'Inventarios', color: '#a855f7' },
  { icon: FileText, label: 'Facturación', color: '#00d2ff' },
  { icon: CreditCard, label: 'Tesorería', color: '#06b6d4' },
  { icon: DollarSign, label: 'Contabilidad', color: '#10b981' },
  { icon: Users, label: 'Nómina', color: '#f59e0b' },
  { icon: BarChart3, label: 'Reportes', color: '#ec4899' },
  { icon: Settings, label: 'Parametrización', color: '#818cf8' },
];

export const ProcessFlow = () => {
  const [active, setActive] = useState(0);

  return (
    <div className="relative">
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:flex lg:flex-wrap items-center justify-center gap-3 md:gap-4">
        {processSteps.map((step, i) => (
          <div key={i} className="flex items-center justify-center lg:gap-3">
            <button
              type="button"
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              aria-label={`Ver proceso ${step.label}`}
              className={`group relative w-full lg:w-auto flex flex-col items-center gap-2 p-3 lg:p-1.5 rounded-2xl transition-all duration-300 ${
                active === i ? 'lg:scale-110 opacity-100' : 'opacity-75 hover:opacity-100'
              }`}
            >
              <div
                className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center transition-all duration-300 glass-panel"
                style={{
                  background: active === i ? `${step.color}25` : 'rgba(13, 21, 38, 0.72)',
                  border: `1.5px solid ${active === i ? step.color : 'rgba(255, 255, 255, 0.12)'}`,
                  boxShadow: active === i ? `0 0 20px ${step.color}50` : 'none',
                }}
              >
                <step.icon
                  size={22}
                  className="transition-all duration-300 sm:w-6 sm:h-6"
                  style={{ color: active === i ? step.color : '#94a3b8' }}
                />
              </div>
              <span
                className="text-xs font-semibold transition-colors text-center leading-tight"
                style={{ color: active === i ? step.color : '#e2e8f0' }}
              >
                {step.label}
              </span>
            </button>
            {i < processSteps.length - 1 && (
              <div className="hidden lg:flex items-center">
                <svg width="28" height="12" viewBox="0 0 28 12" fill="none">
                  <line
                    x1="0" y1="6" x2="24" y2="6"
                    stroke={active === i ? '#00d2ff' : '#334155'}
                    strokeWidth="2"
                    strokeDasharray="4 3"
                    className={active === i ? 'flow-line' : ''}
                  />
                  <path d="M24 2 L28 6 L24 10" stroke={active === i ? '#00d2ff' : '#334155'} strokeWidth="2" fill="none" />
                </svg>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-8 p-5 sm:p-8 rounded-2xl glass-panel metallic-border shadow-xl shadow-black/50">
        <div className="flex items-center gap-3 mb-2.5">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg flex-shrink-0"
            style={{ background: `${processSteps[active].color}25`, border: `1px solid ${processSteps[active].color}40` }}
          >
            <Workflow size={20} style={{ color: processSteps[active].color }} />
          </div>
          <h4 className="font-bold text-white text-base sm:text-lg">
            Proceso: {processSteps[active].label}
          </h4>
        </div>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          ALIAN modela y automatiza este proceso con reglas de negocio definidas por el usuario,
          integrándolo con los demás procesos de la organización en tiempo real.
        </p>
        <div className="mt-4 flex items-center gap-2 text-xs sm:text-sm font-semibold" style={{ color: processSteps[active].color }}>
          <ShieldCheck size={16} className="flex-shrink-0" />
          <span>Se ajusta a las reglas de negocio propias</span>
          <ArrowRight size={14} className="flex-shrink-0" />
        </div>
      </div>
    </div>
  );
};

import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Sparkles, Cpu, Layers, ExternalLink } from 'lucide-react';
import { ParticleField } from './ParticleField';
import { RotatingText } from './RotatingText';

export const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-infinity-space text-white">
      {/* Background space elements */}
      <div className="absolute inset-0 grid-bg-animated opacity-30 pointer-events-none" />
      <ParticleField className="opacity-75" density={45} />

      {/* Cosmic infinity glow orbs (reducidos en móvil para evitar saturación GPU Android) */}
      <div className="absolute top-10 left-1/4 w-64 h-64 sm:w-[420px] sm:h-[420px] bg-cyan-500/15 rounded-full blur-[60px] sm:blur-[100px] sm:animate-float-slow pointer-events-none" />
      <div className="hidden sm:block absolute bottom-10 right-1/4 w-[450px] h-[450px] bg-purple-600/15 rounded-full blur-[110px] animate-float pointer-events-none" />
      <div className="hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-blue-600/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-3 text-center lg:text-left max-w-2xl mx-auto lg:mx-0">
            {/* Metallic badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel metallic-border text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-5 animate-fade-in-up shadow-lg shadow-cyan-950/40">
              <Sparkles size={14} className="text-cyan-400 flex-shrink-0" />
              <span>Software ERP Empresarial</span>
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse flex-shrink-0" />
            </div>

            <h1
              className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-white mb-5 animate-fade-in-up leading-tight"
              style={{ animationDelay: '0.08s' }}
            >
              <span className="text-gradient-animated text-4xl sm:text-6xl md:text-7xl font-black tracking-wider inline-block">
                ALIAN
              </span>
              <br />
              <span className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-slate-100 block mt-1">
                Integra todos los procesos de su{' '}
                <span className="block sm:inline-block min-h-[1.25em]">
                  <RotatingText
                    words={['empresa', 'negocio', 'organización', 'compañía']}
                    className="text-gradient-animated"
                  />
                </span>
              </span>
            </h1>

            <p
              className="text-sm sm:text-base md:text-lg text-slate-200 sm:text-slate-300 mb-7 sm:mb-10 leading-relaxed animate-fade-in-up"
              style={{ animationDelay: '0.16s' }}
            >
              Plataforma ERP integral que centraliza y automatiza su operación: contabilidad, tesorería,
              facturación, nómina e inventarios. <strong className="text-cyan-300 font-semibold">100% adaptable</strong> a las reglas particulares de su negocio,
              en tiempo real y desde cualquier dispositivo.
            </p>

            <div
              className="flex flex-col sm:flex-row items-stretch sm:items-center lg:items-start justify-center lg:justify-start gap-3.5 sm:gap-4 animate-fade-in-up"
              style={{ animationDelay: '0.24s' }}
            >
              <Link
                to="/alian"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 sm:px-9 py-3.5 rounded-xl bg-gradient-primary text-white font-semibold shadow-lg shadow-cyan-500/25 hover:shadow-cyan-400/40 active:scale-[0.98] transition-all btn-neon glow-primary min-h-[50px]"
              >
                Conocer ALIAN
                <ArrowRight size={18} />
              </Link>
              <a
                href="https://200.119.113.177"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 sm:px-9 py-3.5 rounded-xl bg-gradient-primary text-white font-semibold shadow-lg shadow-cyan-500/25 hover:shadow-cyan-400/40 active:scale-[0.98] transition-all btn-neon glow-primary min-h-[50px]"
              >
                <ExternalLink size={18} />
                Demo ERP ALIAN
              </a>
            </div>
          </div>

          {/* Logo with Cosmic Infinity Halo */}
          <div className="lg:col-span-2 flex justify-center animate-fade-in-up my-2 lg:my-0" style={{ animationDelay: '0.3s' }}>
            <div className="relative p-6 sm:p-8 rounded-3xl glass-panel metallic-border shadow-2xl shadow-cyan-950/50 group max-w-full">
              <div className="infinity-halo opacity-60 group-hover:opacity-85 transition-opacity" />
              <img
                src="/logo-alian.png"
                alt="ALIAN - Software ERP Integrado"
                className="relative z-10 h-28 sm:h-44 md:h-52 w-auto max-w-[75vw] object-contain transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </div>
        </div>

        {/* 3 Metallic Feature Highlights */}
        <div className="mt-12 sm:mt-20 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 max-w-5xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.36s' }}>
          {[
            { icon: Cpu, title: '100% Parametrizable', desc: 'Se adapta a las reglas particulares de su empresa sin necesidad de reprogramación.' },
            { icon: Layers, title: 'Gestión Integral', desc: 'Conecta las áreas operativa, administrativa, financiera y gerencial en un solo centro de datos.' },
            { icon: Shield, title: 'Acceso Web 24/7', desc: 'Información centralizada, segura y disponible en tiempo real desde cualquier lugar.' },
          ].map((item, i) => (
            <div
              key={i}
              className="p-5 sm:p-6 rounded-2xl glass-panel metallic-border hover:border-cyan-400/40 text-center transition-all hover-lift shadow-lg shadow-black/40 group"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-primary flex items-center justify-center mx-auto mb-3.5 sm:mb-4 shadow-lg shadow-cyan-500/25 group-hover:scale-110 transition-transform">
                <item.icon size={24} className="text-white" />
              </div>
              <h3 className="font-bold text-white text-base sm:text-lg mb-1.5 sm:mb-2">{item.title}</h3>
              <p className="text-sm text-slate-300 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

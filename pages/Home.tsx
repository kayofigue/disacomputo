import { Link } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { FeatureCard } from '../components/FeatureCard';
import { ProcessFlow } from '../components/ProcessFlow';
import { AnimatedCounter } from '../components/AnimatedCounter';
import {
  ArrowRight, Building2, TrendingUp, Users, BarChart3, Settings,
  HeadphonesIcon, Sparkles, Cpu, Layers, CheckCircle, Zap, ExternalLink
} from 'lucide-react';

const features = [
  { icon: Building2, title: 'ERP Integrado', description: 'Contabilidad, tesorería, facturación, cartera, nómina, inventarios y más en un solo sistema.' },
  { icon: TrendingUp, title: 'Flujo Total de Procesos', description: 'Modelamiento y caracterización de procesos de negocio con reglas definidas por el usuario.' },
  { icon: Users, title: 'Multi-empresa', description: 'Administre múltiples compañías desde una sola plataforma con información centralizada.' },
  { icon: BarChart3, title: 'Reportes en Línea', description: 'Información en tiempo real para toma de decisiones ágiles y oportunas.' },
  { icon: Settings, title: '100% Parametrizable', description: 'Se adapta a la operación particular de cada organización sin reprogramación.' },
  { icon: HeadphonesIcon, title: 'Soporte Especializado', description: 'Acompañamiento continuo con profesionales de las más altas calidades.' },
];

const stats = [
  { value: 30, suffix: '+', label: 'Años de experiencia' },
  { value: 100, suffix: '+', label: 'Proyectos exitosos' },
  { value: 12, suffix: '', label: 'Módulos integrados' },
  { value: 24, suffix: '/7', label: 'Disponibilidad' },
];

export const Home = () => (
  <>
    <Hero />

    {/* Process Flow Section */}
    <section className="relative py-14 sm:py-24 overflow-hidden bg-space-black border-y border-cyan-500/10">
      <div className="absolute inset-0 dot-pattern opacity-20" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-bold uppercase tracking-wider mb-3 sm:mb-4">
            <Zap size={14} className="text-cyan-400" />
            Flujo de Procesos
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white mb-3 sm:mb-4">
            Todos los procesos de su empresa{' '}
            <span className="text-gradient-animated">integrados</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            ALIAN cubre la totalidad de los procesos de la organización. Toque cada módulo para explorar cómo se integran en tiempo real.
          </p>
        </div>
        <ProcessFlow />
      </div>
    </section>

    {/* Features Section */}
    <section className="relative py-14 sm:py-24 bg-infinity-space">
      <div className="absolute inset-0 grid-bg opacity-25" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-bold uppercase tracking-wider mb-3 sm:mb-4">
            <Sparkles size={14} className="text-cyan-400" />
            Ventajas Principales
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white mb-3 sm:mb-4">
            ¿Por qué elegir <span className="text-gradient-animated">ALIAN</span>?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Más de 30 años de ingeniería continua garantizan una solución robusta, flexible y de alto rendimiento.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {features.map((f, i) => (
            <FeatureCard key={i} icon={f.icon} title={f.title} description={f.description} />
          ))}
        </div>
        <div className="text-center mt-10 sm:mt-12">
          <Link
            to="/alian"
            className="inline-flex items-center gap-2 text-cyan-300 font-semibold hover:text-cyan-200 hover:gap-3 transition-all min-h-[44px] px-5 py-2.5 rounded-xl glass-panel metallic-border hover:border-cyan-400/40"
          >
            Ver los 12 módulos <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>

    {/* Stats Section */}
    <section className="relative py-14 sm:py-24 overflow-hidden bg-[#02050c] border-y border-cyan-500/20">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute top-0 left-1/3 w-96 h-96 bg-cyan-500/10 rounded-full blur-[110px] animate-float-slow pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, i) => (
            <div key={i} className="text-center p-5 sm:p-7 rounded-2xl glass-panel metallic-border shadow-xl shadow-black/40">
              <div className="text-3xl sm:text-4xl md:text-5xl font-black text-gradient-animated mb-2">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-xs sm:text-sm text-slate-300 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Engineering Section */}
    <section className="relative py-14 sm:py-24 bg-space-black">
      <div className="absolute inset-0 dot-pattern opacity-20" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-300 text-xs font-bold uppercase tracking-wider mb-4">
              <Cpu size={14} className="text-purple-400" />
              Ingeniería de Información
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-white mb-4 sm:mb-6">
              Estándares Internacionales con{' '}
              <span className="text-gradient-animated">Metodología Propia</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6">
              En Disacomputo aplicamos en cada proyecto las mejores prácticas de ingeniería con estándares internacionales.
              Nuestra metodología propia nos permite controlar tareas, actividades, recursos y tiempos para asegurar el éxito total de la implementación.
            </p>
            <div className="flex flex-wrap gap-2.5 sm:gap-3 mb-8">
              {['ISO 9001', 'Mejores Prácticas', 'Metodología Propia', 'Innovación'].map((tag, i) => (
                <span key={i} className="px-3.5 py-1.5 rounded-lg glass-panel metallic-border text-cyan-300 text-xs font-semibold">
                  {tag}
                </span>
              ))}
            </div>
            <Link
              to="/company"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-primary text-white font-semibold shadow-lg shadow-cyan-500/25 hover:shadow-cyan-400/40 transition-all btn-neon min-h-[48px]"
            >
              Conocer más de la empresa <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 mt-4 lg:mt-0">
            {[
              { icon: Layers, title: 'Multi-nivel', desc: 'Operativo, administrativo y gerencial' },
              { icon: Cpu, title: 'Multi-motor', desc: 'Oracle, PostgreSQL, SQL Server y más' },
              { icon: Settings, title: 'Parametrizable', desc: 'Sin necesidad de reprogramación' },
              { icon: CheckCircle, title: '30+ Años', desc: 'Evolución e innovación continua' },
            ].map((item, i) => (
              <div key={i} className={`p-5 sm:p-6 rounded-2xl glass-panel metallic-border text-center hover:border-cyan-400/40 transition-all hover-lift shadow-lg shadow-black/40 ${i % 2 === 1 ? 'md:translate-y-6' : ''}`}>
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-primary flex items-center justify-center mx-auto mb-3 shadow-lg shadow-cyan-500/20">
                  <item.icon size={22} className="text-white" />
                </div>
                <h3 className="font-bold text-white text-sm sm:text-base mb-1.5">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* CTA Section */}
    <section className="relative py-16 sm:py-24 overflow-hidden bg-infinity-space border-t border-cyan-500/20">
      <div className="absolute inset-0 grid-bg-animated opacity-25 pointer-events-none" />
      <div className="hidden sm:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-cyan-500/15 rounded-full blur-[130px] pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="p-7 sm:p-12 md:p-16 rounded-3xl glass-panel metallic-border relative overflow-hidden shadow-2xl shadow-black/60 max-w-4xl mx-auto">
          <div className="infinity-halo opacity-40" />
          <div className="relative z-10">
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-white mb-4">
              Pruebe <span className="text-gradient-animated">ALIAN en vivo</span>
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed">
              Acceda a nuestras demostraciones en vivo y experimente el poder del sistema integrado de información.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-sm mx-auto sm:max-w-none">
              <a
                href="https://200.119.113.177"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-primary text-white font-semibold shadow-lg shadow-cyan-500/30 hover:shadow-cyan-400/50 active:scale-[0.98] transition-all btn-neon glow-primary min-h-[50px] text-base"
              >
                <ExternalLink size={18} />
                Demo ERP ALIAN
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  </>
);

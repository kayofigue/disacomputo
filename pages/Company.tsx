import { Timeline } from '../components/Timeline';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { Shield, Target, Award, Clock, Sparkles, TrendingUp } from 'lucide-react';

const values = [
  { icon: Shield, title: 'Trayectoria', desc: 'Desde 1992, más de 30 años de experiencia ininterrumpida en ingeniería de información.' },
  { icon: Target, title: 'Enfoque al Cliente', desc: 'Soluciones a la medida de cada organización, basadas en estudio cuidadoso de requerimientos.' },
  { icon: Award, title: 'Calidad', desc: 'Estándares internacionales y mejores prácticas de ingeniería en cada proyecto.' },
  { icon: Clock, title: 'Evolución Continua', desc: 'Innovación y actualización permanente para responder a los nuevos desafíos tecnológicos.' },
];

const timelineEvents = [
  { year: '1983', title: 'Inicio del Proyecto', description: 'Cesar Figueroa Pérez inicia el desarrollo con herramientas de cuarta generación, escogiendo Informix 4GL.' },
  { year: '1985', title: 'Versión 1.0 de Kalypso', description: 'Primera versión del sistema con módulos contables, tesorería, facturación e inventarios en UNIX.' },
  { year: '1992', title: 'Fundación de Disacomputo', description: 'Se constituye la compañía para ofrecer consultoría en procesos de negocio y soluciones de software.' },
  { year: '1996', title: 'Kalypso 3.0 - Ambiente Gráfico', description: 'Primera solución en ambiente gráfico cliente/servidor con Delphi y DB2/Informix.' },
  { year: '2000', title: 'PCASE 2000 / KS-21', description: 'Sistema basado en metadata: el mismo ejecutable se comporta distinto por cada cliente.' },
  { year: '2005', title: 'Kalypso en Java', description: 'Migración a plataforma Java/J2EE con PostgreSQL. Nace la versión web del sistema.' },
  { year: '2016', title: 'ALIAN Web', description: 'Publicación de documentos en JavaScript. El sistema corre completamente en navegador.' },
  { year: '2017', title: 'ALIAN - Reglas de Negocio', description: 'Usuarios finales modifican flujo de procesos y reglas de negocio mediante fórmulas tipo hoja de cálculo.' },
];

const successCases = [
  { year: '1983', client: 'Molinos San Luis', type: 'Software corporativo' },
  { year: '1985', client: 'Sotracor', type: 'Software corporativo' },
  { year: '1992', client: 'Ferreterías CIDEMA', type: 'Software corporativo' },
  { year: '1995', client: 'CONFABOY', type: 'Caja de Compensación' },
  { year: '1997', client: 'Transportes TANCO S.A.', type: 'Software corporativo' },
  { year: '2000', client: 'ALTE S.A.', type: 'Transportadora y Distribuidora' },
  { year: '2005', client: 'Corporación el Minuto de Dios', type: 'Cartera financiera' },
  { year: '2006', client: 'Exxe Logística Carga Expresa', type: 'Transporte masivo' },
];

export const Company = () => (
  <>
    {/* Hero */}
    <section className="relative overflow-hidden bg-infinity-space py-16 md:py-24 text-white">
      <div className="absolute inset-0 grid-bg opacity-25" />
      <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-cyan-500/15 rounded-full blur-[110px] animate-float-slow pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel metallic-border text-cyan-300 text-xs font-bold uppercase tracking-wider mb-4 border border-cyan-500/30">
            <Sparkles size={14} className="text-cyan-400" />
            Nuestra Empresa
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-6">
            <span className="text-gradient-animated">Disacomputo</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Compañía del sector de ingeniería de información, con más de 30 años de experiencia,
            dedicada a ofrecer el mejor servicio de consultoría sobre los procesos de negocio
            inherentes a cada organización.
          </p>
        </div>
      </div>
    </section>

    {/* Values */}
    <section className="py-16 sm:py-24 bg-space-black border-y border-cyan-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <div key={i} className="group p-6 rounded-2xl glass-panel metallic-border hover:border-cyan-400/40 text-center transition-all hover-lift shadow-lg shadow-black/40">
              <div className="w-14 h-14 rounded-2xl bg-cyan-950/60 border border-cyan-500/30 flex items-center justify-center mx-auto mb-4 group-hover:bg-gradient-primary group-hover:text-white group-hover:shadow-lg group-hover:shadow-cyan-500/30 transition-all">
                <v.icon size={26} className="text-cyan-400 group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-bold text-white text-base sm:text-lg mb-2">{v.title}</h3>
              <p className="text-sm text-slate-300 leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Stats */}
    <section className="relative py-16 sm:py-24 overflow-hidden bg-[#02050c] border-b border-cyan-500/20">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {[
            { value: 30, suffix: '+', label: 'Años' },
            { value: 100, suffix: '+', label: 'Proyectos' },
            { value: 8, suffix: '', label: 'Casos de éxito' },
            { value: 40, suffix: '+', label: 'Años de innovación' },
          ].map((stat, i) => (
            <div key={i} className="text-center p-6 rounded-2xl glass-panel metallic-border shadow-xl shadow-black/40">
              <div className="text-4xl font-black text-gradient-animated mb-2">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-sm text-slate-300 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Success Cases */}
    <section className="py-16 sm:py-24 bg-space-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-300 text-xs font-bold uppercase tracking-wider mb-4">
          <TrendingUp size={14} className="text-purple-400" />
          Casos de Éxito
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-8">
          Organizaciones que confían en nosotros
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {successCases.map((c, i) => (
            <div key={i} className="group p-5 rounded-2xl glass-panel metallic-border hover:border-cyan-400/40 transition-all hover-lift shadow-lg shadow-black/40">
              <div className="flex items-center justify-between mb-3">
                <span className="px-2.5 py-0.5 rounded-md bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-bold">
                  {c.year}
                </span>
                <span className="text-xs text-slate-400">{c.type}</span>
              </div>
              <h3 className="font-bold text-white text-sm sm:text-base">{c.client}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* History Timeline */}
    <section className="py-16 sm:py-24 bg-[#02050c] border-t border-cyan-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-bold uppercase tracking-wider mb-4">
          <Clock size={14} className="text-cyan-400" />
          Historia
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-8">
          Nuestra <span className="text-gradient-animated">trayectoria</span>
        </h2>
        <div className="max-w-3xl">
          <Timeline events={timelineEvents} />
        </div>
      </div>
    </section>
  </>
);

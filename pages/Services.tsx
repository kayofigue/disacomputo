import { ServiceCard } from '../components/ServiceCard';
import {
  Settings, Code, BarChart3, RefreshCw, Cpu, Users, ClipboardCheck,
  Sparkles, Zap
} from 'lucide-react';

const services = [
  {
    icon: Settings,
    title: 'Implementación ERP',
    description: 'Implementación de ALIAN adaptado a los procesos de su organización. Incluye parametrización, migración de datos, capacitación y puesta en producción.',
    items: [
      'Análisis de procesos y requerimientos',
      'Configuración y parametrización del sistema',
      'Migración de datos desde sistemas anteriores',
      'Capacitación de usuarios finales',
      'Acompañamiento en producción',
    ],
  },
  {
    icon: Code,
    title: 'Desarrollo de Software a la Medida',
    description: 'Nuevos aplicativos o programas que respondan a necesidades muy específicas de su organización.',
    items: [
      'Desarrollo sobre Informix, Java, Delphi y J2EE',
      'Bases de datos: Oracle, PostgreSQL, SQL Server, DB2, Informix, Sybase',
      'Plataformas: UNIX, Linux, AIX, Windows Server',
      'Integración con sistemas existentes',
    ],
  },
  {
    icon: BarChart3,
    title: 'Análisis de Datos',
    description: 'Transformamos datos en información valiosa para la toma de decisiones estratégicas.',
    items: [
      'Dashboard e indicadores de gestión',
      'Minería de datos y Business Intelligence',
      'Reportes ejecutivos personalizados',
      'Análisis predictivo',
    ],
  },
  {
    icon: RefreshCw,
    title: 'Optimización de Procesos',
    description: 'Estudio y rediseño de procesos de negocio para maximizar la eficiencia operativa.',
    items: [
      'Modelamiento y caracterización de procesos',
      'Identificación de cuellos de botella',
      'Automatización de actividades repetitivas',
      'Mejora de tiempos de respuesta',
    ],
  },
  {
    icon: Cpu,
    title: 'Automatización',
    description: 'Automatización de procesos y flujos de trabajo para reducir costos operativos.',
    items: [
      'Automatización de procesos administrativos',
      'Flujos de aprobación digitales',
      'Integración de sistemas',
      'Reducción de intervención manual',
    ],
  },
  {
    icon: Users,
    title: 'Consultoría Organizacional',
    description: 'Asesoría especializada en la planeación y diseño de soluciones tecnológicas.',
    items: [
      'Evaluaciones técnicas en licitaciones',
      'Diseño de soluciones tecnológicas',
      'Planeación estratégica de TI',
      'Gestión de cambios organizacionales',
    ],
  },
  {
    icon: ClipboardCheck,
    title: 'Interventoría',
    description: 'Supervisión técnica y de ingeniería para el buen desarrollo de proyectos.',
    items: [
      'Supervisión técnica de proyectos',
      'Control de tiempos y recursos',
      'Evaluación de cumplimiento',
      'Aseguramiento de calidad',
    ],
  },
];

export const Services = () => (
  <>
    {/* Hero */}
    <section className="relative overflow-hidden bg-infinity-space py-16 md:py-24 text-white">
      <div className="absolute inset-0 grid-bg opacity-25" />
      <div className="absolute top-0 left-0 w-[450px] h-[450px] bg-cyan-500/15 rounded-full blur-[110px] animate-float pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel metallic-border text-cyan-300 text-xs font-bold uppercase tracking-wider mb-4 border border-cyan-500/30">
            <Zap size={14} className="text-cyan-400" />
            Servicios
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-6">
            Soluciones <span className="text-gradient-animated">integrales</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Disacomputo ofrece servicios integrales de ingeniería de información, cubriendo las ramas de
            ingeniería de software, ingeniería industrial y automatización.
          </p>
        </div>
      </div>
    </section>

    {/* Services Grid */}
    <section className="py-16 sm:py-24 bg-space-black border-t border-cyan-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {services.map((s, i) => (
            <ServiceCard key={i} icon={s.icon} title={s.title} description={s.description} items={s.items} />
          ))}
        </div>
      </div>
    </section>
  </>
);

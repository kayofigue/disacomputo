import { useState } from 'react';
import { ModuleCard } from '../components/ModuleCard';
import {
  FileText, DollarSign, CreditCard, Receipt, PiggyBank, Calculator,
  Package, ShoppingCart, KeyRound, Truck, Warehouse, Users,
  Globe, Database, Server, Cpu, ExternalLink, CheckCircle,
  Sparkles, Zap, Workflow, Sliders, ShieldCheck
} from 'lucide-react';
import { ParticleField } from '../components/ParticleField';

const allModules = [
  { icon: FileText, title: 'Facturación Electrónica DIAN', description: 'Cumplimiento normativo con la DIAN. Facturación electrónica, documentos equivalentes y nómina electrónica.', category: 'operativo' },
  { icon: DollarSign, title: 'Contabilidad', description: 'Gestión contable completa con PGCP, libros oficiales, centros de costo y reportes financieros.', category: 'financiero' },
  { icon: CreditCard, title: 'Tesorería y Bancos', description: 'Control de flujo de efectivo, conciliación bancaria, medios magnéticos y gestión de inversiones.', category: 'financiero' },
  { icon: Receipt, title: 'Cuentas por Cobrar', description: 'Administración de cartera, gestión de cobro, intereses, aging y provisiones.', category: 'financiero' },
  { icon: PiggyBank, title: 'Cuentas por Pagar', description: 'Gestión de proveedores, programación de pagos, retenciones y reportes tributarios.', category: 'financiero' },
  { icon: Calculator, title: 'Presupuesto', description: 'Elaboración y seguimiento presupuestal con control de ejecución por centros de gestión.', category: 'financiero' },
  { icon: Users, title: 'Nómina', description: 'Liquidación de nómina, seguridad social, parafiscales, provisiones y certificados.', category: 'administrativo' },
  { icon: Package, title: 'Inventarios', description: 'Control de existencias, valoración, costos, conteos cíclicos y trazabilidad.', category: 'operativo' },
  { icon: ShoppingCart, title: 'Compras e Importaciones', description: 'Gestión de órdenes de compra, cotizaciones, importaciones y control de proveedores.', category: 'operativo' },
  { icon: KeyRound, title: 'Control de Acceso', description: 'Roles, permisos por actividad, auditoría de acceso y seguridad de la información.', category: 'sistema' },
  { icon: Truck, title: 'TMS - Transporte', description: 'Gestión de Transporte: planificación, tracking, liquidación de fletes y reportes.', category: 'operativo' },
  { icon: Warehouse, title: 'WMS - Bodegas', description: 'Gestión de Centros de Distribución: recepción, ubicación, picking y despacho.', category: 'operativo' },
];

const categories = [
  { id: 'all', label: 'Todos' },
  { id: 'operativo', label: 'Operativo' },
  { id: 'financiero', label: 'Financiero' },
  { id: 'administrativo', label: 'Administrativo' },
  { id: 'sistema', label: 'Sistema' },
];

const techFeatures = [
  { icon: Globe, title: 'Acceso Web', desc: 'Funciona en cualquier navegador sin instalación de cliente. Acceso remoto desde cualquier ubicación.' },
  { icon: Database, title: 'Multi-motor BD', desc: 'Soporta Oracle, PostgreSQL, SQL Server, Informix, DB2, MySQL y Sybase.' },
  { icon: Server, title: 'Multi-plataforma', desc: 'Corre sobre UNIX, Linux, AIX y Windows Server.' },
  { icon: Cpu, title: 'Flujo de Procesos', desc: 'Modelamiento de procesos con reglas de negocio definidas por el usuario final.' },
];

const customizableFeatures = [
  { icon: Sliders, title: 'Reglas de Negocio', desc: 'Usuarios finales definen reglas mediante fórmulas tipo hoja de cálculo, sin programación.' },
  { icon: Workflow, title: 'Flujos de Procesos', desc: 'Modele y caracterice cada proceso de negocio según la operación particular de su organización.' },
  { icon: ShieldCheck, title: 'Seguridad por Roles', desc: 'Permisos granulares por actividad y pantalla. Auditoría completa de acceso y cambios.' },
  { icon: Zap, title: 'Respuesta Inmediata', desc: 'Cambios en la configuración se reflejan inmediatamente en todo el sistema, sin reinicios.' },
];

export const Alian = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredModules = activeCategory === 'all'
    ? allModules
    : allModules.filter(m => m.category === activeCategory);

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-infinity-space py-12 sm:py-20 md:py-28 text-white">
        <div className="absolute inset-0 grid-bg-animated opacity-30" />
        <ParticleField density={40} className="opacity-60" />
        <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-cyan-500/15 rounded-full blur-[110px] animate-float-slow pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-600/15 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel metallic-border text-cyan-300 text-xs font-bold uppercase tracking-wider mb-4 border border-cyan-500/30">
              <Sparkles size={14} className="text-cyan-400" />
              Software ERP Integrado
            </div>
            <div className="relative inline-block mb-4">
              <div className="infinity-halo opacity-50" />
              <img src="/logo-alian.png" alt="ALIAN" className="relative z-10 h-14 sm:h-16 md:h-20" />
            </div>
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white mb-4 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              <span className="text-gradient-animated">ALIAN</span>
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-slate-300 leading-relaxed mb-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              Solución ERP que integra todas las áreas de su compañía: operativa, administrativa, financiera y gerencial.
              Diseñado para adaptarse con precisión a las reglas de negocio de su organización, permitiendo una gestión ágil,
              centralizada y 100% en tiempo real.
            </p>
            <div className="flex flex-wrap gap-2.5 sm:gap-3 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl glass-panel metallic-border text-emerald-400 text-xs font-semibold">
                <CheckCircle size={14} /> ERP Integrado
              </div>
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl glass-panel metallic-border text-cyan-300 text-xs font-semibold">
                <CheckCircle size={14} /> Facturación DIAN
              </div>
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl glass-panel metallic-border text-amber-300 text-xs font-semibold">
                <CheckCircle size={14} /> Nómina y RRHH
              </div>
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl glass-panel metallic-border text-purple-300 text-xs font-semibold">
                <CheckCircle size={14} /> Inventarios y WMS
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Se adapta a su empresa Section */}
      <section className="relative py-14 sm:py-24 overflow-hidden bg-[#02050c] border-y border-cyan-500/20">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[300px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-bold uppercase tracking-wider mb-3 sm:mb-4">
              <Sliders size={14} className="text-cyan-400" />
              Flexibilidad Total
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-white mb-3 sm:mb-4">
              Se adapta a <span className="text-gradient-animated">su empresa</span>, no al revés
            </h2>
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
              ALIAN no le exige cambiar sus procesos. El sistema se parametriza para ajustarse a su modelo operativo sin necesidad de costosas reprogramaciones.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {customizableFeatures.map((f, i) => (
              <div key={i} className="p-6 rounded-2xl glass-panel metallic-border hover:border-cyan-400/40 transition-all hover-lift shadow-lg shadow-black/40 group">
                <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center mb-4 shadow-lg shadow-cyan-500/25 group-hover:scale-110 transition-transform">
                  <f.icon size={22} className="text-white" />
                </div>
                <h3 className="font-bold text-white text-base mb-1.5">{f.title}</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modules Section with Filter */}
      <section className="py-16 sm:py-24 bg-space-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-300 text-xs font-bold uppercase tracking-wider mb-4">
              <Workflow size={14} className="text-purple-400" />
              Módulos del Sistema
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-4">
              12 módulos que cubren <span className="text-gradient-animated">todos los procesos</span>
            </h2>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all min-h-[42px] ${
                  activeCategory === cat.id
                    ? 'bg-gradient-primary text-white shadow-lg shadow-cyan-500/25 btn-neon'
                    : 'glass-panel metallic-border text-slate-300 hover:text-white hover:border-cyan-400/40 active:bg-cyan-500/10'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
            {filteredModules.map((m, i) => (
              <ModuleCard key={i} icon={m.icon} title={m.title} description={m.description} />
            ))}
          </div>
        </div>
      </section>

      {/* Tech Features Section */}
      <section className="py-16 sm:py-24 bg-[#02050c] border-y border-cyan-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-bold uppercase tracking-wider mb-4">
              <Cpu size={14} className="text-cyan-400" />
              Arquitectura Tecnológica
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white mb-2">Características Técnicas</h2>
            <p className="text-slate-300">Plataforma robusta y de misión crítica</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {techFeatures.map((t, i) => (
              <div key={i} className="group p-6 rounded-2xl glass-panel metallic-border hover:border-cyan-400/40 transition-all hover-lift shadow-lg shadow-black/40">
                <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center mb-4 shadow-lg shadow-cyan-500/20 group-hover:scale-110 transition-transform">
                  <t.icon size={24} className="text-white" />
                </div>
                <h3 className="font-bold text-white mb-2">{t.title}</h3>
                <p className="text-sm text-slate-300">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo CTA */}
      <section className="relative py-16 sm:py-24 overflow-hidden bg-infinity-space">
        <div className="absolute inset-0 grid-bg-animated opacity-25 pointer-events-none" />
        <div className="hidden sm:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[280px] bg-cyan-500/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-7 sm:p-10 md:p-14 rounded-3xl glass-panel metallic-border relative overflow-hidden shadow-2xl shadow-black/60">
            <div className="infinity-halo opacity-40" />
            <div className="relative z-10">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-4">Pruebe ALIAN en vivo</h2>
              <p className="text-slate-300 max-w-xl mb-8 text-sm sm:text-base leading-relaxed">
                Acceda a nuestras demostraciones en vivo y experimente el poder del sistema integrado de información.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-sm sm:max-w-none">
                <a
                  href="https://200.119.113.177"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-primary text-white font-semibold shadow-lg shadow-cyan-500/30 hover:shadow-cyan-400/50 active:scale-[0.98] transition-all btn-neon glow-primary min-h-[50px]"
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
};

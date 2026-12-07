import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Hexagon, Phone, ExternalLink } from 'lucide-react';
import { ScrollProgress } from './ScrollProgress';

const NAV_ITEMS = [
  { label: 'Inicio', path: '/' },
  { label: 'Compañía', path: '/company' },
  { label: 'ALIAN', path: '/alian' },
  { label: 'Servicios', path: '/services' },
  { label: 'Contacto', path: '/contact' },
];

export const Layout = ({ children }: { children: React.ReactNode }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  // Cerrar menú al cambiar de ruta y hacer scroll arriba
  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // Bloquear scroll del fondo cuando el menú móvil está abierto
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <div className="min-h-[100dvh] flex flex-col bg-space-black text-slate-100">
      <ScrollProgress />

      <header className="sticky top-0 z-50 glass-panel border-b border-cyan-500/20 shadow-lg shadow-black/50">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-2">
            <Link to="/" className="flex items-center gap-2 group min-w-0">
              <div className="relative w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-primary flex items-center justify-center shadow-lg shadow-cyan-500/30 group-hover:shadow-cyan-400/50 transition-all flex-shrink-0">
                <Hexagon size={18} className="text-white sm:w-[22px] sm:h-[22px]" fill="white" />
              </div>
              <div className="flex items-center gap-1.5 sm:gap-3 min-w-0">
                <span className="text-sm sm:text-lg font-bold text-white tracking-tight truncate">Disacomputo</span>
                <div className="h-4 sm:h-5 w-px bg-slate-700 flex-shrink-0" />
                <img
                  src="/logo-alian.png"
                  alt="ALIAN"
                  className="h-4 sm:h-6 w-auto flex-shrink-0 transition-transform group-hover:scale-105"
                />
              </div>
            </Link>

            <nav className="hidden md:flex items-center gap-1">
              {NAV_ITEMS.map(item => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    location.pathname === item.path
                      ? 'text-cyan-300 font-bold'
                      : 'text-slate-300 hover:text-cyan-400'
                  }`}
                >
                  {location.pathname === item.path && (
                    <span className="absolute inset-0 bg-cyan-500/15 rounded-lg border border-cyan-400/30" />
                  )}
                  <span className="relative">{item.label}</span>
                  {location.pathname === item.path && (
                    <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_#00f2fe]" />
                  )}
                </Link>
              ))}
              <a
                href="tel:+5716013081420"
                className="ml-3 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-primary text-white text-sm font-semibold shadow-lg shadow-cyan-500/20 hover:shadow-xl hover:shadow-cyan-400/30 transition-all btn-neon"
              >
                <Phone size={16} />
                <span className="hidden lg:inline">601 308 1420</span>
              </a>
            </nav>

            <div className="flex md:hidden items-center gap-1.5 flex-shrink-0">
              <a
                href="tel:+5716013081420"
                aria-label="Llamar a Disacomputo"
                className="p-2 text-cyan-400 hover:bg-cyan-500/10 rounded-xl transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
              >
                <Phone size={19} />
              </a>
              <button
                type="button"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label={mobileOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
                aria-expanded={mobileOpen}
                className="p-2 rounded-xl text-slate-100 hover:bg-white/10 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center border border-white/10"
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Menú móvil fuera del <header> para que backdrop-filter no atrape position: fixed en Android */}
      {mobileOpen && (
        <div className="fixed inset-0 top-16 z-50 md:hidden animate-fade-in">
          <div
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 border-b border-cyan-500/25 bg-[#060b16] shadow-2xl max-h-[calc(100dvh-4rem)] overflow-y-auto">
            <nav className="px-4 py-4 space-y-1.5">
              {NAV_ITEMS.map(item => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center px-4 py-3 rounded-xl text-base font-bold transition-all min-h-[48px] ${
                    location.pathname === item.path
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40'
                      : 'text-slate-100 hover:bg-white/5 active:bg-cyan-500/10'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-3 mt-3 border-t border-white/10 space-y-2.5">
                <a
                  href="https://200.119.113.177"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3.5 px-4 rounded-xl bg-gradient-primary text-white font-semibold text-center shadow-lg shadow-cyan-500/25 active:scale-[0.98] transition-transform min-h-[48px] btn-neon"
                >
                  <ExternalLink size={17} />
                  Demo ERP ALIAN
                </a>
                <a
                  href="tel:+5716013081420"
                  className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl border border-white/15 bg-white/5 text-slate-100 font-semibold text-sm text-center min-h-[46px]"
                >
                  <Phone size={16} /> PBX: (+571) 601 308 1420
                </a>
              </div>
            </nav>
          </div>
        </div>
      )}

      <main className="flex-1">{children}</main>

      <footer className="relative bg-[#02050c] text-slate-400 border-t border-cyan-500/20 overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-25 pointer-events-none" />
        <div className="hidden sm:block absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="hidden sm:block absolute bottom-0 right-1/4 w-80 h-80 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-9 h-9 rounded-lg bg-gradient-primary flex items-center justify-center shadow-lg shadow-cyan-500/30">
                  <Hexagon size={20} className="text-white" fill="white" />
                </div>
                <span className="text-lg font-bold text-white tracking-tight">Disacomputo</span>
              </div>
              <div className="flex items-center gap-2 mb-3">
                <img src="/logo-alian.png" alt="ALIAN" className="h-6 w-auto" />
              </div>
              <p className="text-sm text-slate-300 leading-relaxed max-w-md">
                Sistema de información de procesos de negocio que se ajusta a las reglas de negocio propias. Más de 30 años de
                experiencia en ingeniería de información con soluciones ERP integradas con ALIAN.
              </p>
              <div className="mt-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/40 border border-cyan-500/30">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_#00f2fe]" />
                <span className="text-xs text-cyan-300 font-semibold tracking-wide">Sistema activo 24/7 en la nube</span>
              </div>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-4">Navegación</h3>
              <ul className="space-y-2.5">
                {NAV_ITEMS.map(item => (
                  <li key={item.path}>
                    <Link to={item.path} className="text-sm text-slate-300 hover:text-cyan-400 transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-4">Contacto</h3>
              <ul className="space-y-2 text-sm text-slate-300">
                <li className="text-slate-300">Diagonal 83 # 82-46, Bogotá D.C.</li>
                <li>PBX: (+571) 601 308 1420</li>
                <li>Cel: (+57) 301 207 8068</li>
                <li>
                  <a href="mailto:correo@disacomputo.com" className="hover:text-cyan-400 transition-colors text-slate-300 hover:underline">
                    correo@disacomputo.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-10 pt-6 border-t border-white/10 text-center text-xs text-slate-400">
            &copy; {new Date().getFullYear()} Disacomputo. Todos los derechos reservados. ALIAN es una marca registrada.
          </div>
        </div>
      </footer>
    </div>
  );
};

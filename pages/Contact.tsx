import { ContactForm } from '../components/ContactForm';
import { MapPin, Phone, Mail, Clock, Sparkles } from 'lucide-react';

export const Contact = () => (
  <>
    {/* Hero */}
    <section className="relative overflow-hidden bg-infinity-space py-16 md:py-24 text-white">
      <div className="absolute inset-0 grid-bg opacity-25" />
      <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-cyan-500/15 rounded-full blur-[110px] animate-float-slow pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel metallic-border text-cyan-300 text-xs font-bold uppercase tracking-wider mb-4 border border-cyan-500/30">
            <Sparkles size={14} className="text-cyan-400" />
            Contacto
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-6">
            Hablemos de su <span className="text-gradient-animated">proyecto</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Estamos listos para atender sus requerimientos. Permítanos conocer sus necesidades y le
            brindaremos la solución más adecuada para su organización.
          </p>
        </div>
      </div>
    </section>

    {/* Contact Section */}
    <section className="py-16 sm:py-24 bg-space-black border-t border-cyan-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-xl sm:text-2xl font-bold text-white">Información de Contacto</h2>
            <div className="space-y-4">
              {[
                { icon: MapPin, title: 'Dirección', lines: ['Diagonal 83 # 82-46, Bogotá D.C., Colombia'] },
                { icon: Phone, title: 'Teléfono', lines: ['PBX: (+571) 601 308 1420', 'Celular: (+57) 301 207 8068'] },
                { icon: Mail, title: 'Correo Electrónico', lines: ['correo@disacomputo.com'], link: true },
                { icon: Clock, title: 'Horario', lines: ['Lunes a Viernes: 8:00 AM - 6:00 PM', 'Sábados: 8:00 AM - 1:00 PM'] },
              ].map((item, i) => (
                <div key={i} className="group flex items-start gap-4 p-5 rounded-2xl glass-panel metallic-border hover:border-cyan-400/40 transition-all hover-lift shadow-lg shadow-black/40">
                  <div className="w-11 h-11 rounded-xl bg-cyan-950/60 border border-cyan-500/30 flex items-center justify-center flex-shrink-0 group-hover:bg-gradient-primary transition-all">
                    <item.icon size={20} className="text-cyan-400 group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-white mb-1">{item.title}</h3>
                    {item.lines.map((line, j) => (
                      <p key={j} className="text-sm text-slate-300">
                        {item.link ? (
                          <a href={`mailto:${line}`} className="text-cyan-300 font-semibold hover:underline">{line}</a>
                        ) : line}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-2xl overflow-hidden glass-panel metallic-border h-64 shadow-lg shadow-black/40">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3976.5!2d-74.1!3d4.7!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNMOcNDInMDAuMCJOIDc0w7AwNycwMC4wIlc!5e0!3m2!1sen!2sco!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación Disacomputo"
                className="grayscale opacity-80 invert-[0.88] hover:opacity-100 transition-opacity"
              />
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="p-6 sm:p-8 md:p-10 rounded-3xl glass-panel metallic-border shadow-2xl shadow-black/50">
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-6">Envíenos un Mensaje</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  </>
);

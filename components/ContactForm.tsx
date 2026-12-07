import { useState, FormEvent } from 'react';
import { Send, CheckCircle } from 'lucide-react';

export const ContactForm = () => {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent('Contacto desde Sitio Web Disacomputo');
    const body = encodeURIComponent(
      `Nombre: ${form.name}\nEmail: ${form.email}\nTeléfono: ${form.phone}\n\nMensaje:\n${form.message}`
    );
    window.location.href = `mailto:correo@disacomputo.com?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  };

  if (sent) {
    return (
      <div className="p-8 rounded-xl bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-center">
        <CheckCircle size={48} className="text-green-500 mx-auto mb-4" />
        <h3 className="text-lg font-bold text-green-800 dark:text-green-300">Mensaje enviado</h3>
        <p className="text-sm text-green-600 dark:text-green-400 mt-1">Seremos redirigidos a su cliente de correo.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-200 mb-1.5">Nombre</label>
          <input
            type="text"
            required
            value={form.name}
            onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
            className="w-full px-4 py-3 rounded-xl border border-cyan-500/20 bg-[#080d1a] text-white placeholder-slate-400 text-base focus:ring-2 focus:ring-cyan-400/40 focus:border-cyan-400 transition-all min-h-[48px]"
            placeholder="Su nombre"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-200 mb-1.5">Email</label>
          <input
            type="email"
            required
            value={form.email}
            onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
            className="w-full px-4 py-3 rounded-xl border border-cyan-500/20 bg-[#080d1a] text-white placeholder-slate-400 text-base focus:ring-2 focus:ring-cyan-400/40 focus:border-cyan-400 transition-all min-h-[48px]"
            placeholder="correo@ejemplo.com"
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-200 mb-1.5">Teléfono</label>
        <input
          type="tel"
          value={form.phone}
          onChange={e => setForm(p => ({ ...p, phone: e.target.value }))}
          className="w-full px-4 py-3 rounded-xl border border-cyan-500/20 bg-[#080d1a] text-white placeholder-slate-400 text-base focus:ring-2 focus:ring-cyan-400/40 focus:border-cyan-400 transition-all min-h-[48px]"
          placeholder="+57 301 207 8068"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-200 mb-1.5">Mensaje</label>
        <textarea
          required
          rows={4}
          value={form.message}
          onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
          className="w-full px-4 py-3 rounded-xl border border-cyan-500/20 bg-[#080d1a] text-white placeholder-slate-400 text-base focus:ring-2 focus:ring-cyan-400/40 focus:border-cyan-400 transition-all resize-none"
          placeholder="¿En qué podemos ayudarle?"
        />
      </div>
      <button
        type="submit"
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-primary text-white font-semibold shadow-lg shadow-cyan-500/25 hover:shadow-xl hover:shadow-cyan-400/40 active:scale-[0.98] transition-all btn-neon glow-primary min-h-[48px]"
      >
        <Send size={16} />
        Enviar Mensaje
      </button>
    </form>
  );
};

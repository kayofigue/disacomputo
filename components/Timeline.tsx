interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

interface TimelineProps {
  events: TimelineEvent[];
}

export const Timeline = ({ events }: TimelineProps) => (
  <div className="relative">
    <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400 via-cyan-500/30 to-transparent" />
    <div className="space-y-6 sm:space-y-8">
      {events.map((event, i) => (
        <div key={i} className="relative pl-10 sm:pl-12 group">
          <div className="absolute left-2.5 top-1.5 w-3.5 h-3.5 rounded-full border-2 border-cyan-400 bg-space-black group-hover:bg-cyan-400 transition-colors group-hover:shadow-[0_0_12px_#00f2fe]" />
          <div className="absolute left-0 top-0 w-9 h-9 rounded-full bg-cyan-400/0 group-hover:bg-cyan-400/10 transition-colors -z-10 group-hover:scale-150" />
          <div className="p-4 sm:p-5 rounded-2xl glass-panel metallic-border group-hover:border-cyan-400/40 transition-all shadow-lg shadow-black/40">
            <span className="inline-block px-3 py-0.5 rounded-md bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-bold mb-1.5">
              {event.year}
            </span>
            <h3 className="font-bold text-white text-base sm:text-lg">{event.title}</h3>
            <p className="text-sm text-slate-300 mt-1 leading-relaxed">{event.description}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

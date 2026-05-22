export default function StatsSection() {
  return (
    <section className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-[24px] reveal">
      <div className="text-center p-6 glass-card rounded-2xl group overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <p className="font-display-lg text-primary mb-1">98%</p>
        <p className="font-label-caps text-text-dim">Plan Adherence</p>
      </div>
      <div className="text-center p-6 glass-card rounded-2xl group overflow-hidden">
        <div className="absolute inset-0 bg-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <p className="font-display-lg text-secondary mb-1">Lucknow</p>
        <p className="font-label-caps text-text-dim">Primary Node</p>
      </div>
      <div className="text-center p-6 glass-card rounded-2xl group overflow-hidden">
        <div className="absolute inset-0 bg-tertiary/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <p className="font-display-lg text-tertiary mb-1">0.4s</p>
        <p className="font-label-caps text-text-dim">Latency</p>
      </div>
      <div className="text-center p-6 glass-card rounded-2xl group overflow-hidden">
        <div className="absolute inset-0 bg-on-surface/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <p className="font-display-lg text-on-surface mb-1">Live</p>
        <p className="font-label-caps text-text-dim">Diagnostic Engine</p>
      </div>
    </section>
  );
}

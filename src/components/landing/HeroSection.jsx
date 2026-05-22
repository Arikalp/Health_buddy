export default function HeroSection() {
  return (
    <section className="text-center mb-24 relative reveal">
      <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary mb-8 animate-float">
        <span
          className="material-symbols-outlined text-[16px]"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          bolt
        </span>
        <span className="font-label-caps text-label-caps tracking-widest">
          Next-Gen Bio-Intelligence
        </span>
      </div>
      <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg max-w-4xl mx-auto mb-6 bg-gradient-to-b from-on-surface to-on-surface-variant bg-clip-text text-transparent">
        Hyperlocal AI Health Plans for{" "}
        <span className="text-primary drop-shadow-[0_0_16px_rgba(6,182,212,0.35)]">
          Lucknow
        </span>
      </h1>
      <p className="font-body-lg text-body-lg text-text-dim max-w-2xl mx-auto mb-10">
        Affordable diet, fitness, and wellness guidance tailored for the
        working-class communities of Gomti Nagar, Aliganj, and beyond.
      </p>
      <div className="flex flex-col md:flex-row items-center justify-center gap-6">
        <div className="glowing-border-wrap">
          <button className="px-10 py-4 rounded-[calc(1rem-1px)] bg-primary text-on-primary font-headline-sm text-headline-sm hover:shadow-[0_0_30px_rgba(78,222,163,0.4)] transition-all relative z-10">
            Start Your Journey
          </button>
        </div>
        <div className="flex items-center gap-3 glass-card px-6 py-3 rounded-xl">
          <div className="flex -space-x-3">
            <img
              alt="User"
              className="w-8 h-8 rounded-full border-2 border-background"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuASM8t5QAZSrwMp1YXh8R4qtITGmRkF3FZqmGkFHwPpj2JkXLOpDovO_4Vu4jMZ4Sd-W0HWLiCM9oJfv-Taxieu8RNLJAYuWcMmerLLZIpNlAJVZ_eg1PnIENzyD7CVh2SoW6gROk0tN9mqAX3Kb8XJmFnJkk9_NwUe6qkZBZN7zPrRmzokuUN2gk41cRPjIbLnfindbQjF2FnmgJ-0PE7pTrzPBifC2fV0JVQvZ-DnZBZg5zPU6peuym_87FdoY7EDJYW70Q"
            />
            <img
              alt="User"
              className="w-8 h-8 rounded-full border-2 border-background"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDIvT3NsyQLnKsqXb3wbnmAvG5fKrj4yxvS9HyLHvWtWtyOMzPObWeaIx0LKOLQvuiZKEZvto5ubIL-4HfqO6xGN94BrvI2eYc_vGvbIwq83-7W7QEK9bnILxM9lmweLd_ZGCOHbmJI0p0XJFv-MKm1tnTO6FTMUVHQXYoYO7rhcY_NKyr0laiMlWU4UT7OnXtpByOcQCP6TSI2PNie_Sfdj-8hgU5hLdNJoLukLOCnHoCl7WuzVryoxC4Ffwh55Ent-iNvnA"
            />
          </div>
          <span className="text-body-sm font-label-caps">12k+ Active in Lucknow</span>
        </div>
      </div>
    </section>
  );
}

export default function BentoSection() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-[24px] items-start">
      <div className="lg:col-span-5 glass-card p-8 rounded-2xl relative overflow-hidden group reveal tilt-target">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <span className="material-symbols-outlined text-6xl">clinical_notes</span>
        </div>
        <h3 className="font-headline-md text-headline-md mb-8 flex items-center gap-3">
          <span className="w-2 h-8 bg-primary rounded-full"></span>
          Bio-Data Input
        </h3>
        <form className="space-y-6">
          <div className="space-y-2 reveal" style={{ transitionDelay: "100ms" }}>
            <label className="font-label-caps text-label-caps text-text-dim uppercase">
              Full Name
            </label>
            <input
              className="w-full bg-surface-container-low border-glass-border rounded-lg p-3 focus:border-primary focus:ring-1 focus:ring-primary transition-all outline-none text-on-surface"
              placeholder="e.g. Rahul Sharma"
              type="text"
            />
          </div>
          <div className="grid grid-cols-2 gap-4 reveal" style={{ transitionDelay: "200ms" }}>
            <div className="space-y-2">
              <label className="font-label-caps text-label-caps text-text-dim uppercase">
                Lucknow Sector
              </label>
              <select className="w-full bg-surface-container-low border-glass-border rounded-lg p-3 focus:border-primary outline-none text-on-surface">
                <option>Gomti Nagar</option>
                <option>Aliganj</option>
                <option>Indira Nagar</option>
                <option>Hazratganj</option>
                <option>Jankipuram</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="font-label-caps text-label-caps text-text-dim uppercase">
                Occupation
              </label>
              <select className="w-full bg-surface-container-low border-glass-border rounded-lg p-3 focus:border-primary outline-none text-on-surface">
                <option>Service Sector</option>
                <option>Student</option>
                <option>Home Maker</option>
                <option>Freelancer</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 reveal" style={{ transitionDelay: "300ms" }}>
            <div className="space-y-2">
              <label className="font-label-caps text-label-caps text-text-dim uppercase">
                Monthly Budget
              </label>
              <input
                className="w-full bg-surface-container-low border-glass-border rounded-lg p-3 focus:border-primary outline-none text-on-surface"
                placeholder="INR 5000"
                type="number"
              />
            </div>
            <div className="space-y-2">
              <label className="font-label-caps text-label-caps text-text-dim uppercase">
                Health Goal
              </label>
              <select className="w-full bg-surface-container-low border-glass-border rounded-lg p-3 focus:border-primary outline-none text-on-surface">
                <option>Fat Loss</option>
                <option>Muscle Gain</option>
                <option>Stress Management</option>
                <option>Diabetes Control</option>
              </select>
            </div>
          </div>
          <button
            className="w-full py-4 rounded-xl bg-surface-container-high border border-primary/30 text-primary font-bold hover:bg-primary hover:text-on-primary transition-all duration-300 flex items-center justify-center gap-2 group reveal"
            style={{ transitionDelay: "400ms" }}
            type="button"
          >
            Generate Plan
            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
              arrow_forward
            </span>
          </button>
        </form>
      </div>

      <div
        className="lg:col-span-7 glass-card p-8 rounded-2xl bg-gradient-to-br from-glass-surface to-surface-container-lowest border-primary/20 reveal tilt-target"
        style={{ transitionDelay: "200ms" }}
      >
        <div className="flex items-center justify-between mb-8">
          <h3 className="font-headline-md text-headline-md text-secondary">
            Neural Health Plan
          </h3>
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 text-secondary border border-secondary/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
            </span>
            <span className="text-xs font-bold uppercase tracking-widest">Live Sync</span>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div
              className="glass-card p-4 rounded-xl border-l-4 border-l-primary reveal"
              style={{ transitionDelay: "300ms" }}
            >
              <div className="flex justify-between items-start mb-2">
                <span className="font-label-caps text-primary">Breakfast • 8:00 AM</span>
                <span className="text-xs text-text-dim">320 kcal</span>
              </div>
              <p
                className="font-body-md type-writer"
                data-text="Paneer Bhurji with 1 Multigrain Roti & Mint Chutney"
              >
                Paneer Bhurji with 1 Multigrain Roti & Mint Chutney
              </p>
            </div>
            <div
              className="glass-card p-4 rounded-xl border-l-4 border-l-secondary reveal"
              style={{ transitionDelay: "400ms" }}
            >
              <div className="flex justify-between items-start mb-2">
                <span className="font-label-caps text-secondary">Lunch • 1:30 PM</span>
                <span className="text-xs text-text-dim">540 kcal</span>
              </div>
              <p
                className="font-body-md type-writer"
                data-text="Arhar Dal, Steamed Rice, Seasonal Veggie & Curd"
              >
                Arhar Dal, Steamed Rice, Seasonal Veggie & Curd
              </p>
            </div>
            <div
              className="glass-card p-4 rounded-xl border-l-4 border-l-tertiary reveal"
              style={{ transitionDelay: "500ms" }}
            >
              <div className="flex justify-between items-start mb-2">
                <span className="font-label-caps text-tertiary">Exercise • 6:30 PM</span>
                <span className="text-xs text-text-dim">45 mins</span>
              </div>
              <p
                className="font-body-md type-writer"
                data-text="Brisk Walk at Janeshwar Mishra Park + Bodyweight Squats"
              >
                Brisk Walk at Janeshwar Mishra Park + Bodyweight Squats
              </p>
            </div>
          </div>
          <div className="space-y-6">
            <div
              className="p-6 rounded-2xl bg-surface-container-high/40 border border-glass-border reveal"
              style={{ transitionDelay: "600ms" }}
            >
              <p className="font-label-caps text-text-dim mb-4 uppercase">
                Daily Insights
              </p>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-body-sm">
                    <span className="material-symbols-outlined text-primary text-sm">
                      payments
                    </span>
                    Daily Cost
                  </span>
                  <span className="font-bold text-on-surface">INR 145 / day</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-body-sm">
                    <span className="material-symbols-outlined text-secondary text-sm">
                      water_drop
                    </span>
                    Water Intake
                  </span>
                  <span className="font-bold text-on-surface">3.2 Liters</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-body-sm">
                    <span className="material-symbols-outlined text-tertiary text-sm">
                      verified
                    </span>
                    Govt Scheme
                  </span>
                  <span className="font-bold text-on-surface">PM-JAY Eligible</span>
                </div>
              </div>
            </div>
            <div
              className="p-6 rounded-2xl bg-primary/5 border border-primary/20 relative group cursor-pointer overflow-hidden reveal"
              style={{ transitionDelay: "700ms" }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
              <p className="font-body-sm text-primary mb-2 flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">psychology</span>
                AI Advice for Aliganj Area
              </p>
              <p
                className="text-xs text-on-surface-variant leading-relaxed type-writer"
                data-text='"High PM2.5 detected in your sector today. Move your evening workout to 5:00 AM for optimal respiratory health."'
              >
                "High PM2.5 detected in your sector today. Move your evening workout to 5:00 AM for optimal respiratory health."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

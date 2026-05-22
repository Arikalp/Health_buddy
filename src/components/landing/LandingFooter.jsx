export default function LandingFooter() {
  return (
    <footer className="w-full py-12 border-t border-glass-border bg-background mt-12 reveal">
      <div className="flex flex-col md:flex-row justify-between items-center px-[40px] gap-8 max-w-[1200px] mx-auto">
        <div className="flex flex-col gap-2">
          <span className="font-headline-sm text-headline-sm font-black text-on-surface">
            SehatSaathi AI
          </span>
          <p className="font-body-sm text-body-sm text-text-dim">
            Bio-Digital Intelligence for the Next Gen.
          </p>
        </div>
        <div className="flex gap-8">
          <a className="font-label-caps text-label-caps text-text-dim hover:text-primary transition-colors" href="#">
            Neural Privacy
          </a>
          <a className="font-label-caps text-label-caps text-text-dim hover:text-primary transition-colors" href="#">
            Protocol
          </a>
          <a className="font-label-caps text-label-caps text-text-dim hover:text-primary transition-colors" href="#">
            Bio-Data API
          </a>
          <a className="font-label-caps text-label-caps text-text-dim hover:text-primary transition-colors" href="#">
            Support
          </a>
        </div>
        <div className="flex gap-4">
          <a className="w-10 h-10 rounded-full glass-card flex items-center justify-center hover:text-primary hover:border-primary" href="#">
            <span className="material-symbols-outlined text-[20px]">share</span>
          </a>
          <a className="w-10 h-10 rounded-full glass-card flex items-center justify-center hover:text-primary hover:border-primary" href="#">
            <span className="material-symbols-outlined text-[20px]">public</span>
          </a>
        </div>
      </div>
      <div className="text-center mt-12 opacity-30 text-[10px] tracking-[0.2em] uppercase">
        Copyright 2024 SehatSaathi AI. Built for the Lucknow Bio-Digital Ecosystem.
      </div>
    </footer>
  );
}

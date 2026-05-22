export default function LandingBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-[-2]">
      <div className="custom-grid absolute inset-0"></div>
      <div className="cursor-glow" id="mouse-glow"></div>
      <div className="absolute inset-0" id="particle-container"></div>
      <div className="glow-orb top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/20"></div>
      <div className="glow-orb bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-secondary/20"></div>
    </div>
  );
}

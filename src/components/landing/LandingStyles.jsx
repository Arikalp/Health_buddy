"use client";

"use client";

export default function LandingStyles() {
  return (
    <style jsx global>{`
      :root {
        --tw-ring-color: #10b981;
      }
      @keyframes float {
        0% {
          transform: translateY(0px) translateX(0px);
        }
        50% {
          transform: translateY(-20px) translateX(10px);
        }
        100% {
          transform: translateY(0px) translateX(0px);
        }
      }
      @keyframes pulse-glow {
        0%,
        100% {
          opacity: 0.3;
          transform: scale(1);
        }
        50% {
          opacity: 0.6;
          transform: scale(1.1);
        }
      }
      @keyframes drift {
        0% {
          transform: translate(0, 0);
        }
        50% {
          transform: translate(30px, 30px);
        }
        100% {
          transform: translate(0, 0);
        }
      }
      @keyframes rotate-border {
        0% {
          transform: rotate(0deg);
        }
        100% {
          transform: rotate(360deg);
        }
      }
      .glow-orb {
        position: absolute;
        filter: blur(80px);
        z-index: -1;
        animation: pulse-glow 8s infinite ease-in-out;
      }
      .animate-float {
        animation: float 6s infinite ease-in-out;
      }
      .custom-grid {
        background-size: 40px 40px;
        background-image: linear-gradient(
            to right,
            rgba(255, 255, 255, 0.02) 1px,
            transparent 1px
          ),
          linear-gradient(
            to bottom,
            rgba(255, 255, 255, 0.02) 1px,
            transparent 1px
          );
      }
      .cursor-glow {
        position: fixed;
        width: 600px;
        height: 600px;
        background: radial-gradient(
          circle,
          rgba(16, 185, 129, 0.08) 0%,
          transparent 70%
        );
        pointer-events: none;
        z-index: -1;
        transform: translate(-50%, -50%);
        transition: opacity 0.3s ease;
      }
      .particle {
        position: absolute;
        border-radius: 50%;
        filter: blur(4px);
        pointer-events: none;
        opacity: 0.4;
        animation: drift 15s infinite ease-in-out;
      }
      .glass-card {
        background: rgba(10, 10, 10, 0.6);
        backdrop-filter: blur(20px);
        border: 1px solid rgba(255, 255, 255, 0.08);
        transition: all 0.5s cubic-bezier(0.23, 1, 0.32, 1);
        position: relative;
      }
      .glowing-border-wrap {
        position: relative;
        padding: 1px;
        overflow: hidden;
        border-radius: 1rem;
      }
      .glowing-border-wrap::before {
        content: "";
        position: absolute;
        inset: -50%;
        background: conic-gradient(
          from 0deg,
          transparent,
          #10b981,
          transparent,
          #4cd7f6,
          transparent
        );
        animation: rotate-border 4s linear infinite;
        z-index: -1;
      }
      @media (prefers-reduced-motion: reduce) {
        .glowing-border-wrap::before,
        .animate-float,
        .particle,
        .cursor-glow {
          animation: none !important;
          display: none !important;
        }
        .reveal {
          transform: none !important;
          opacity: 1 !important;
        }
      }
      .reveal {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.8s cubic-bezier(0.23, 1, 0.32, 1);
      }
      .reveal.active {
        opacity: 1;
        transform: translateY(0);
      }
      .typing-cursor::after {
        content: "|";
        animation: blink 1s infinite;
      }
      @keyframes blink {
        0%,
        100% {
          opacity: 1;
        }
        50% {
          opacity: 0;
        }
      }
      .material-symbols-outlined {
        font-variation-settings: "FILL" 0, "wght" 400, "GRAD" 0, "opsz" 24;
      }
    `}</style>
  );
}

"use client";

import { useEffect } from "react";

export default function LandingEffects() {
  useEffect(() => {
    const glow = document.getElementById("mouse-glow");
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const handleMouseMove = (event) => {
      if (prefersReducedMotion.matches || !glow) return;
      requestAnimationFrame(() => {
        glow.style.left = `${event.clientX}px`;
        glow.style.top = `${event.clientY}px`;
      });
    };

    document.addEventListener("mousemove", handleMouseMove);

    const particleContainer = document.getElementById("particle-container");
    const colors = ["#10b981", "#06b6d4", "#4edea3", "#4cd7f6"];

    if (!prefersReducedMotion.matches && particleContainer) {
      for (let i = 0; i < 15; i += 1) {
        const particle = document.createElement("div");
        particle.className = "particle";
        const size = Math.random() * 80 + 40;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 5}s`;
        particle.style.animationDuration = `${10 + Math.random() * 10}s`;
        particleContainer.appendChild(particle);
      }
    }

    const tiltCards = document.querySelectorAll(".tilt-target");
    const handleTiltMove = (event) => {
      if (prefersReducedMotion.matches) return;
      const card = event.currentTarget;
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 25;
      const rotateY = (centerX - x) / 25;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    };

    const handleTiltLeave = (event) => {
      event.currentTarget.style.transform =
        "perspective(1000px) rotateX(0deg) rotateY(0deg)";
    };

    tiltCards.forEach((card) => {
      card.addEventListener("mousemove", handleTiltMove);
      card.addEventListener("mouseleave", handleTiltLeave);
    });

    const typeText = (element) => {
      if (element.dataset.typed === "true") return;
      element.dataset.typed = "true";
      const text = element.dataset.text || "";
      element.textContent = "";
      element.classList.add("typing-cursor");

      let index = 0;
      const speed = 25;

      const type = () => {
        if (index < text.length) {
          element.textContent += text.charAt(index);
          index += 1;
          window.setTimeout(type, speed);
        } else {
          element.classList.remove("typing-cursor");
        }
      };

      type();
    };

    const revealCallback = (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("active");
        entry.target.querySelectorAll(".type-writer").forEach((element) => {
          typeText(element);
        });
      });
    };

    const observer = new IntersectionObserver(revealCallback, {
      threshold: 0.1,
    });

    document.querySelectorAll(".reveal").forEach((element) => {
      observer.observe(element);
    });

    const magneticButtons = document.querySelectorAll(".magnetic-button");
    const handleMagneticMove = (event) => {
      if (prefersReducedMotion.matches) return;
      const button = event.currentTarget;
      const rect = button.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      button.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
    };

    const handleMagneticLeave = (event) => {
      event.currentTarget.style.transform = "translate(0px, 0px)";
    };

    magneticButtons.forEach((button) => {
      button.addEventListener("mousemove", handleMagneticMove);
      button.addEventListener("mouseleave", handleMagneticLeave);
    });

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      tiltCards.forEach((card) => {
        card.removeEventListener("mousemove", handleTiltMove);
        card.removeEventListener("mouseleave", handleTiltLeave);
      });
      magneticButtons.forEach((button) => {
        button.removeEventListener("mousemove", handleMagneticMove);
        button.removeEventListener("mouseleave", handleMagneticLeave);
      });
      observer.disconnect();
    };
  }, []);

  return null;
}

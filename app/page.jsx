"use client";

import { useState } from "react";
import Form from "@/src/components/Form";
import ResultCard from "@/src/components/ResultCard";
import { HeartPulse, ShieldCheck, Sparkles } from "lucide-react";

const highlights = [
  {
    title: "Clinically balanced",
    description: "Macro-smart plans designed for everyday Indian meals.",
    icon: HeartPulse,
  },
  {
    title: "Budget aware",
    description: "Smart swaps that respect your monthly budget target.",
    icon: Sparkles,
  },
  {
    title: "Local schemes",
    description: "Connects you to nearby wellness and govt benefits.",
    icon: ShieldCheck,
  },
];

export default function Page() {
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async (payload) => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const info = await response.json().catch(() => null);
        throw new Error(info?.error || "Unable to generate a plan.");
      }

      const data = await response.json();
      setPlan(data);
    } catch (err) {
      setError(err?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-white via-emerald-50 to-emerald-100">
      <div className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-emerald-200/60 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 left-0 h-80 w-80 rounded-full bg-emerald-100/80 blur-3xl" />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 pb-20 pt-14 sm:px-6 lg:px-8">
        <header className="flex flex-col gap-6">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-4 py-1.5 text-sm font-medium text-emerald-700 shadow-sm">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            SwasthyaMitra AI Health Assistant
          </div>
          <div className="flex flex-col gap-4">
            <h1 className="text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl">
              Your personalized wellness plan, ready in minutes.
            </h1>
            <p className="max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              Build a modern, sustainable health routine with locally relevant meals, mindful
              exercise, and government-backed support. Crafted for your lifestyle and budget.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-3 rounded-2xl border border-emerald-100 bg-white/80 p-4 shadow-sm"
                >
                  <span className="rounded-xl bg-emerald-100 p-2 text-emerald-700">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                    <p className="text-xs leading-5 text-slate-600">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </header>

        <section className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-3xl border border-emerald-100 bg-white/90 p-6 shadow-xl shadow-emerald-100/60 sm:p-8">
            <div className="mb-6">
              <h2 className="text-2xl font-semibold text-slate-900">Get your plan</h2>
              <p className="mt-2 text-sm text-slate-600">
                Share a few basics and we will craft a healthy day plan just for you.
              </p>
            </div>
            <Form onSubmit={handleGenerate} loading={loading} />
          </div>

          <div className="rounded-3xl border border-emerald-100 bg-white/95 p-6 shadow-xl shadow-emerald-100/60 sm:p-8">
            <ResultCard plan={plan} loading={loading} error={error} />
          </div>
        </section>
      </div>
    </main>
  );
}

import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About — Kala Kitchen Tales",
  description: "A quiet cooking notebook from Amma’s kitchen to my own hands.",
};

export default function AboutPage() {
  return (
    <div className="max-w-xl mx-auto py-4 px-4 sm:px-5 space-y-8 pb-12">
      {/* Eyebrow & Title */}
      <div className="space-y-2 pt-6 md:pt-10">
        <span className="text-[10px] uppercase tracking-[0.15em] font-bold text-amber-accent font-sans">
          THE NOTEBOOK
        </span>
        <h1 className="text-3xl md:text-4xl font-serif font-semibold text-primary-text leading-tight">
          About
        </h1>
        <p className="text-base sm:text-[17px] text-secondary-text leading-relaxed font-sans pt-1">
          Kala Kitchen Tales is a quiet cooking notebook from Amma’s kitchen to my own hands.
        </p>
      </div>

      {/* Main White Card */}
      <div className="bg-white border border-border-hairline rounded-2xl p-6 sm:p-7 space-y-5 shadow-[0_1px_3px_rgba(0,0,0,0.01)] font-sans text-sm sm:text-base leading-relaxed text-secondary-text">
        <p>
          My mother cooks mostly from memory. She knows when the dal is soft, when the oil is hot, and when the tempering smells right.
        </p>
        <p>
          I am learning slowly. I cook one dish at a time, write down what worked, and keep the mistakes too.
        </p>
        <p>
          This notebook is for simple South Indian home food. Every entry is written in plain English, so a beginner can follow it without guessing.
        </p>
      </div>

      {/* Promises Section */}
      <div className="space-y-4 pt-4">
        <h2 className="text-[10px] uppercase tracking-[0.15em] font-bold text-secondary-text/80 font-sans">
          What this notebook promises
        </h2>
        <div className="space-y-3">
          {/* Promise Row 1 */}
          <div className="bg-white border border-border-hairline rounded-2xl p-4 sm:p-5 shadow-[0_1px_3px_rgba(0,0,0,0.01)] flex flex-col gap-1">
            <h3 className="font-serif font-semibold text-base text-primary-text">
              Simple words
            </h3>
            <p className="text-xs sm:text-sm text-secondary-text leading-relaxed font-sans">
              No vague instructions without signs to look for.
            </p>
          </div>

          {/* Promise Row 2 */}
          <div className="bg-white border border-border-hairline rounded-2xl p-4 sm:p-5 shadow-[0_1px_3px_rgba(0,0,0,0.01)] flex flex-col gap-1">
            <h3 className="font-serif font-semibold text-base text-primary-text">
              Honest attempts
            </h3>
            <p className="text-xs sm:text-sm text-secondary-text leading-relaxed font-sans">
              Some dishes are still learning notes. Some become reliable recipes.
            </p>
          </div>

          {/* Promise Row 3 */}
          <div className="bg-white border border-border-hairline rounded-2xl p-4 sm:p-5 shadow-[0_1px_3px_rgba(0,0,0,0.01)] flex flex-col gap-1">
            <h3 className="font-serif font-semibold text-base text-primary-text">
              Beginner cues
            </h3>
            <p className="text-xs sm:text-sm text-secondary-text leading-relaxed font-sans">
              Heat, time, smell, texture, and small fixes are written clearly.
            </p>
          </div>
        </div>
      </div>

      {/* Closing Note */}
      <div className="pt-4 text-center">
        <p className="text-xs sm:text-sm text-secondary-text italic font-serif">
          “Nothing here needs to be perfect. It only needs to be useful the next time I cook.”
        </p>
      </div>
    </div>
  );
}

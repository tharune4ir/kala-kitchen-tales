"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AlertTriangle, CheckCircle2, ChevronDown, ChevronUp, HelpCircle } from "lucide-react";
import { formatMarkdown } from "../lib/markdown";

// ==========================================
// 1. StatusPill Component
// ==========================================
interface StatusPillProps {
  status: "tried-once" | "getting-there" | "reliable";
}

export function StatusPill({ status }: StatusPillProps) {
  const configs = {
    "tried-once": {
      label: "Tried once",
      bgClass: "bg-tried-once-bg text-tried-once-text border border-border-hairline/50",
      dotClass: "bg-secondary-text",
    },
    "getting-there": {
      label: "Getting there",
      bgClass: "bg-getting-there-bg text-getting-there-text border border-amber-accent/10",
      dotClass: "bg-amber-accent",
    },
    reliable: {
      label: "Reliable",
      bgClass: "bg-reliable-bg text-reliable-text border border-green-success/10",
      dotClass: "bg-green-success",
    },
  };

  const config = configs[status] || configs["tried-once"];

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold tracking-wide select-none ${config.bgClass}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${config.dotClass}`} aria-hidden="true" />
      {config.label}
    </span>
  );
}

// ==========================================
// 2. IngredientList Component
// ==========================================
interface Ingredient {
  item: string;
  amount: string;
  note?: string;
}

interface IngredientListProps {
  ingredients: Ingredient[];
}

export function IngredientList({ ingredients }: IngredientListProps) {
  if (!ingredients || ingredients.length === 0) return null;

  return (
    <div className="bg-surface-card border border-border-hairline rounded-2xl overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.01)]">
      <div className="px-5 py-4 border-b border-border-hairline bg-page-bg/10">
        <h3 className="font-serif text-sm font-semibold uppercase tracking-wider text-secondary-text">Ingredients</h3>
      </div>
      <ul className="divide-y divide-border-hairline">
        {ingredients.map((ing, idx) => (
          <li key={idx} className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-4 text-[15px] sm:text-base">
            <div className="flex-1">
              <span className="font-medium text-primary-text">{ing.item}</span>
              {ing.note && (
                <span className="block mt-0.5 text-xs sm:text-sm text-secondary-text font-normal leading-relaxed">
                  {ing.note}
                </span>
              )}
            </div>
            <div className="text-left font-medium text-secondary-text sm:text-primary-text shrink-0 mt-0.5 sm:mt-0">
              {ing.amount}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ==========================================
// 3. MethodSteps Component
// ==========================================
interface MethodStepsProps {
  steps?: string[];
  children?: React.ReactNode;
}

export function MethodSteps({ steps, children }: MethodStepsProps) {
  if (steps && steps.length > 0) {
    return (
      <div className="space-y-6">
        {steps.map((step, idx) => (
          <div key={idx} className="flex gap-4 items-start">
            <div className="w-6 h-6 rounded-full bg-amber-accent/10 border border-amber-accent/20 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold text-amber-accent select-none">
              {idx + 1}
            </div>
            <p className="text-primary-text leading-relaxed text-sm sm:text-base">{formatMarkdown(step)}</p>
          </div>
        ))}
      </div>
    );
  }

  return <div className="space-y-4">{children}</div>;
}

// ==========================================
// 4. MistakeNote Component
// ==========================================
interface MistakeNoteProps {
  title?: string;
  children: React.ReactNode;
}

export function MistakeNote({ title = "What went wrong", children }: MistakeNoteProps) {
  return (
    <div className="bg-tomato-box-fill/40 border border-tomato-warning/20 rounded-xl p-4 sm:p-5 flex gap-3.5 items-start">
      <AlertTriangle size={18} className="text-tomato-warning shrink-0 mt-0.5" />
      <div className="space-y-1">
        <h4 className="font-serif text-sm font-semibold text-tomato-warning tracking-tight">
          {title}
        </h4>
        <div className="text-primary-text text-sm sm:text-[15px] leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 5. AmmaNote Component
// ==========================================
interface AmmaNoteProps {
  children: React.ReactNode;
}

export function AmmaNote({ children }: AmmaNoteProps) {
  return (
    <div className="bg-surface-card border border-border-hairline rounded-xl p-4 sm:p-5 shadow-[0_1px_3px_rgba(0,0,0,0.01)]">
      <div className="font-caveat text-2xl text-amber-accent mb-0.5 select-none">
        Amma’s note
      </div>
      <div className="text-secondary-text text-sm sm:text-[15px] leading-relaxed font-sans">
        {children}
      </div>
    </div>
  );
}

// ==========================================
// 6. DoneBox Component
// ==========================================
interface DoneBoxProps {
  title?: string;
  children: React.ReactNode;
}

export function DoneBox({ title = "How you know it’s done", children }: DoneBoxProps) {
  return (
    <div className="bg-green-box-fill/50 border border-green-success/20 rounded-xl p-4 sm:p-5 flex gap-3.5 items-start">
      <CheckCircle2 size={18} className="text-green-box-text shrink-0 mt-0.5" />
      <div className="space-y-1">
        <h4 className="font-serif text-sm font-semibold text-green-box-text tracking-tight">
          {title}
        </h4>
        <div className="text-primary-text text-sm sm:text-[15px] leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 7. BeginnerNote Component
// ==========================================
interface BeginnerNoteProps {
  title?: string;
  children: React.ReactNode;
}

export function BeginnerNote({ title = "New to this?", children }: BeginnerNoteProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-surface-card border border-border-hairline rounded-xl overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.01)]">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-4 py-3.5 text-left font-serif text-sm font-semibold text-primary-text bg-page-bg/10 hover:bg-page-bg/25 active:bg-page-bg/40 transition-colors select-none cursor-pointer"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-2">
          <HelpCircle size={16} className="text-secondary-text shrink-0" />
          <span>{title}</span>
        </div>
        {isOpen ? (
          <ChevronUp size={16} className="text-secondary-text shrink-0" />
        ) : (
          <ChevronDown size={16} className="text-secondary-text shrink-0" />
        )}
      </button>
      {isOpen && (
        <div className="px-4 pb-4 pt-3 border-t border-border-hairline text-secondary-text text-sm sm:text-[15px] leading-relaxed space-y-2">
          {children}
        </div>
      )}
    </div>
  );
}

// ==========================================
// 8. HeatLevel Component
// ==========================================
interface HeatLevelProps {
  level: "low" | "medium" | "high";
}

export function HeatLevel({ level }: HeatLevelProps) {
  const labels = {
    low: "Low heat",
    medium: "Medium heat",
    high: "High heat",
  };

  return (
    <span className="inline-flex items-center text-[10px] font-bold uppercase tracking-wider text-secondary-text bg-border-hairline/40 px-2 py-0.5 rounded select-none border border-border-hairline/80">
      {labels[level] || level}
    </span>
  );
}

// ==========================================
// 9. StageStrip Component
// ==========================================
interface ContentImage {
  src: string;
  alt: string;
  caption?: string;
  stage?: "prep" | "cooking" | "done";
}

interface StageStripProps {
  images?: ContentImage[];
}

export function StageStrip({ images }: StageStripProps) {
  if (!images || images.length === 0) return null;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      {images.map((img, idx) => (
        <div key={idx} className="bg-surface-card border border-border-hairline rounded-xl p-1.5 flex flex-col space-y-1.5 shadow-[0_1px_3px_rgba(0,0,0,0.01)]">
          <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-page-bg">
            <Image
              src={img.src}
              alt={img.alt || "Cooking stage"}
              fill
              sizes="(max-width: 640px) 50vw, 33vw"
              className="object-cover"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          </div>
          {img.caption && (
            <span className="text-[11px] text-secondary-text leading-tight px-1 font-medium truncate">
              {img.caption}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

// ==========================================
// 10. ImageFrame or MissingImageCard Component
// ==========================================
interface ImageFrameProps {
  src?: string;
  alt: string;
  dishName: string;
  status: "tried-once" | "getting-there" | "reliable";
  aspectRatio?: "square" | "video";
  priority?: boolean;
}

export function ImageFrame({ src, alt, dishName, status, aspectRatio = "video", priority = false }: ImageFrameProps) {
  const aspectClass = aspectRatio === "square" ? "aspect-square" : "aspect-[3/2]";

  if (src && src.trim() !== "") {
    return (
      <div className={`relative w-full ${aspectClass} overflow-hidden rounded-2xl border border-border-hairline shadow-[0_2px_8px_rgba(0,0,0,0.01)] bg-page-bg`}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, 650px"
          priority={priority}
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div className={`w-full ${aspectClass} flex flex-col justify-between p-5 rounded-2xl border border-dashed border-border-hairline bg-surface-card/60 relative overflow-hidden select-none`}>
      <div className="space-y-1">
        <span className="text-[10px] uppercase tracking-wider font-bold text-secondary-text/75">
          No photo yet
        </span>
        <h3 className="font-serif text-lg font-semibold text-primary-text leading-tight">
          {dishName}
        </h3>
      </div>
      
      <div className="absolute right-[-5%] bottom-[-15%] opacity-[0.015] pointer-events-none select-none font-serif text-9xl">
        K
      </div>

      <div className="flex justify-between items-end mt-4">
        <StatusPill status={status} />
        <span className="text-[11px] italic text-secondary-text/60">
          Photo pending
        </span>
      </div>
    </div>
  );
}

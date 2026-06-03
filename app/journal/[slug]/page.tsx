import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getAllJournalEntries, getJournalEntryBySlug, parseMdxContent } from "../../lib/content";
import { formatMarkdown } from "../../lib/markdown";
import { 
  StatusPill, 
  IngredientList, 
  MethodSteps, 
  MistakeNote, 
  AmmaNote, 
  HeatLevel, 
  ImageFrame
} from "../../components/ContentComponents";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const entries = getAllJournalEntries();
  return entries.map((entry) => ({
    slug: entry.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const entry = getJournalEntryBySlug(slug);
  if (!entry) {
    return {
      title: "Entry Not Found — Kala Kitchen Tales",
    };
  }
  return {
    title: `${entry.title} — Kala Kitchen Tales`,
    description: entry.summary || entry.learned || "Cooking attempt log details.",
  };
}

// Helper to parse numbered steps
function parseSteps(bodyText: string): string[] {
  let cleanBody = bodyText.trim();
  if (cleanBody.startsWith("1. ")) {
    cleanBody = cleanBody.substring(3);
  }
  return cleanBody
    .split(/\n\s*\d+\.\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export default async function JournalEntryPage({ params }: PageProps) {
  const { slug } = await params;
  const entry = getJournalEntryBySlug(slug);

  if (!entry) {
    notFound();
  }

  const { intro, sections } = parseMdxContent(entry.content);

  // Chronological Navigation Helpers
  const allEntries = getAllJournalEntries();
  const currentIndex = allEntries.findIndex((e) => e.slug === slug);
  const prevJournalEntry = currentIndex !== -1 && currentIndex < allEntries.length - 1 ? allEntries[currentIndex + 1] : null;
  const nextJournalEntry = currentIndex > 0 ? allEntries[currentIndex - 1] : null;

  return (
    <div className="max-w-xl mx-auto py-4 px-4 sm:px-5 space-y-8 pb-12">
      {/* 1. Back Link */}
      <Link 
        href="/journal" 
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-secondary-text hover:text-primary-text transition-colors select-none"
      >
        ← Journal
      </Link>

      {/* 2. Status Pill (near top) */}
      <div className="flex items-center">
        <StatusPill status={entry.status} />
      </div>

      {/* 3 & 4. Dish Title & Meta Line */}
      <div className="space-y-2">
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-primary-text leading-tight tracking-tight">
          {entry.title}
        </h1>
        
        <p className="text-xs sm:text-sm text-secondary-text font-sans">
          Attempt {entry.attempt}
          {entry.madeFor && ` · ${entry.madeFor}`}
          {" · "}
          {new Date(entry.date).toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
          })}
        </p>
      </div>

      {/* 5. Cover Image Frame */}
      <ImageFrame 
        src={entry.coverImage} 
        alt={entry.coverImageAlt || entry.title} 
        dishName={entry.title} 
        status={entry.status} 
        aspectRatio="video"
        priority={true}
      />

      {/* 6. What I Made */}
      {entry.summary && (
        <div className="space-y-2 border-t border-border-hairline/60 pt-6">
          <h3 className="text-[10px] uppercase tracking-[0.15em] font-bold text-secondary-text/80 font-sans">
            WHAT I MADE
          </h3>
          <p className="text-[15px] sm:text-base text-primary-text leading-relaxed font-sans">
            {entry.summary}
          </p>
        </div>
      )}

      {/* 7. What I Learned (Prominent top insight block) */}
      {entry.learned && (
        <div className="bg-white border border-border-hairline rounded-2xl p-5 shadow-[0_1px_3px_rgba(0,0,0,0.01)] space-y-2">
          <h3 className="text-[10px] uppercase tracking-[0.15em] font-bold text-amber-accent font-sans">
            WHAT I LEARNED
          </h3>
          <p className="font-serif italic text-base sm:text-[17px] text-primary-text leading-relaxed border-l-2 border-amber-accent/70 pl-4">
            “{entry.learned}”
          </p>
        </div>
      )}

      {/* 8 & 9. Ingredients and Heat Level */}
      {entry.ingredients && entry.ingredients.length > 0 && (
        <div className="space-y-4 border-t border-border-hairline/60 pt-6">
          <div className="flex justify-between items-center select-none">
            <h3 className="text-[10px] uppercase tracking-[0.15em] font-bold text-secondary-text/80 font-sans">
              INGREDIENTS
            </h3>
            {entry.heat && (
              <HeatLevel level={entry.heat} />
            )}
          </div>
          <IngredientList ingredients={entry.ingredients} />
        </div>
      )}

      {/* 10, 11 & 12. MDX body content (Method steps, mistakes, notes) */}
      {(intro || sections.length > 0) && (
        <div className="space-y-8 pt-4">
          {intro && (
            <p className="text-base sm:text-[17px] text-primary-text leading-relaxed font-serif italic border-l-2 border-amber-accent/30 pl-4 py-1">
              {intro}
            </p>
          )}

          {sections.map((sec, idx) => {
            const lowerHeading = sec.heading.toLowerCase();

            // Skip rendering if body text is empty
            if (!sec.body.trim()) return null;

            if (lowerHeading.includes("method steps")) {
              const steps = parseSteps(sec.body);
              return (
                <div key={idx} className="space-y-4">
                  <h3 className="font-serif text-xl font-semibold text-primary-text border-b border-border-hairline pb-2">
                    {sec.heading}
                  </h3>
                  <MethodSteps steps={steps} />
                </div>
              );
            }

            if (lowerHeading.includes("what went wrong")) {
              return (
                <MistakeNote key={idx} title={sec.heading}>
                  {sec.body.split("\n\n").map((para, pIdx) => (
                    <p key={pIdx} className={pIdx > 0 ? "mt-2" : ""}>
                      {formatMarkdown(para)}
                    </p>
                  ))}
                </MistakeNote>
              );
            }

            if (lowerHeading.includes("amma's note") || lowerHeading.includes("amma’s note")) {
              return (
                <AmmaNote key={idx}>
                  {sec.body.split("\n\n").map((para, pIdx) => (
                    <p key={pIdx} className={pIdx > 0 ? "mt-2" : ""}>
                      {formatMarkdown(para)}
                    </p>
                  ))}
                </AmmaNote>
              );
            }

            // Fallback rendering (e.g. Next Time)
            return (
              <div key={idx} className="space-y-3">
                <h3 className="font-serif text-lg font-semibold text-primary-text border-b border-border-hairline pb-1.5">
                  {sec.heading}
                </h3>
                <div className="text-secondary-text text-sm sm:text-base leading-relaxed space-y-3">
                  {sec.body.split("\n\n").map((para, pIdx) => (
                    <p key={pIdx}>{formatMarkdown(para)}</p>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 14. Related Links Section */}
      {(entry.recipeRef || entry.prevAttempt) && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-8 border-t border-border-hairline/60">
          {entry.prevAttempt && (
            <Link
              href={`/journal/${entry.prevAttempt}`}
              className="flex items-center justify-between p-4 rounded-xl border border-border-hairline bg-white hover:border-amber-accent/30 transition-colors"
            >
              <div>
                <span className="block text-[10px] font-bold text-secondary-text/80 uppercase tracking-wider font-sans">
                  Previous attempt
                </span>
                <span className="block text-sm font-semibold text-primary-text font-sans mt-0.5">
                  View Attempt #{entry.attempt - 1}
                </span>
              </div>
            </Link>
          )}

          {entry.recipeRef && (
            <Link
              href={`/recipes/${entry.recipeRef}`}
              className="flex items-center justify-between p-4 rounded-xl border border-border-hairline bg-white hover:border-amber-accent/30 transition-colors sm:col-start-2"
            >
              <div>
                <span className="block text-[10px] font-bold text-amber-accent uppercase tracking-wider font-sans">
                  Reliable recipe
                </span>
                <span className="block text-sm font-semibold text-primary-text font-sans mt-0.5">
                  View Reference Recipe
                </span>
              </div>
            </Link>
          )}
        </div>
      )}

      {/* 15. Previous / Next Entry Navigation Bar */}
      <div className="pt-6 border-t border-border-hairline/60 flex items-center justify-between gap-4 text-sm font-sans select-none">
        {prevJournalEntry ? (
          <Link
            href={`/journal/${prevJournalEntry.slug}`}
            className="group flex flex-col items-start text-left max-w-[48%] py-1.5 px-3 rounded-lg hover:bg-white border border-transparent hover:border-border-hairline transition-all duration-200"
          >
            <span className="text-[10px] uppercase tracking-wider text-secondary-text font-bold flex items-center gap-1">
              ← Previous
            </span>
            <span className="text-primary-text font-semibold truncate w-full group-hover:text-amber-accent transition-colors mt-0.5">
              Attempt #{prevJournalEntry.attempt}
            </span>
          </Link>
        ) : (
          <div className="w-[48%]" />
        )}

        {nextJournalEntry ? (
          <Link
            href={`/journal/${nextJournalEntry.slug}`}
            className="group flex flex-col items-end text-right max-w-[48%] py-1.5 px-3 rounded-lg hover:bg-white border border-transparent hover:border-border-hairline transition-all duration-200"
          >
            <span className="text-[10px] uppercase tracking-wider text-secondary-text font-bold flex items-center gap-1">
              Next →
            </span>
            <span className="text-primary-text font-semibold truncate w-full group-hover:text-amber-accent transition-colors mt-0.5">
              Attempt #{nextJournalEntry.attempt}
            </span>
          </Link>
        ) : (
          <div className="w-[48%]" />
        )}
      </div>
    </div>
  );
}

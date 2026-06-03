import Link from "next/link";
import { getAllJournalEntries } from "../lib/content";
import { StatusPill, ImageFrame } from "../components/ContentComponents";

export default function JournalPage() {
  const entries = getAllJournalEntries();

  return (
    <div className="flex-1 flex flex-col max-w-xl mx-auto pt-6 pb-12 px-4 sm:px-5">
      {/* 1. Header Section */}
      <section className="flex flex-col gap-2.5 text-left items-start pb-8 border-b border-border-hairline/60">
        <span className="text-[10px] uppercase tracking-[0.15em] font-bold text-secondary-text/80 font-sans">
          ATTEMPT LOGS
        </span>
        <h1 className="font-serif font-semibold text-3xl md:text-4.5xl text-primary-text leading-tight">
          Journal
        </h1>
        <p className="text-[15px] md:text-base text-secondary-text leading-relaxed font-sans max-w-md">
          The latest cooking attempts will live here.
        </p>
      </section>

      {/* 2. Journal Cards List */}
      <div className="flex flex-col gap-8 mt-8">
        {entries.length === 0 ? (
          <div className="text-center py-12 text-secondary-text text-sm italic">
            No entries logged yet. Check back soon.
          </div>
        ) : (
          entries.map((entry) => (
            <Link
              key={entry.slug}
              href={`/journal/${entry.slug}`}
              className="group block bg-white border border-border-hairline rounded-2xl p-5 hover:border-amber-accent/30 hover:shadow-[0_4px_12px_rgba(0,0,0,0.015)] transition-all duration-200"
            >
              <div className="flex flex-col gap-5">
                {/* Visual Cover Header */}
                <div className="w-full">
                  <ImageFrame
                    src={entry.coverImage}
                    alt={entry.coverImageAlt || entry.title}
                    dishName={entry.title}
                    status={entry.status}
                    aspectRatio="video"
                    priority={false}
                  />
                </div>

                {/* Content Block */}
                <div className="flex flex-col gap-3">
                  <div className="flex justify-between items-start gap-4">
                    <div className="space-y-0.5">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                        <span className="text-[10px] font-bold text-secondary-text/80 uppercase tracking-wider font-sans">
                          Attempt #{entry.attempt}
                        </span>
                        {entry.madeFor && (
                          <>
                            <span className="text-secondary-text/40 text-[10px]">•</span>
                            <span className="text-[10px] text-secondary-text/80 font-sans">
                              {entry.madeFor}
                            </span>
                          </>
                        )}
                      </div>
                      
                      <h2 className="font-serif text-xl md:text-2xl font-semibold text-primary-text group-hover:text-amber-accent transition-colors leading-tight">
                        {entry.title}
                      </h2>
                    </div>
                    
                    <div className="shrink-0 pt-0.5">
                      <StatusPill status={entry.status} />
                    </div>
                  </div>

                  <div className="text-xs text-secondary-text/85 font-sans">
                    {new Date(entry.date).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </div>

                  {entry.learned && (
                    <div className="pt-3.5 border-t border-border-hairline/60 flex flex-col gap-1.5 mt-1.5">
                      <span className="text-[10px] font-bold text-amber-accent uppercase tracking-wider font-sans">
                        What I learned
                      </span>
                      <p className="text-[14px] leading-relaxed italic text-secondary-text font-sans border-l-2 border-border-hairline/80 pl-3">
                        “{entry.learned}”
                      </p>
                    </div>
                  )}

                  <div className="flex items-center justify-end text-xs font-semibold text-primary-text group-hover:text-amber-accent transition-colors gap-0.5 pt-2 mt-auto select-none">
                    Read entry <span className="transform group-hover:translate-x-0.5 transition-transform duration-200">→</span>
                  </div>
                </div>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}

import Link from "next/link";
import Image from "next/image";
import { getAllJournalEntries, getReliableRecipes } from "./lib/content";
import { StatusPill, ImageFrame } from "./components/ContentComponents";

export default function Home() {
  const allEntries = getAllJournalEntries();
  const latestEntry = allEntries[0] || null;
  const recentEntries = allEntries.slice(1, 4); // Excludes latest, takes up to 3
  const reliableRecipes = getReliableRecipes(2);

  return (
    <div className="flex-1 flex flex-col max-w-2xl mx-auto pt-6 pb-12">
      {/* 1. Hero Section */}
      <section className="flex flex-col gap-6 text-left items-start py-6 md:py-10">
        {/* Minimal editorial category tag */}
        <span className="text-[11px] uppercase tracking-[0.15em] font-bold text-secondary-text/80 font-sans">
          KITCHEN TALES, FROM AMMA TO ME
        </span>

        {/* Premium, restrained editorial hero title */}
        <h1 className="font-serif font-semibold text-[38px] sm:text-[44px] md:text-[56px] leading-[1.1] md:leading-[1.05] tracking-tight text-primary-text">
          My mother cooks from memory.{" "}
          <span className="text-amber-accent block sm:inline font-semibold">
            I’m turning it into a story.
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-secondary-text leading-relaxed font-sans max-w-lg mt-1">
          Simple South Indian home food, learned one dish at a time.
        </p>

        {/* Call to Action */}
        <div className="mt-4 w-full sm:w-auto">
          <Link
            href="/journal"
            className="inline-flex items-center justify-center px-6 py-3.5 bg-amber-accent text-primary-text text-[15px] font-semibold rounded-lg hover:opacity-90 transition-opacity duration-200 w-full sm:w-auto cursor-pointer"
          >
            Read the journal
          </Link>
        </div>
      </section>

      {/* 2. Featured Latest Dish */}
      {latestEntry && (
        <section className="mt-10 md:mt-14 border-t border-border-hairline/60 pt-10 md:pt-12">
          <Link href={`/journal/${latestEntry.slug}`} className="group block focus:outline-none">
            <div className="flex flex-col gap-6 md:grid md:grid-cols-12 md:gap-8 md:items-start">
              {/* Image Frame - Col 7 on desktop */}
              <div className="md:col-span-7 w-full">
                <ImageFrame
                  src={latestEntry.coverImage}
                  alt={latestEntry.coverImageAlt || latestEntry.title}
                  dishName={latestEntry.title}
                  status={latestEntry.status}
                  aspectRatio="video"
                  priority={true}
                />
              </div>

              {/* Text Meta - Col 5 on desktop */}
              <div className="md:col-span-5 flex flex-col items-start gap-3.5">
                <div className="flex items-center gap-3">
                  <span className="text-[10px] uppercase tracking-[0.15em] font-bold text-amber-accent">
                    Latest
                  </span>
                  <span className="text-[12px] text-secondary-text font-sans font-medium">
                    Attempt #{latestEntry.attempt} • {new Date(latestEntry.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </span>
                </div>

                <h2 className="font-serif font-semibold text-2xl md:text-3xl text-primary-text leading-tight group-hover:text-amber-accent transition-colors duration-200">
                  {latestEntry.title}
                </h2>

                <div className="mt-0.5">
                  <StatusPill status={latestEntry.status} />
                </div>

                {latestEntry.learned && (
                  <div className="mt-1.5 space-y-1.5 w-full">
                    <span className="text-[10px] uppercase tracking-wider font-bold text-secondary-text/80 font-sans block">
                      What I learned
                    </span>
                    <p className="text-[14px] leading-relaxed text-secondary-text italic font-sans border-l-2 border-border-hairline pl-3">
                      “{latestEntry.learned}”
                    </p>
                  </div>
                )}

                <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-primary-text mt-3 border-b border-primary-text/25 pb-0.5 group-hover:border-amber-accent group-hover:text-amber-accent transition-all duration-200">
                  Read journal entry →
                </span>
              </div>
            </div>
          </Link>
        </section>
      )}

      {/* 3. Recent Dishes */}
      {recentEntries.length > 0 && (
        <section className="mt-14 border-t border-border-hairline/60 pt-10">
          <h2 className="font-serif text-sm font-semibold uppercase tracking-wider text-secondary-text mb-6">
            Recent dishes
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recentEntries.map((entry) => (
              <Link key={entry.slug} href={`/journal/${entry.slug}`} className="group flex flex-col gap-3">
                {/* Visual Thumbnail */}
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-page-bg border border-border-hairline/60">
                  {entry.coverImage ? (
                    <Image
                      src={entry.coverImage}
                      alt={entry.coverImageAlt || entry.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 250px"
                      className="object-cover group-hover:scale-[1.02] transition-transform duration-200"
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col justify-between p-3.5 select-none bg-surface-card">
                      <span className="text-[9px] uppercase tracking-wider font-bold text-secondary-text/60">
                        No photo yet
                      </span>
                      <div className="flex justify-between items-end">
                        <StatusPill status={entry.status} />
                      </div>
                    </div>
                  )}
                </div>

                {/* Metadata */}
                <div className="flex flex-col gap-1.5">
                  <span className="text-[10px] text-secondary-text font-sans font-medium">
                    Attempt #{entry.attempt} • {new Date(entry.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                  </span>
                  
                  <h3 className="font-serif font-semibold text-lg text-primary-text leading-tight group-hover:text-amber-accent transition-colors duration-200">
                    {entry.title}
                  </h3>

                  <div className="flex mt-0.5">
                    <StatusPill status={entry.status} />
                  </div>

                  {entry.learned && (
                    <p className="text-xs text-secondary-text line-clamp-2 italic font-sans mt-1">
                      “{entry.learned}”
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 4. Reliable Recipes */}
      {reliableRecipes.length > 0 && (
        <section className="mt-14 border-t border-border-hairline/60 pt-10">
          <h2 className="font-serif text-sm font-semibold uppercase tracking-wider text-secondary-text mb-6">
            Reliable recipes
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reliableRecipes.map((recipe) => (
              <Link key={recipe.slug} href={`/recipes/${recipe.slug}`} className="group block">
                <div className="bg-white border border-border-hairline rounded-2xl p-5 hover:border-amber-accent/30 transition-all duration-200 flex flex-col justify-between h-full shadow-[0_1px_3px_rgba(0,0,0,0.01)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.015)]">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[10px] uppercase tracking-wider font-bold text-amber-accent font-sans">
                        Recipe
                      </span>
                      <StatusPill status="reliable" />
                    </div>

                    <h3 className="font-serif font-semibold text-xl text-primary-text mb-2 group-hover:text-amber-accent transition-colors duration-200">
                      {recipe.title}
                    </h3>

                    <p className="text-[13px] leading-relaxed text-secondary-text mb-4">
                      {recipe.intro}
                    </p>
                  </div>

                  {/* meta strip */}
                  <div className="flex items-center gap-4 text-xs font-sans text-secondary-text/80 pt-3 border-t border-border-hairline/50 mt-auto">
                    {recipe.serves && <span>Serves {recipe.serves}</span>}
                    {recipe.prepTime && <span>Prep: {recipe.prepTime}</span>}
                    {recipe.cookTime && <span>Cook: {recipe.cookTime}</span>}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getAllRecipes, getRecipeBySlug, getJournalEntryBySlug, parseMdxContent } from "../../lib/content";
import { formatMarkdown } from "../../lib/markdown";
import { 
  StatusPill, 
  IngredientList, 
  MethodSteps, 
  DoneBox, 
  BeginnerNote, 
  HeatLevel, 
  ImageFrame
} from "../../components/ContentComponents";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const recipes = getAllRecipes();
  return recipes.map((recipe) => ({
    slug: recipe.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const recipe = getRecipeBySlug(slug);
  if (!recipe) {
    return {
      title: "Recipe Not Found — Kala Kitchen Tales",
    };
  }
  return {
    title: `${recipe.title} — Kala Kitchen Tales`,
    description: recipe.intro || "Graduated reliable recipe detail.",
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

// Helper to parse bullet points for "New to this?" section
function parseBulletPoints(bodyText: string): string[] {
  let cleanBody = bodyText.trim();
  if (cleanBody.startsWith("* ")) {
    cleanBody = cleanBody.substring(2);
  } else if (cleanBody.startsWith("- ")) {
    cleanBody = cleanBody.substring(2);
  }
  return cleanBody
    .split(/\n\s*[\*\-]\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export default async function RecipeDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const recipe = getRecipeBySlug(slug);

  if (!recipe) {
    notFound();
  }

  const { intro, sections } = parseMdxContent(recipe.content);

  // Alphabetical Navigation Helpers
  const allRecipes = getAllRecipes().sort((a, b) => a.title.localeCompare(b.title));
  const recipeIndex = allRecipes.findIndex((r) => r.slug === slug);
  const prevRecipe = recipeIndex > 0 ? allRecipes[recipeIndex - 1] : null;
  const nextRecipe = recipeIndex !== -1 && recipeIndex < allRecipes.length - 1 ? allRecipes[recipeIndex + 1] : null;

  return (
    <div className="max-w-xl mx-auto py-4 px-4 sm:px-5 space-y-8 pb-12">
      {/* 1. Back Link */}
      <Link 
        href="/recipes" 
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-secondary-text hover:text-primary-text transition-colors select-none"
      >
        ← Recipes
      </Link>

      {/* 2. Status Pill (near top) */}
      <div className="flex items-center">
        <StatusPill status={recipe.status} />
      </div>

      {/* 3. Dish Title */}
      <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-primary-text leading-tight tracking-tight">
        {recipe.title}
      </h1>

      {/* 4. Short Intro */}
      {intro && (
        <p className="text-base sm:text-[17px] text-primary-text leading-relaxed font-serif italic border-l-2 border-green-success/30 pl-4 py-1">
          {intro}
        </p>
      )}

      {/* 5. Meta Row */}
      <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-semibold text-secondary-text select-none font-sans bg-white border border-border-hairline rounded-xl p-3.5">
        {recipe.serves && (
          <div>
            <span className="text-secondary-text/70 uppercase text-[9px] tracking-wide block">Serves</span>
            <span className="text-[13px] text-primary-text">{recipe.serves} people</span>
          </div>
        )}
        {recipe.prepTime && (
          <div className="border-l border-border-hairline/65 pl-4">
            <span className="text-secondary-text/70 uppercase text-[9px] tracking-wide block">Prep</span>
            <span className="text-[13px] text-primary-text">{recipe.prepTime}</span>
          </div>
        )}
        {recipe.cookTime && (
          <div className="border-l border-border-hairline/65 pl-4">
            <span className="text-secondary-text/70 uppercase text-[9px] tracking-wide block">Cook</span>
            <span className="text-[13px] text-primary-text">{recipe.cookTime}</span>
          </div>
        )}
        {recipe.difficulty && (
          <div className="border-l border-border-hairline/65 pl-4">
            <span className="text-secondary-text/70 uppercase text-[9px] tracking-wide block">Difficulty</span>
            <span className="text-[13px] text-primary-text capitalize">{recipe.difficulty}</span>
          </div>
        )}
      </div>

      {/* 6. Hero Image or Missing Image Card */}
      <ImageFrame 
        src={recipe.heroImage} 
        alt={recipe.heroImageAlt || recipe.title} 
        dishName={recipe.title} 
        status={recipe.status} 
        aspectRatio="video"
        priority={true}
      />

      {/* 7 & 9. Ingredients List and Heat Level */}
      {recipe.ingredients && recipe.ingredients.length > 0 && (
        <div className="space-y-4 border-t border-border-hairline/60 pt-6">
          <div className="flex justify-between items-center select-none">
            <h3 className="text-[10px] uppercase tracking-[0.15em] font-bold text-secondary-text/80 font-sans">
              INGREDIENTS
            </h3>
            {recipe.heat && (
              <HeatLevel level={recipe.heat} />
            )}
          </div>
          <IngredientList ingredients={recipe.ingredients} />
        </div>
      )}

      {/* 8. Equipment (if available) */}
      {recipe.equipment && recipe.equipment.length > 0 && (
        <div className="space-y-3 border-t border-border-hairline/60 pt-6">
          <h3 className="text-[10px] uppercase tracking-[0.15em] font-bold text-secondary-text/80 font-sans">
            EQUIPMENT
          </h3>
          <div className="bg-white border border-border-hairline rounded-2xl p-5">
            <ul className="list-disc pl-4 space-y-1.5 text-sm text-secondary-text">
              {recipe.equipment.map((item: string, idx: number) => (
                <li key={idx} className="font-sans">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* 10. MDX body content (Method steps, done criteria, beginner notes) */}
      {sections.length > 0 && (
        <div className="space-y-8 pt-4">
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

            if (lowerHeading.includes("how you know it's done") || lowerHeading.includes("how you know it’s done")) {
              return (
                <DoneBox key={idx} title={sec.heading}>
                  {sec.body.split("\n\n").map((para, pIdx) => (
                    <p key={pIdx} className={pIdx > 0 ? "mt-2" : ""}>
                      {formatMarkdown(para)}
                    </p>
                  ))}
                </DoneBox>
              );
            }

            if (lowerHeading.includes("new to this")) {
              const bullets = parseBulletPoints(sec.body);
              return (
                <BeginnerNote key={idx} title={sec.heading}>
                  <ul className="space-y-3 list-none pl-0">
                    {bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="text-sm text-secondary-text leading-relaxed flex items-start gap-2">
                        <span className="text-amber-accent shrink-0 mt-1.5 select-none w-1.5 h-1.5 rounded-full bg-amber-accent/80" />
                        <span>{formatMarkdown(bullet)}</span>
                      </li>
                    ))}
                  </ul>
                </BeginnerNote>
              );
            }

            // Fallback rendering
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

      {/* 11. How I got here */}
      {recipe.journalRefs && recipe.journalRefs.length > 0 && (() => {
        const validEntries = recipe.journalRefs
          .map((refSlug) => getJournalEntryBySlug(refSlug))
          .filter(Boolean);

        if (validEntries.length === 0) return null;

        return (
          <div className="pt-6 border-t border-border-hairline/60 space-y-4">
            <h3 className="font-serif text-xl font-semibold text-primary-text leading-tight">
              How I got here
            </h3>
            <div className="grid grid-cols-1 gap-3">
              {validEntries.map((jEntry) => {
                if (!jEntry) return null;
                return (
                  <Link
                    key={jEntry.slug}
                    href={`/journal/${jEntry.slug}`}
                    className="group flex items-center justify-between p-4 rounded-xl border border-border-hairline bg-white hover:border-amber-accent/30 transition-colors"
                  >
                    <div>
                      <span className="block text-[10px] font-bold text-secondary-text/80 uppercase tracking-wider font-sans">
                        Attempt #{jEntry.attempt} · {jEntry.status.replace("-", " ")}
                      </span>
                      <span className="block text-sm font-semibold text-primary-text group-hover:text-amber-accent transition-colors font-sans mt-0.5">
                        {jEntry.title}
                      </span>
                    </div>
                    <span className="text-secondary-text group-hover:text-amber-accent transform group-hover:translate-x-0.5 transition-all text-sm font-semibold font-sans flex items-center gap-1 select-none">
                      Read log →
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        );
      })()}

      {/* 12. Previous / Next Recipe Navigation Bar */}
      <div className="pt-6 border-t border-border-hairline/60 flex items-center justify-between gap-4 text-sm font-sans select-none">
        {prevRecipe ? (
          <Link
            href={`/recipes/${prevRecipe.slug}`}
            className="group flex flex-col items-start text-left max-w-[48%] py-1.5 px-3 rounded-lg hover:bg-white border border-transparent hover:border-border-hairline transition-all duration-200"
          >
            <span className="text-[10px] uppercase tracking-wider text-secondary-text font-bold flex items-center gap-1">
              ← Previous
            </span>
            <span className="text-primary-text font-semibold truncate w-full group-hover:text-amber-accent transition-colors mt-0.5">
              {prevRecipe.title}
            </span>
          </Link>
        ) : (
          <div className="w-[48%]" />
        )}

        {nextRecipe ? (
          <Link
            href={`/recipes/${nextRecipe.slug}`}
            className="group flex flex-col items-end text-right max-w-[48%] py-1.5 px-3 rounded-lg hover:bg-white border border-transparent hover:border-border-hairline transition-all duration-200"
          >
            <span className="text-[10px] uppercase tracking-wider text-secondary-text font-bold flex items-center gap-1">
              Next →
            </span>
            <span className="text-primary-text font-semibold truncate w-full group-hover:text-amber-accent transition-colors mt-0.5">
              {nextRecipe.title}
            </span>
          </Link>
        ) : (
          <div className="w-[48%]" />
        )}
      </div>
    </div>
  );
}

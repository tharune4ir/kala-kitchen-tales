import Link from "next/link";
import { getAllRecipes } from "../lib/content";
import { StatusPill, ImageFrame } from "../components/ContentComponents";
import { Clock, Users } from "lucide-react";

export default function RecipesPage() {
  const recipes = getAllRecipes();

  return (
    <div className="flex-1 flex flex-col max-w-xl mx-auto pt-6 pb-12 px-4 sm:px-5">
      {/* 1. Header Section */}
      <section className="flex flex-col gap-2.5 text-left items-start pb-8 border-b border-border-hairline/60">
        <span className="text-[10px] uppercase tracking-[0.15em] font-bold text-secondary-text/80 font-sans">
          RELIABLE DISHES
        </span>
        <h1 className="font-serif font-semibold text-3xl md:text-4.5xl text-primary-text leading-tight">
          Recipes
        </h1>
        <p className="text-[15px] md:text-base text-secondary-text leading-relaxed font-sans max-w-md">
          Dishes that have graduated from the journal.
        </p>
      </section>

      {/* 2. Recipes List */}
      <div className="flex flex-col gap-8 mt-8">
        {recipes.length === 0 ? (
          <div className="text-center py-12 text-secondary-text text-sm italic">
            No recipes graduated yet.
          </div>
        ) : (
          recipes.map((recipe) => (
            <Link
              key={recipe.slug}
              href={`/recipes/${recipe.slug}`}
              className="group block bg-white border border-border-hairline rounded-2xl p-5 hover:border-amber-accent/30 hover:shadow-[0_4px_12px_rgba(0,0,0,0.015)] transition-all duration-200"
            >
              <div className="flex flex-col gap-5">
                {/* Optional ImageFrame */}
                <div className="w-full">
                  <ImageFrame
                    src={recipe.heroImage}
                    alt={recipe.heroImageAlt || recipe.title}
                    dishName={recipe.title}
                    status={recipe.status}
                    aspectRatio="video"
                    priority={false}
                  />
                </div>

                {/* Content Block */}
                <div className="flex flex-col gap-3">
                  <div className="flex justify-between items-start gap-4">
                    <h2 className="font-serif text-xl md:text-2xl font-semibold text-primary-text group-hover:text-amber-accent transition-colors leading-tight">
                      {recipe.title}
                    </h2>
                    <div className="shrink-0 pt-0.5">
                      <StatusPill status={recipe.status} />
                    </div>
                  </div>

                  {recipe.intro && (
                    <p className="text-sm sm:text-[14px] text-secondary-text leading-relaxed font-sans">
                      {recipe.intro}
                    </p>
                  )}

                  {/* Metadata Row */}
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold text-secondary-text/80 pt-3 border-t border-border-hairline/60 mt-1 select-none font-sans">
                    {recipe.serves && (
                      <div className="flex items-center gap-1">
                        <Users size={14} className="text-secondary-text/60" />
                        <span>Serves {recipe.serves}</span>
                      </div>
                    )}
                    {(recipe.prepTime || recipe.cookTime) && (
                      <div className="flex items-center gap-1">
                        <Clock size={14} className="text-secondary-text/60" />
                        <span>
                          {recipe.prepTime && `Prep: ${recipe.prepTime}`}
                          {recipe.prepTime && recipe.cookTime && " • "}
                          {recipe.cookTime && `Cook: ${recipe.cookTime}`}
                        </span>
                      </div>
                    )}
                    {recipe.difficulty && (
                      <span className="capitalize px-2 py-0.5 rounded-full bg-border-hairline/40 text-[10px] tracking-wide">
                        {recipe.difficulty}
                      </span>
                    )}

                    <div className="flex items-center gap-0.5 text-primary-text group-hover:text-amber-accent transition-colors ml-auto text-xs">
                      View Recipe <span className="transform group-hover:translate-x-0.5 transition-transform duration-200">→</span>
                    </div>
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

import fs from "fs";
import path from "path";
import matter from "gray-matter";

export interface Ingredient {
  item: string;
  amount: string;
  note?: string;
}

export interface ContentImage {
  src: string;
  alt: string;
  caption?: string;
  stage?: "prep" | "cooking" | "done";
}

export interface JournalEntry {
  title: string;
  localName?: string;
  slug: string;
  date: string;
  attempt: number;
  dishId: string;
  status: "tried-once" | "getting-there" | "reliable";
  madeFor?: string;
  summary: string;
  learned: string;
  ingredients: Ingredient[];
  heat?: "low" | "medium" | "high";
  coverImage?: string;
  coverImageAlt?: string;
  images?: ContentImage[];
  recipeRef?: string;
  prevAttempt?: string;
  content: string;
}

export interface Recipe {
  title: string;
  localName?: string;
  slug: string;
  status: "reliable";
  intro: string;
  serves?: number;
  prepTime?: string;
  cookTime?: string;
  difficulty?: "easy" | "medium";
  equipment?: string[];
  ingredients: Ingredient[];
  heat?: "low" | "medium" | "high";
  heroImage?: string;
  heroImageAlt?: string;
  images?: Array<{ src: string; alt: string; caption?: string }>;
  journalRefs?: string[];
  content: string;
}

const journalDirectory = path.join(process.cwd(), "content/journal");
const recipesDirectory = path.join(process.cwd(), "content/recipes");

// Helper to safely read files in a directory
function getMdxFiles(dirPath: string): string[] {
  if (!fs.existsSync(dirPath)) {
    return [];
  }
  return fs.readdirSync(dirPath).filter((file) => file.endsWith(".mdx") || file.endsWith(".md"));
}

export function getAllJournalEntries(): JournalEntry[] {
  const files = getMdxFiles(journalDirectory);
  const entries = files.map((filename) => {
    const filePath = path.join(journalDirectory, filename);
    const fileContents = fs.readFileSync(filePath, "utf8");
    const { data, content } = matter(fileContents);

    return {
      title: data.title || "",
      localName: data.localName,
      slug: data.slug || filename.replace(/\.mdx?$/, ""),
      date: data.date || "",
      attempt: Number(data.attempt) || 1,
      dishId: data.dishId || "",
      status: data.status || "tried-once",
      madeFor: data.madeFor,
      summary: data.summary || "",
      learned: data.learned || "",
      ingredients: data.ingredients || [],
      heat: data.heat,
      coverImage: data.coverImage,
      coverImageAlt: data.coverImageAlt,
      images: data.images,
      recipeRef: data.recipeRef,
      prevAttempt: data.prevAttempt,
      content,
    } as JournalEntry;
  });

  // Sort by date newest first
  return entries.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getJournalEntryBySlug(slug: string): JournalEntry | null {
  try {
    const all = getAllJournalEntries();
    return all.find((entry) => entry.slug === slug) || null;
  } catch {
    return null;
  }
}

export function getLatestJournalEntry(): JournalEntry | null {
  const all = getAllJournalEntries();
  return all.length > 0 ? all[0] : null;
}

export function getRecentJournalEntries(limit: number): JournalEntry[] {
  return getAllJournalEntries().slice(0, limit);
}

export function getAllRecipes(): Recipe[] {
  const files = getMdxFiles(recipesDirectory);
  const recipes = files.map((filename) => {
    const filePath = path.join(recipesDirectory, filename);
    const fileContents = fs.readFileSync(filePath, "utf8");
    const { data, content } = matter(fileContents);

    return {
      title: data.title || "",
      localName: data.localName,
      slug: data.slug || filename.replace(/\.mdx?$/, ""),
      status: data.status || "reliable",
      intro: data.intro || "",
      serves: data.serves ? Number(data.serves) : undefined,
      prepTime: data.prepTime,
      cookTime: data.cookTime,
      difficulty: data.difficulty,
      equipment: data.equipment || [],
      ingredients: data.ingredients || [],
      heat: data.heat,
      heroImage: data.heroImage,
      heroImageAlt: data.heroImageAlt,
      images: data.images,
      journalRefs: data.journalRefs || [],
      content,
    } as Recipe;
  });

  // Sort alphabetically by title
  return recipes.sort((a, b) => a.title.localeCompare(b.title));
}

export function getRecipeBySlug(slug: string): Recipe | null {
  try {
    const all = getAllRecipes();
    return all.find((recipe) => recipe.slug === slug) || null;
  } catch {
    return null;
  }
}

export function getReliableRecipes(limit?: number): Recipe[] {
  const recipes = getAllRecipes().filter((recipe) => recipe.status === "reliable");
  return limit ? recipes.slice(0, limit) : recipes;
}

export interface ParsedContent {
  intro: string;
  sections: Array<{ heading: string; body: string }>;
}

export function parseMdxContent(content: string): ParsedContent {
  // Normalize newlines
  const normalized = content.replace(/\r\n/g, "\n");
  
  // Split by heading level 2: "\n## "
  const parts = normalized.split(/\n##\s+/);
  
  // The first part contains the title (if present, starts with #) and intro
  const firstPart = parts[0] || "";
  // Strip the title h1 if it exists: e.g. "# Title\n\nIntro" -> "Intro"
  const intro = firstPart.replace(/^#\s+.+?\n+/, "").trim();
  
  const sections = parts.slice(1).map((part) => {
    const lines = part.split("\n");
    const heading = (lines[0] || "").trim();
    const body = lines.slice(1).join("\n").trim();
    return { heading, body };
  });
  
  return { intro, sections };
}


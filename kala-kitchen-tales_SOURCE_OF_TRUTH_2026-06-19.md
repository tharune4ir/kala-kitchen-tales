# Kala Kitchen Tales — Source of Truth

**Document Version:** 1.0.0  
**Date:** June 19, 2026  
**System Status:** Production Ready  

---

## 1. PROJECT EXECUTIVE SUMMARY & PHILOSOPHY

### 1.1 Core Purpose
`Kala Kitchen Tales` is a highly refined digital culinary notebook designed to preserve and catalog a mother's (Amma's) cooking, transitioning it from intuitive, memory-based preparation into structured, beginner-friendly instructions. The system focuses on documenting individual cooking "attempts" in a journal format, tracking lessons learned and mistakes made, before graduates of this process are finalized into static, reliable recipes.

### 1.2 Architectural Pivot
To maximize page loading speed, visual responsiveness, and long-term maintainability, the application utilizes a database-less architecture built on Next.js 16 (App Router) and React 19. All data is stored locally as Markdown/MDX files under the `/content` folder. Gray-matter parses frontmatter metadata, and a custom content parsing engine dynamically matches MDX section headers to dedicated UI presentation components. This ensures that:
- Content can be edited directly in Git using plain Markdown.
- Pages are fully statically generated at build time using `generateStaticParams`.
- The system remains completely serverless, highly performant, and inexpensive to host.

### 1.3 Aesthetic & Styling Rules
The application's interface is built on a custom design system inspired by premium, minimal editorial print magazines. It uses a warm, tactile color palette resembling organic kitchen surfaces:
- **Background (`--page-bg`):** `#F4EDE3` (warm paper/cream background)
- **Primary Text (`--primary-text`):** `#211C16` (deep charcoal/soft black)
- **Secondary Text (`--secondary-text`):** `#6E665B` (warm stone grey)
- **Border Hairline (`--border-hairline`):** `#E7DFD2` (muted sand hairline)
- **Amber Accent (`--amber-accent`):** `#D98A2B` (warm Indian spice orange)
- **Green Success (`--green-success`/`--green-box-fill`):** `#3C7111` / `#E9EEDD`
- **Tomato Warning (`--tomato-warning`/`--tomato-box-fill`):** `#C2412D` / `#F6E2DC`

**Font Stack:**
- **Serif Display:** `Fraunces` (Google Fonts) with custom `WONK` axis configurations for titles and editorial headings.
- **Sans-Serif:** `Inter` (Google Fonts) for UI elements, descriptions, lists, and meta-data.
- **Handwritten:** `Caveat` (Google Fonts) for annotations mimicking "Amma's notes".

---

## 2. PRODUCTION DEPENDENCIES

The package ecosystem is kept extremely lean to avoid dependency bloat and security vulnerabilities:

| Dependency | Exact Version | Purpose |
| :--- | :--- | :--- |
| **`next`** | `16.2.6` | Web framework, App Router routing, and Turbopack compiler. |
| **`react`** | `19.2.4` | Component framework supporting Server Actions and server-side rendering. |
| **`react-dom`** | `19.2.4` | React rendering binder for web layout. |
| **`gray-matter`** | `^4.0.3` | Server-side parsing of YAML frontmatter blocks in MDX files. |
| **`lucide-react`** | `^1.17.0` | Vector icons (e.g., AlertTriangle, CheckCircle2, ChevronDown, Clock, Users). |
| **`tailwindcss`** | `^4` | Styling framework (v4 engine). |
| **`@tailwindcss/postcss`** | `^4` | PostCSS processing compiler for Tailwind v4. |

---

## 3. DATABASE SCHEMAS & DATA PIPELINE

### 3.1 Content Interfaces (Schemas)
The project represents database schemas via TypeScript interfaces defined in [content.ts](file:///c:/000_workspace_22626/1_Product%20Lab%20Portfolio/3_kala-kitchen-tales/kala-kitchen-tales/app/lib/content.ts).

#### 3.1.1 Ingredient Schema
```typescript
export interface Ingredient {
  item: string;
  amount: string;
  note?: string;
}
```

#### 3.1.2 Journal Entry Schema
Represents an attempt record for a specific dish. Saved under `content/journal/[slug].mdx`.
```typescript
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
```

#### 3.1.3 Recipe Schema
Represents a finalized, graduated recipe. Saved under `content/recipes/[slug].mdx`.
```typescript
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
```

### 3.2 Data Ingestion Pipeline
```
[ MDX Files ] ---> [ fs.readFileSync ] ---> [ gray-matter ] ---> [ Type Mapping ] ---> [ Sort & Filter ]
                                                                                            |
                                                                                            v
[ Custom Layout Components ] <--- [ parseMdxContent ] <----------------------- [ Page TSX Route Components ]
```

1. **Extraction:** Node.js file system scans directory files.
2. **Metadata Parsing:** YAML frontmatter is deserialized into JSON properties, mapping string/array variables to TypeScript schemas.
3. **Sorting:** Journal entries are sorted chronologically descending (`date`), and recipes are sorted alphabetically ascending (`title`).
4. **Body Parsing:** Page route files extract the MDX body string using `parseMdxContent(content)`. It splits the text body using `\n##\s+` (Markdown H2 markers) to divide it into sections containing headings and content text.

---

## 4. SYSTEM ENGINES & ALGORITHMS

### 4.1 Inline Markdown Parser Engine
Instead of utilizing a heavy Markdown compiler, a performant regular-expression parser runs on the client inside [markdown.tsx](file:///c:/000_workspace_22626/1_Product%20Lab%20Portfolio/3_kala-kitchen-tales/kala-kitchen-tales/app/lib/markdown.tsx):
- **Links:** `/\[([^\]]+)\]\(([^)]+)\)/g` translates `[text](url)` to `<a href="url">` tags, setting target security properties dynamically for external links.
- **Bold Styling:** Splits content using `/\*\*([^*]+)\*\*/g` and returns `<strong>` tags.
- **Italic Styling:** Splits sub-content using `/\*([^*]+)\*/g` and returns `<em>` tags.

### 4.2 Heading-Based Content Router
Inside `parseMdxContent` in [content.ts](file:///c:/000_workspace_22626/1_Product%20Lab%20Portfolio/3_kala-kitchen-tales/kala-kitchen-tales/app/lib/content.ts), the MDX body is parsed:
```typescript
export function parseMdxContent(content: string): ParsedContent {
  const normalized = content.replace(/\r\n/g, "\n");
  const parts = normalized.split(/\n##\s+/);
  const firstPart = parts[0] || "";
  const intro = firstPart.replace(/^#\s+.+?\n+/, "").trim();
  
  const sections = parts.slice(1).map((part) => {
    const lines = part.split("\n");
    const heading = (lines[0] || "").trim();
    const body = lines.slice(1).join("\n").trim();
    return { heading, body };
  });
  
  return { intro, sections };
}
```
This is routed on the page to custom rendering wrappers:
- **"Method Steps":** Numbers are stripped and split by `/ \n\s*\d+\.\s+ /` to render as ordered, visually structured list items.
- **"How you know it's done":** Rendered inside the checkmarked `<DoneBox>`.
- **"What went wrong":** Rendered inside the warned `<MistakeNote>`.
- **"Amma's Note":** Styled inside the cursive-styled `<AmmaNote>`.
- **"New to this?":** Split by bullet points to render inside an expandable `<BeginnerNote>`.

### 4.3 Navigational Sibling Pagination
To enhance user flow, detail pages calculate sequential navigation paths:
- **Recipe Detail Page:** Sorts recipes alphabetically and retrieves `prevRecipe` and `nextRecipe` relative to the current index.
- **Journal Detail Page:** Sorts attempts chronologically and retrieves `prevJournalEntry` (next newer attempt) and `nextJournalEntry` (previous older attempt) to maintain a cohesive timeline.

### 4.4 Service Worker Cleanup
To eliminate port conflicts (e.g., when the application runs locally on port `3000` alongside other development servers utilizing service workers), a browser cleanup script runs once inside the client-side `Navigation` component:
```typescript
useEffect(() => {
  if (typeof window !== "undefined" && "serviceWorker" in navigator) {
    navigator.serviceWorker.getRegistrations().then((registrations) => {
      for (const registration of registrations) {
        registration.unregister().then((success) => {
          if (success) {
            window.location.reload();
          }
        });
      }
    });
  }
}, []);
```

---

## 5. FRONTEND NAVIGATION & PAGES

The site is organized into three major folders (`/recipes`, `/journal`, `/about`) wrapped inside a root layout.

### 5.1 Root Architecture & Routing

```
app/
├── layout.tsx                # Global context, font loading, layout wrapping
├── page.tsx                  # Home landing dashboard
├── globals.css               # Design variables and resets
├── components/
│   ├── Navigation.tsx        # Header & Mobile bottom-nav bar
│   └── ContentComponents.tsx # Structured layout presentation widgets
├── lib/
│   ├── content.ts            # Content parsing pipeline
│   └── markdown.tsx          # Fast markdown parsing
├── about/
│   └── page.tsx              # About & philosophy details
├── recipes/
│   ├── page.tsx              # Graduated recipes listing
│   └── [slug]/
│       └── page.tsx          # Step-by-step recipe display
└── journal/
    ├── page.tsx              # Logged attempts chronological timeline
    └── [slug]/
        └── page.tsx          # Attempt details, mistakes, and Amma's feedback
```

### 5.2 Component Layout Descriptions
- **`StatusPill`:** Displays standard statuses:
  - `tried-once`: Grey pill indicating initial experimentation.
  - `getting-there`: Orange pill indicating adjustments are in progress.
  - `reliable`: Green pill signifying stable graduation to recipe status.
- **`IngredientList`:** Table-style grid containing item name, measurement, and italic notes.
- **`ImageFrame`:** Implements next/image rendering, handling image load failures and displaying a beautifully styled dashed fallback layout for dishes lacking photography.

---

## 6. DEVELOPER OPERATIONS RUNBOOK

### 6.1 Requirements
- **Node.js:** version `v20.0.0` or higher (tested on `v24.17.0`)
- **Package Manager:** `npm` version `v10.0.0` or higher (tested on `v11.13.0`)

### 6.2 Executing Local Commands
Since the node directory is sometimes not globally configured on developer host environments, ensure commands are started using the absolute path or explicitly loaded environment:

#### 6.2.1 Installing Dependencies
```powershell
$env:PATH = "C:\Program Files\nodejs;" + $env:PATH
& "C:\Program Files\nodejs\npm.cmd" install
```

#### 6.2.3 Running Development Server
```powershell
$env:PATH = "C:\Program Files\nodejs;" + $env:PATH
& "C:\Program Files\nodejs\npm.cmd" run dev
```

#### 6.2.4 Creating Production Build
```powershell
$env:PATH = "C:\Program Files\nodejs;" + $env:PATH
& "C:\Program Files\nodejs\npm.cmd" run build
```

### 6.3 Content Deployment Runbook
To publish a new culinary entry, follow the steps outlined in [CONTENT_INTAKE_TEMPLATE.md](file:///c:/000_workspace_22626/1_Product%20Lab%20Portfolio/3_kala-kitchen-tales/kala-kitchen-tales/CONTENT_INTAKE_TEMPLATE.md):
1. Create your entry as an `.mdx` file inside `content/journal/` or `content/recipes/`.
2. Ensure the frontmatter matches the exact typescript interfaces.
3. Save local photos under `/public/images/<dishId>/` and reference them in the frontmatter.
4. Run `npm run build` locally to verify there are no compilation or typescript syntax errors.

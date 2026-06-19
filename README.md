# 🍲 Kala Kitchen Tales

> *"My mother cooks from memory. I’m turning it into a story."*

Welcome to **Kala Kitchen Tales**, a digital culinary notebook designed to document, refine, and translate the intuitive, memory-based South Indian home cooking of a mother (Amma) into precise, beginner-friendly instructions.

---

## 💡 The Problem It Solves

Traditional cooking doesn't use measuring cups or timers. It relies on sensory cues—knowing the oil is hot when mustard seeds splutter, or that the dal is ready when it starts to foam. For beginners, this makes learning traditional dishes incredibly difficult.

**Kala Kitchen Tales** solves this by:
1. **Documenting the Journey**: Logging every single cooking attempt, capturing mistakes, lessons learned, and Amma's corrective feedback.
2. **Standardizing the Cues**: Translating abstract concepts ("cook until ready") into visual, aromatic, and tactile cues.
3. **Graduating the Recipes**: Only when a dish has been repeatedly refined does it graduate from a "Journal Attempt" to a "Reliable Recipe".

---

## ✨ Key Features

* 📓 **Chronological Journal**: Live logs of every cooking attempt, detailing the exact variables and outcomes.
* 🎓 **Graduated Recipes**: A collection of foolproof, finalized recipes that have successfully graduated from the journal.
* ✍️ **Amma's Notes**: Handwritten-style callouts containing golden rules and intuitive advice direct from the source.
* ⚠️ **Mistake Tracking**: Highlighted warnings detailing *what went wrong* so you don't repeat the same errors.
* 📊 **Status Indicators**: Clean visual badges (`Tried once`, `Getting there`, `Reliable`) showing recipe confidence levels.
* 🎨 **Editorial Print Design**: A warm, paper-like tactile layout designed with Tailwind CSS v4, Fraunces (serif), and Inter (sans-serif) fonts.
* ⚡ **Database-Less Architecture**: High-speed, static pages generated entirely from plain Markdown/MDX files.

---

## 🛠️ Technical Details & Setup

This application is built with **Next.js 16 (App Router)** and **React 19**.

### Prerequisites
- **Node.js** (v20+)
- **npm** (v10+)

### Running Locally
To launch the development server on `http://localhost:3000`:
```bash
# Add Node.js to your path if not globally available, then install and run
npm install
npm run dev
```

### Building for Production
To compile the static pages and ensure code cleanliness:
```bash
npm run build
```

### Adding New Recipes or Journal Entries
All content lives in the `/content` directory as MDX files. To add a new attempt or recipe:
1. Refer to [CONTENT_INTAKE_TEMPLATE.md](file:///c:/000_workspace_22626/1_Product%20Lab%20Portfolio/3_kala-kitchen-tales/kala-kitchen-tales/CONTENT_INTAKE_TEMPLATE.md) for structure guidelines.
2. Create your `.mdx` file under `content/journal/` or `content/recipes/`.
3. Put dish photos inside `public/images/<dishId>/` and reference them in the frontmatter.
4. Run `npm run build` to verify formatting.

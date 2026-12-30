# Interview Insights (InterviewLens)

**Interview Insights** is a web platform where past candidates share real interview experiences alongside post-joining work culture reality. Unlike generic question dumps, InterviewLens bridges the gap between getting hired and knowing if the company was actually worth joining.

---

## 🌟 Key Features

1. **Before You Interview (Interview Process Breakdown)**
   - Round-by-round breakdown (Aptitude, Coding, Technical, HR).
   - Specific real questions asked (OOP, DSA, pseudocode, project architecture).
   - Actionable preparation strategies from candidates.

2. **After You Join (Post-Joining Reality - Key Differentiator)**
   - Color-coded Verdict badges: **Worth Joining** (Green), **Not Worth Joining** (Red), **Mixed** (Amber).
   - Benefits tags (salary bands, WFH policy, learning culture, internal project mobility).
   - Honest Pros & Cons of working there.

3. **🤖 Gemini AI Integrations**
   - **AI Interview Prep Assistant**: Interactive Q&A chat box grounded on the specific company's interview process and questions.
   - **AI Auto-Summarizer & Verdict Recommender**: Generates a 3-4 line TL;DR and auto-suggests a verdict based on pros/cons during experience submission.
   - **AI Similar-Experience Recommender**: Recommends related experiences with AI-written contextual explanations.

4. **🎨 Custom Theming System**
   - Baseline **Light** and **Dark** modes (persisted in `localStorage`, respects OS preferences).
   - **4 Accent Themes**: Ocean (Cyan/Indigo), Sunset (Orange/Rose), Emerald (Green/Teal), Violet (Purple/Pink).
   - Color-coded verdict badges and WCAG AA contrast compliance.

---

## 🔑 Demo Credentials

- **Username**: `sameer`
- **Password**: `sameer`

*(You can also use the 1-click "Autofill" button on the Sign In screen, or create a new account via the Register tab.)*

---

## 🚀 How to Run Locally

### Installation & Development
```bash
# Install dependencies
npm install

# Start full-stack development server (Express + Vite on port 3000)
npm run dev
```

### Production Build & Start
```bash
# Build Vite client and bundle Express server with esbuild
npm run build

# Start production server
npm start
```

---

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS, Lucide Icons
- **Backend**: Node.js, Express, File-based JSON Database Engine (`server/db.ts`)
- **AI Engine**: `@google/genai` TypeScript SDK (Model: `gemini-3.6-flash` running server-side)

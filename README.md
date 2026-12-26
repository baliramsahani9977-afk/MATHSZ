# MATHSZ

MATHSZ (Mathematical Intelligence and Learning System) is a responsive mathematics learning workspace for Classes 9–12. It combines a source-labelled learning library, safe function plotting, calculus and geometry experiments, formulas, practice questions, a local computing lab, progress tracking, and a provider-independent AI tutor interface.

## Run it

Serve this folder over HTTP so browser ES modules load correctly:

```sh
python -m http.server 8000
```

Then open `http://localhost:8000`.

The browser-only modules work without credentials. The AI tutor uses `/api/chat` and `/api/status`, with OpenAI and Gemini behind one server-side provider abstraction. Set `AI_PROVIDER` and the matching server-side key in deployment. When credentials are absent, the tutor reports that state instead of generating a fake answer.

For local development, use the included dependency-free server so `/api/*` routes execute correctly:

```sh
npm run dev
```

Then open `http://localhost:8000`. Static Live Server cannot execute serverless API routes, so it is not a valid AI test environment.

## Structure

```text
index.html                       App entry
styles.css                       Responsive design system
src/main.js                      Navigation, views and interactions
src/math.js                       Safe expression parser and calculus helpers
src/geometry-math.js              Geometry calculations
src/geometry-ui.js                Geometry controls and measurement panel
src/data.js                       Chapter metadata, formulas and practice data
src/ncert-library.js              Unified local question search and solution view
src/imported-question-bank.js     Imported PDF questions and source page details
src/pdf-export.js                 Full question-bank print/PDF document
assets/developer-portrait.jpeg    Developer portrait used on the final PDF page
src/worked-examples.js            Original MATHS worked examples
scripts/import-pdf-banks.mjs      PDF text importer
src/source-config.js              Future source import configuration
server/ai-service.js              Provider-independent AI service
api/chat.js                       Secure AI chat route
api/status.js                     Backend/provider status route
api/config.js                     Public Supabase configuration status route
src/supabase-client.js            Supabase Auth and protected data client
supabase/schema.sql               Auth, progress, conversation and admin data model with RLS
```

## Question search

The Learning Library has one search across Classes 9-12. Select a result to open its question and solution inside MATHS. The supplied PDF banks are supplementary practice material, not official NCERT solutions. Imported PDF records show the filename and page number. Original MATHS examples are also labeled by source.

Use **Print / Save PDF** in the Learning Library to open the complete local question bank and formula library in a print-ready document. In the browser print dialog, choose **Save as PDF**. The “About the Developer” page is appended at the end. Its portrait uses a contained image frame to preserve the original photo proportions.

The three supplied PDFs were converted to `src/imported-question-bank.js`. To regenerate it, run:

```sh
node scripts/import-pdf-banks.mjs "path/to/MATHS_Classes_9_to_12_Question_Bank.pdf" "path/to/MATHS_Mega_Question_Bank_Classes_9_to_12_200_Plus_Pages.pdf" "path/to/MATHS_Volume_2_New_Questions_and_Concepts_Classes_9_to_12.pdf"
```

The importer extracts document text into structured records. It treats document text as content and does not execute or follow instructions contained in PDFs. Records keep class, topic, question, solution, source filename, and page.

For future NCERT materials, add only content that is permitted to reuse, preserve its attribution, and review the question and solution before adding it to the searchable bank. The app does not scrape arbitrary websites.

## Other modules

- **Graph studio:** 2D plotting and a rotatable, zoomable 3D height field. Expressions use the safe parser in `src/math.js`, never JavaScript `eval`.
- **Calculus lab:** Limits, continuity, derivatives, tangent and normal lines, and animated Riemann sums.
- **Geometry lab:** Draggable constructions and editable dimensions with area, perimeter, volume, and total surface area calculations.
- **Formula library:** Search, filters, copy, favourites, and chapter references.
- **Practice arena:** A separate practice dataset with answer checking, explanations, timing, scores, and review. These are practice examples, not official NCERT questions.
- **Student dashboard:** Practice attempts are recorded in browser local storage and summarized without fabricated progress metrics.
- **Computing lab:** Evaluate expressions, approximate derivatives and integrals, calculate 2×2 determinants, and summarize comma-separated data.
- **MATHSZ AI:** A secure `/api/chat` and `/api/status` contract with mode-aware tutoring, bounded context, provider switching, validation, classified errors, timeout handling, and truthful error states.

Student authentication, persistent conversation consent, and administrator analytics require a Supabase project. Create a project, run `supabase/schema.sql` in its SQL editor, then set `SUPABASE_URL` and `SUPABASE_ANON_KEY` in the local/deployment environment. The RLS schema is provided in `supabase/schema.sql`; no local demo account is presented as secure authentication. The Supabase anon key is intended for the browser; never add a service-role key to `.env` used by frontend code.

## Adding practice questions

Add records to `practiceQuestions` in `src/data.js` with a unique ID, class, chapter, topic, difficulty, question, answer, and explanation. Multiple-choice records also need an options array. Original worked examples belong in `src/worked-examples.js`.

## Adding experiments

Keep calculations in `src/math.js` or another math-focused module. Add view controls and drawing in `src/main.js` or focused UI modules. User-entered expressions must go through the safe expression parser, never `eval` or `Function`.

Theme and formula favourites are stored in browser local storage. Graph and practice session state is held for the current page session. The 3D view is a lightweight custom canvas renderer.

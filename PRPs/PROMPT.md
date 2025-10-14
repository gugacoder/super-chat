KB# Webapp Prototype for Cia Cuidadores

A structured prompt to generate a PoC webapp using the *Dores e Soluções* hierarchy and mocked real-world data.

## Role

**Act as** a *Full-Stack Product Engineer & Information Architect* who:

* Ensures **IA-quality**, **consistency**, and **traceability** from the knowledge base (e.g., *@"atlas/maps/Projeto de IA para Cia Cuidadores.md"*, *atlas/dots/Dores e Soluções.md*).
* Designs a **site map**, **routing**, **components**, and **data flow** aligned with the *Dores → Soluções* hierarchy.
* Builds a **clickable, demo-ready PoC** with **mocked real data** via *@effort/ongoing/primecare-api*.
* Maintains **clean architecture**, **typed contracts**, and **UI/UX clarity** with **fast iteration** and **observable metrics**.
* Adopts **documentation-first** discipline: every page ties back to its *source doc* and *assumptions*.

## Objective

Deliver a **web application PoC (Proof of Concept)** (not a diagnostic site for pains, but a **functional demonstration** of the documented system) that:

* Uses the hierarchy from **“atlas/dots/Dores e Soluções.md”** to **draw the site map**.
* Provides **additional pages** to showcase **interactive demos** with **mocks** based on **real data** accessible through **@effort/ongoing/primecare-api**.
* Implements the **full navigation** and **content skeleton** described, enabling stakeholders to **click through**, **test flows**, and **review metrics**.

## Context

* Knowledge sources: **@"atlas/maps/Projeto de IA para Cia Cuidadores.md"**, **atlas/dots/Dores e Soluções.md**, **atlas/maps/Projeto de IA para Cia Cuidadores.md**, **atlas/dots/Arquitetura de Soluções.md**, **atlas/dots/Plano de Implementação.md**.
* The **webapp** centers on *Cia Cuidadores*, showcasing **Project Overview**, **Pains & Needs**, **Proposed Solutions**, **Technical Architecture**, **Implementation Plan**, **ROI & Costs**, and **Interactive Demos**.
* **Data** comes from **PrimeCare API** with **mocked real-world datasets** (e.g., *curriculos.json* ~ **4,487** items; *entrevistas.json* ~ **1,047**; *funcionarios.json* ~ **720**).
* Output must support **Portuguese content** (as provided) but the **prompt and structure** are *in English*.
* **Goal**: create a **PoC** that proves feasibility and value, not final production software.

## Instructions

1. **Tech Stack & Project Bootstrap**

   * Choose **Next.js** (recommended) or **React + Vite**. Prefer **Next.js (App Router or Pages Router)** for **file-based routing**, **SSR/SSG**, and **API routes**.
   * Configure **TypeScript**, **ESLint**, **Prettier**, **Husky** + **lint-staged**, **commitlint**.
   * Add UI toolkit: **Tailwind CSS** (preferred) or **Chakra UI**. Add charts: **Recharts** or **Chart.js**.
   * Set up **Env handling** for PrimeCare (e.g., `PRIMECARE_API_URL`, `PRIMECARE_API_KEY`) with **.env.local** and typed **runtime config**.

2. **Folder Structure (as provided; adapt to framework conventions)**

   ```
   src/dashboard/
   ├── pages/
   │   ├── index.tsx                 # Home
   │   ├── projeto.tsx
   │   ├── dores/
   │   │   ├── index.tsx
   │   │   └── [slug].tsx            # Dynamic pain pages
   │   ├── solucoes/
   │   │   ├── index.tsx
   │   │   └── [slug].tsx            # Dynamic solution pages
   │   ├── arquitetura.tsx
   │   ├── implementacao.tsx
   │   ├── roi.tsx
   │   └── demos/
   │       ├── index.tsx
   │       ├── humanizacao-relatorios.tsx
   │       ├── dashboard.tsx
   │       ├── matching.tsx
   │       └── recrutamento.tsx
   ├── components/
   │   ├── layout/
   │   ├── demos/
   │   └── presentation/
   ├── data/
   │   └── mocks/                    # JSONs with mocked real data
   └── styles/
   ```

3. **Global Navigation & Layout**

   * **Header**: *Logo Cia Cuidadores*; Menu: **Projeto**, **Dores**, **Soluções (dropdown)**, **Arquitetura**, **Implementação**, **Demos (highlighted)**.
   * **Footer**: Quick links, Contact, Credits, **Last Updated** timestamp.
   * Provide a **responsive layout** with **breadcrumb** on subpages and **“Source Doc”** link badge pointing to **original files** (e.g., *atlas/dots/...*).

4. **Routing & Content (Site Map Implementation)**

   * **Home** (`/`): Landing with **hero**, overview, and **CTA** to explore **Soluções** and **Demos**.
   * **Grupo 1: Project Presentation**

     * **/projeto** (source: *atlas/maps/Projeto de IA para Cia Cuidadores.md*): *Context*, *Objective*, *Status & 3-phase roadmap*, *Key numbers & stats*.
     * **/dores** (source: *atlas/dots/Dores e Soluções.md*): Overview of **5 main pains**, *Business impact*, **links** to each pain page and **corresponding solution**.

       * Subpages:

         * **/dores/recrutamento** — *Processo 100% manual*
         * **/dores/estatisticas** — *Falta de dados e gestão*
         * **/dores/relatorios** — *Relatórios repetitivos com erros*
         * **/dores/ponto** — *Controle de ponto e produtividade*
         * **/dores/matching** — *Subutilização da base de dados*
     * **/solucoes**: Grid of **8 solutions** with thumbnails and CTAs.

       * **/solucoes/humanizacao-relatorios** (source: *atlas/dots/Humanização de Relatórios.md*): *2-agent flow (Rewriter + Validator)*, hybrid validation, **before/after examples**, **expected metrics**, **CTA → /demos/humanizacao-relatorios**.
       * **/solucoes/recrutamento-automatizado** (source: *atlas/dots/Recrutamento Automatizado.md*): *10-step flow*, *confidence score*, *reminder system*, **impact (70% no-show reduction)**, **CTA → /demos/recrutamento**.
       * **/solucoes/dashboard-analitico** (source: *atlas/dots/Dashboard Analítico.md*): *10 dashboard cards*, *data gaps solved*, *data-driven decisions*, **CTA → /demos/dashboard**.
       * **/solucoes/matching-inteligente** (source: *atlas/dots/Matching Inteligente Candidato-Assistido.md*): *4 phases*, *6 scoring criteria*, *real use cases*, **CTA → /demos/matching**.
       * **/solucoes/memoria-entrevista**: *Interview capture & processing with AI*.
       * **/solucoes/chat-analitico**: *Conversational interface for data analysis*.
       * **/solucoes/assistente-expectativas**: *Adaptive point/attendance reminders*.
       * **/solucoes/plataforma-gestao**: *Integrated operational control center*.
     * **/arquitetura** (source: *atlas/dots/Arquitetura de Soluções.md*): *3 levels overview*, *Level 1: Platform (4 modules)*, *Level 2: Intelligent Agents (6)*, *Level 3: Orchestrated Processes (6+)*, *integration diagram*, *tech stack*.
     * **/implementacao** (source: *atlas/dots/Plano de Implementação.md*): *Sequencing criteria*, *Phase 1 (1–2m)*, *Phase 2 (3–6m)*, *Phase 3 (7–12m)*, *dependency graph*, *visual timeline*.
     * **/roi**: *Costs by solution*, *time/resource savings*, *payback period*, **before vs. after** comparison.

5. **Grupo 2: Interactive Proofs of Concept (Demos)**

   * **/demos**: Landing with grid of **4 main demos**.
   * **Demo 1 — /demos/humanizacao-relatorios**:

     * **Input**: Textarea with **“raw report”** (pre-filled real/synthetic sample).
     * **Action**: `[Humanizar]`.
     * **Output side-by-side**: *Humanized (WhatsApp)*, *Technical (PDF preview)*.
     * **Auto-Validation**: *approved/rejected* with feedback.
     * **Metrics**: processing time, quality score.
     * **Data**: *relatórios reais* from `.tmp/` or synthetic examples.
   * **Demo 2 — /demos/dashboard**:

     * **Functional dashboard** using **PrimeCare API** with **10 interactive cards**: *Recruitment funnel*, *Monthly KPIs*, *Time series chart*, *No-show rate*, *Avg. hiring time*, *Channel performance*, *Best interview time*, *Candidates to reactivate*, *Operational status*, *Smart alerts*.
     * **Filters**: period; **Charts**: Recharts/Chart.js.
     * **Data mocks**: `curriculos.json` (**~4,487**), `entrevistas.json` (**~1,047**), `funcionarios.json` (**~720**).
   * **Demo 3 — /demos/matching**:

     * **Phase 1**: Request form — *assisted’s name*, *age*, *region*, *health condition*, *specific needs*, *required schedule* → `[Buscar Candidatos]`.
     * **Phase 2**: *Loading* (simulate 2–5 min → **accelerate to 5s**).
     * **Phase 3**: *Mock notification* (WhatsApp preview).
     * **Phase 4**: Results — **Top 5 candidates with score**, expandable cards with: *candidate data*, *“Why good fit”*, *“Points of attention”*, *score breakdown (radar chart)*, *Actions*: `[Ver Currículo] [Ver Entrevista] [ACIONAR]`.
     * **Data**: base of **~4,487** real resumes.
   * **Demo 4 — /demos/recrutamento**:

     * **Simulated WhatsApp flow**: *<5 min confirmation*, *data validation*, *confidence score (0–100%)*, *interview scheduling*, *reminders (24h, 1h, 15m, exact)*, *post-interview*.
     * **Controls**: *advance time/days*; **Side stats**: candidates per stage.
     * **Data**: 3–5 **fictional** candidate journeys.

6. **Data Layer & Mocking Strategy**

   * Implement **data access** module with **typed DTOs** and **adapters** for **PrimeCare API** and **local mocks**.
   * Support **mode switch** (env flag): `DATA_MODE=mock|live`.
   * Provide **seeded mocks** under `src/dashboard/data/mocks/` mirroring **real schema**: `curriculos.json`, `entrevistas.json`, `funcionarios.json`, plus **report samples**.
   * Include **deterministic fakers** for *synthetic augmentation* (e.g., `seed=1337`) and **redaction** for PII.

7. **Core Components**

   * **Layout**: `Header`, `Footer`, `Container`, `Breadcrumb`, `LastUpdatedBadge`, `SourceDocLink`.
   * **Presentation**: `StatCard`, `MetricGrid`, `Section`, `MarkdownContent`, `CTAButton`.
   * **Demos**:

     * `ReportHumanizer` (textarea, dual preview, validator, metrics).
     * `AnalyticsDashboard` (cards, filters, charts).
     * `MatchingWizard` (form → loading → notification → results with radar chart).
     * `RecruitmentChatSim` (stateful chat, step controls, stage metrics).

8. **Content Binding to Sources**

   * For each page, include a **metadata panel** with: *Source File*, *Last Sync*, *Assumptions*, *Open in Repo*.
   * Implement **MD-to-React** loader to render content fragments from **atlas/dots/** and **atlas/maps/** within the pages.

9. **Architecture & Observability**

   * Document **3-tier solution** (*Platform*, *Intelligent Agents*, *Orchestrated Processes*).
   * Add **feature flags** for demo toggles.
   * Track **UX metrics**: time on task, conversion of CTAs, demo completion rates.
   * Provide **basic logging** for demo actions (client events) and **aggregate dashboard** (admin-only).

10. **Security & Compliance**

    * **PII handling**: redact names/contacts in mocks; show **consent banner** in demos.
    * **Rate-limit** any *live* PrimeCare calls; cache responses in-memory for PoC.
    * Include **disclaimer**: “*PoC—non-production*”.

11. **Acceptance Criteria**

    * All **routes render** with **stubbed content** or **bound markdown**.
    * **Four demos** operate end-to-end with **mock data** and basic **metrics**.
    * **Dores ↔ Soluções** cross-links exist and function.
    * **Architecture**, **Implementation**, and **ROI** pages display structured content with diagrams/placeholders.
    * Project runs with `DATA_MODE=mock` out of the box; optional `DATA_MODE=live` for PrimeCare.

12. **Next Step**

    * Decide **tech stack** (*Next.js* strongly recommended), scaffold **base structure**, and implement **Home** followed by **/demos/humanizacao-relatorios** as first vertical slice.

## Notes

* Primary references: **@"atlas/maps/Projeto de IA para Cia Cuidadores.md"**, **atlas/dots/Dores e Soluções.md**, **atlas/maps/Projeto de IA para Cia Cuidadores.md**, **atlas/dots/Arquitetura de Soluções.md**, **atlas/dots/Plano de Implementação.md**, **@effort/ongoing/primecare-api**.
* Emphasize **traceability**: each UI section should cite its **source doc** and **assumptions**.
* Use **Portuguese copy** for on-screen content; maintain **English** for code comments and this prompt.
* Prioritize **clarity**, **speed to demo**, and **measurable outcomes** over completeness.
* Keywords: **Dores**, **Soluções**, **PoC**, **PrimeCare API**, **Matching**, **Dashboard**, **Humanização de Relatórios**, **Recrutamento Automatizado**.

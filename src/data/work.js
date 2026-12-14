export const studies = [
  {
    slug: 'careeros',
    kicker: 'Engineering docs',
    title: 'CareerOS',
    status: 'The engineering knowledge base is published. The product screens are still empty.',
    summary:
      'CareerOS Engineering Docs is the public record: product, architecture, and decisions, written beside the code. The API and web shell run. The AI features described in the docs are still drafts.',
    links: [
      { href: 'https://mahelet-kassa.github.io/CareerOS/', label: 'CareerOS Engineering Docs' },
      { href: 'https://github.com/mahelet-kassa/CareerOS', label: 'Source' },
    ],
    sections: [
      {
        heading: 'Problem',
        paragraphs: [
          'Software engineers rewrite the same history for every application, and the rewritten version drifts away from the work they actually did. CareerOS is meant to keep a profile of real work, tailor materials from that profile, and track what happens after an application goes out.',
          'The product vision calls CareerOS the system of record for one person’s job search: the workspace between wanting a new role and signing an offer. A generated line has to trace back to a fact in the profile. That rule is written down. It is not implemented in the product yet.',
        ],
      },
      {
        heading: 'The published docs',
        paragraphs: [
          'CareerOS Engineering Docs is live at mahelet-kassa.github.io/CareerOS. The pages are Markdown in the repository, reviewed with the code, and published with MkDocs. The set is organized as product, architecture, backend, frontend, AI, data, API, decisions, engineering, and operations. Architecture pages use the C4 model. Decisions are ADRs. Each page is marked current, draft, stub, or stale, so a reader can see what has been checked against the code.',
          'The current pages include the product vision, requirements, user stories, roadmap, architecture overview, tech stack, backend and frontend overviews, schema, migrations, testing strategy, and the stakeholder changelog. The AI section — retrieval, resume processing, matching, prompts — is marked draft. Those pages describe the design. They are not a claim that the pipeline is running.',
        ],
      },
      {
        heading: 'What is built',
        paragraphs: [
          'The repository is a monorepo. apps/core-api is a Spring Boot 3 service on Java 21. apps/web is a Next.js and TypeScript client. Postgres 16 with pgvector runs in Docker, published on host port 5433 so it does not collide with another Postgres already on 5432. Schema changes go through Flyway. The first migration creates a users table and enables the vector extension so a later migration can add embeddings without changing the database image.',
          'The API is an OAuth 2.0 resource server. It checks bearer tokens against an OIDC issuer and denies every other route by default. The health check stays public. The web app runs the authorization-code flow with Auth.js, keeps the session in an httpOnly cookie, and redirects protected routes to login. The changelog records Auth0 as the intended provider. The tenant and environment variables are not configured, so a browser sign-in has not been proven.',
          'The app shell has Dashboard, Profile, Jobs, Applications, Insights, and Settings. Each of those screens is an empty state that names the user story it is waiting for. There is no separate AI service in the apps directory. The architecture notes describe one as a later boundary.',
        ],
      },
      {
        heading: 'Decisions',
        paragraphs: [
          'Login is a managed identity provider, not a password table in this API. Career history is sensitive, and the engineering time is supposed to go into the product rather than into another auth system. The web client is written against issuer discovery, so Auth0 and another OIDC provider differ by configuration.',
          'The recorded structure is a modular monolith plus one AI service, so a model failure cannot take down the transactional API. That service is not in the apps directory. The Gradle wrapper is committed so CI and a laptop run the same build, and the changelog is kept separate from the engineering journal.',
        ],
      },
      {
        heading: 'Not built',
        paragraphs: [
          'Job-post capture, match scores, GitHub evidence, resume generation, and application insights are named in the interface and are not implemented. pgvector is enabled and there are no embedding columns yet. Treat CareerOS as a production-minded foundation with an honest empty product, not as a finished career platform.',
        ],
      },
    ],
  },
  {
    slug: 'agentforge',
    kicker: 'Applied AI',
    title: 'AgentForge',
    status: 'Still an OpenEMR audit. There is no clinical agent in this repository.',
    summary:
      'A physician room-entry co-pilot beside OpenEMR. The goal is chart context in about 90 seconds. The repository has not left the audit phase, and it does not make clinical decisions.',
    links: [],
    sections: [
      {
        heading: 'Problem',
        paragraphs: [
          'A physician walking into a room needs a short, sourced picture of the patient, not a chatbot that can invent a history. AgentForge is the project for that workflow: read the chart, stay inside a template, and refuse when the record does not support an answer.',
          'The intended boundary is read-only access to an OpenEMR system. The model is not supposed to choose clinical actions. This is not a production clinical product.',
        ],
      },
      {
        heading: 'What is in the repository',
        paragraphs: [
          'The project tree I inspected is gauntlet-ai/ai-engineering-workflow/agent-forge. Its status file, updated 16 September 2026, still says Phase 1: understand and audit OpenEMR. The next ticket is to run OpenEMR locally with sample patients. docs/AUDIT.md is a stub, and the phase exit is that audit. The README marks the agent, the interface, retrieval, and the evaluation harness as out of scope until the audit exists.',
          'A board app can track those tickets. That is the software in the folder. There is no FHIR client, no tool layer, and no model call in that tree.',
        ],
      },
      {
        heading: 'Why the audit comes first',
        paragraphs: [
          'The hard gate is written down on purpose. An agent beside a medical record is only as trustworthy as the data path under it. Designing prompts before the record system is understood would make the safety story fictional. The 90-second workflow, template answers, and refusal behavior are the requirements. They are not features I can demonstrate from this code.',
        ],
      },
    ],
  },
  {
    slug: 'zoma',
    kicker: 'Business system',
    title: 'Zoma Coffee Roaster',
    status: 'I started the business and handed it to my parents. I do not operate it.',
    summary:
      'A family Ethiopian specialty coffee business, built as an operation and then handed over. The software in the repository is a flavor wheel for the coffees, not the company.',
    links: [
      {
        href: 'https://github.com/mahelet-kassa/Zoma-coffee-roaster-Coffee--Flavor-Wheel',
        label: 'Flavor wheel source',
      },
    ],
    sections: [
      {
        heading: 'The operation',
        paragraphs: [
          'Zoma is a family-run Ethiopian specialty coffee business. I created it: the supply relationships, the product setup, the brand and packaging, the digital presence, the marketing, the sales path, and the day-to-day operating basics. My parents run it now. There is no café, and I am not the operator.',
          'The work was connecting incomplete pieces until they functioned as one business. Sourcing, roasting, packaging, a way for someone to find the coffee, and a way for a wholesale or retail partner to buy it are different systems. They fail separately if nobody owns the handoff between them. That is the same problem as an integration, with invoices and farmers instead of APIs.',
        ],
      },
      {
        heading: 'The software, separately',
        paragraphs: [
          'The repository Zoma-coffee-roaster-Coffee--Flavor-Wheel is a React and D3.js tasting tool. It covers four origins the business sells: Harrar, Sidamo, Yirgacheffe, and Guji. A person can select a flavor family, read tasting notes and a brew suggestion, and keep a tasting journal in the page. The project text describes the coffees as organic, fair trade, and sustainably sourced. I do not have a public ledger here for volumes, contracts, or partners, so this page does not invent them.',
          'The flavor wheel is a product surface for the coffee. It is not the supply chain, and it is not evidence that I still run Zoma.',
        ],
      },
    ],
  },
  {
    slug: 'tillred',
    kicker: 'Practice',
    title: 'Tillred',
    status: 'A direction. No clients, revenue, or finished engagements are claimed here.',
    summary:
      'Practical implementation for a business problem. The tool follows the problem. Tillred is how I want to do that work, not a record of work already sold.',
    links: [],
    sections: [
      {
        heading: 'The idea',
        paragraphs: [
          'A company rarely needs another AI product on a shelf. It needs a process that is slow, blind, or split across tools. Tillred is the name for that kind of engagement: understand the operation, then choose the smallest system that changes it.',
          'Depending on the problem, that system might be an agent, an API, a CRM change, a workflow, a site, an internal tool, a retrieval index, or a simpler process with no model at all. The choice is the work. Leading with a model is how implementations miss the business.',
        ],
      },
      {
        heading: 'What this page is not',
        paragraphs: [
          'I did not find a Tillred repository, a client list, or a completed engagement to cite. Nothing on this site should be read as a delivered consulting project, a revenue number, or a logo wall. Zoma is the operating example I can point to, and it is a business I started, not a Tillred client.',
          'If you have a real process to change, the contact page is the way to start the conversation.',
        ],
      },
    ],
  },
]

export const earlier = [
  {
    title: 'E-commerce platform',
    summary: 'A MERN and Redux storefront with a shopping cart that accepts PayPal and card payments.',
    live: 'https://ecommerce-mern-omega-ochre.vercel.app/',
    code: 'https://github.com/mk1366/ecommerce-mern/tree/master',
    image: '/images/pro-shop.jpg',
  },
  {
    title: 'Restaurant reservations',
    summary: 'A React and Express reservation system with Twilio SMS confirmations and an automated waitlist.',
    live: 'https://restaurant-reservation-sooty.vercel.app/',
    code: 'https://github.com/mahelet-kassa/restaurant-reservation',
    image: '/images/portfolio/restaurant-reservation.jpg',
  },
  {
    title: 'BEEHIVE',
    summary: 'A team-built event app for browsing events, RSVPs, and editing the events you create.',
    live: 'https://ga-zero-to-hero.github.io/beehive-client/',
    image: '/images/portfolio/beehive.png',
  },
  {
    title: 'Recipe Finder',
    summary: 'A React Native app for finding recipes by ingredient, diet, and cuisine.',
    code: 'https://github.com/mahelet-kassa/recipie-app-rn',
    image: '/images/portfolio/recipie-finder.jpg',
  },
]

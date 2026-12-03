import type { VisualVariant } from '../components/ProjectVisual'

export type DiagramNode = {
  title: string
  detail?: string
  meta?: string
  accent?: boolean
}

export type DiagramColumn = {
  label: string
  caption?: string
  nodes: DiagramNode[]
}

export type Project = {
  slug: string
  name: string
  kicker: string
  category: string
  year: string
  status: string
  statusTone: 'shipped' | 'testing' | 'development' | 'limited' | 'verified'
  tagline: string
  summary: string
  description: string
  role: string
  focus: string[]
  stack: string[]
  links: {
    github?: string
    live?: string
    note?: string
  }
  visual: VisualVariant
  featured: boolean
  overview: string[]
  problem: string[]
  approach: string[]
  diagram: {
    title: string
    code: string
    columns: DiagramColumn[]
    footer?: string
  }
  features: { title: string; detail: string }[]
  decisions: { title: string; detail: string }[]
  challenges: { title: string; detail: string }[]
  contribution: string[]
  verification: {
    title: string
    body: string
    items?: string[]
  }
}

export const projects: Project[] = [
  {
    slug: 'zynkly',
    name: 'Zynkly',
    kicker: 'On-demand home services',
    category: 'Consumer mobile product',
    year: '2026',
    status: 'Android closed test completed',
    statusTone: 'testing',
    tagline: 'A mobile-first marketplace that turns a service need into a booked professional.',
    summary:
      'An Android application connecting customers with home-service professionals — authentication, service discovery, cart and scheduling, booking history, payments, and notifications in one consumer flow.',
    description:
      'React Native and Expo application with Supabase authentication, Zustand state, Razorpay checkout, location context, realtime booking updates, and a modular service-oriented structure.',
    role: 'Product engineering · mobile architecture · integrations',
    focus: ['Mobile engineering', 'Authentication', 'Payments', 'Product thinking'],
    stack: ['React Native', 'Expo Router', 'Supabase', 'Zustand', 'Razorpay', 'Expo Location'],
    links: {
      github: 'https://github.com/deepakgitproject/Zynk_v1',
      note: 'Google Play production approval must be re-checked before publishing a store link.',
    },
    visual: 'zynkly',
    featured: true,
    overview: [
      'Zynkly is an on-demand home-services application built around a simple promise: a customer should be able to find a trusted professional, understand the service, and complete a booking without friction. The product is designed mobile-first, with four customer tabs and the booking journey as the primary surface.',
      'The application is implemented with React Native and Expo, using Expo Router for navigation and a modular folder structure that separates screens, components, services, state, constants, and utilities. Supabase provides the backend, auth, storage, and realtime layer; Zustand manages client state with AsyncStorage persistence.',
      'The inspected source supports more than the repository README claims: booking history, booking detail, ratings and reviews, cart scheduling, avatar upload, push-token registration, and realtime booking updates are all implemented. The README roadmap is stale, so this case study follows the code.',
    ],
    problem: [
      'Home-service discovery is fragmented across phone calls, informal referrals, and disconnected messaging. Customers need a reliable way to compare services, understand pricing, and book with confidence.',
      'For a mobile product, the hard part is not a single screen. It is the chain of trust across authentication, location, service selection, scheduling, payment, and post-booking communication. Every step has to work on a constrained device and a variable network.',
    ],
    approach: [
      'I structured the application around clear boundaries: screens for the customer journey, reusable components for the interface, services for external integrations, a Zustand store for shared state, and utility modules for cross-cutting concerns. The customer area uses an Expo Router stack with four visible tabs.',
      'Authentication supports both Google OAuth and email OTP, giving users a low-friction entry point while keeping the identity flow inside Supabase. The cart supports ASAP and scheduled slots; checkout checks serviceability, opens Razorpay, and writes a PENDING booking. Booking detail, review, profile media, push tokens, and realtime updates complete the post-booking loop.',
      'The current implementation stops short of a production-hardened marketplace: the live map is a placeholder, payments are created client-side without server-side signature verification, and the notification deep link does not resolve the booking identifier. Those are documented as engineering gaps, not hidden.',
    ],
    diagram: {
      title: 'Customer application topology',
      code: 'FIG. 01 / ZYNKLY',
      columns: [
        {
          label: 'Client',
          caption: 'Expo / React Native',
          nodes: [
            { title: 'Expo Router', detail: 'File-based navigation', meta: 'app/', accent: true },
            { title: 'Screens & components', detail: 'Customer journey', meta: 'components/' },
            { title: 'Zustand store', detail: 'Shared client state', meta: 'store/' },
          ],
        },
        {
          label: 'Application services',
          caption: 'Integration layer',
          nodes: [
            { title: 'Auth service', detail: 'OAuth · email OTP', meta: 'services/' },
            { title: 'Location context', detail: 'Permission · reverse geocode', meta: 'services/' },
            { title: 'Payments', detail: 'Razorpay client checkout', meta: 'services/' },
            { title: 'Realtime updates', detail: 'Booking channels', meta: 'Supabase' },
          ],
        },
        {
          label: 'Platform',
          caption: 'Managed backend',
          nodes: [
            { title: 'Supabase Auth', detail: 'Identity & sessions', meta: 'managed', accent: true },
            { title: 'Supabase database', detail: 'Bookings · profiles', meta: 'managed' },
            { title: 'Supabase storage', detail: 'Avatar bucket', meta: 'managed' },
            { title: 'AsyncStorage', detail: 'Session persistence', meta: 'device' },
          ],
        },
        {
          label: 'Delivery',
          caption: 'Android release',
          nodes: [
            { title: 'EAS build', detail: 'Expo application services', meta: 'build' },
            { title: 'com.zynkly.app', detail: 'Android package', meta: 'release' },
            { title: 'Closed testing', detail: '12+ testers · 14 days', meta: 'completed', accent: true },
          ],
        },
      ],
      footer:
        'Production approval is not claimed. The live map is a placeholder, location is used for permission and reverse geocoding, and payment verification is client-side in the inspected source.',
    },
    features: [
      { title: 'Authentication', detail: 'Google OAuth and email OTP through Supabase, with persisted sessions.' },
      { title: 'Service discovery', detail: 'Four-tab customer area with home services and a service catalogue.' },
      { title: 'Cart & scheduling', detail: 'Cart state with ASAP and scheduled booking slots.' },
      { title: 'Serviceability check', detail: 'Address context checked before checkout.' },
      { title: 'Payments', detail: 'Razorpay checkout that creates a PENDING booking.' },
      { title: 'Booking history', detail: 'Booking list, detail view, and a review and rating flow.' },
      { title: 'Realtime updates', detail: 'Supabase channel drives live booking status updates.' },
      { title: 'Profile & media', detail: 'Avatar upload to Supabase storage with client-side image resizing.' },
      { title: 'Notifications', detail: 'Push-token registration and a notification surface.' },
      { title: 'Release pipeline', detail: 'EAS build configuration with a Play closed-testing cycle.' },
    ],
    decisions: [
      {
        title: 'Supabase as the backend boundary',
        detail:
          'A managed Postgres, auth, and storage layer reduced the operational surface for a solo mobile build while keeping the data model relational.',
      },
      {
        title: 'Zustand over heavier global state',
        detail:
          'The application state is intentionally small and local. A lightweight store with AsyncStorage persistence keeps the codebase legible.',
      },
      {
        title: 'Expo Router for navigation',
        detail:
          'File-based routing makes the screen hierarchy visible in the folder structure and keeps deep links and release builds manageable.',
      },
      {
        title: 'Integrations behind services',
        detail:
          'Payment, location, auth, and notification logic live in service modules instead of leaking into screens, so vendor changes stay contained.',
      },
    ],
    challenges: [
      {
        title: 'Testing a consumer release without a production claim',
        detail:
          'The app completed a Google Play closed test with at least 12 testers over 14 days. Production approval is a separate gate; this portfolio does not present closed testing as a live launch.',
      },
      {
        title: 'Payment verification is client-side',
        detail:
          'Razorpay checkout is created on-device. A production marketplace would need server-side order creation and signature verification before treating a payment as trusted.',
      },
      {
        title: 'Map and notification edge cases',
        detail:
          'The live tracking map is a placeholder in the inspected source, and the notification deep link passes a different identifier than the booking detail screen expects. Both are documented as open gaps.',
      },
      {
        title: 'Auth across multiple entry points',
        detail:
          'Google OAuth and email OTP create different session paths. Keeping a single persisted auth state in the client was essential for predictable routing.',
      },
    ],
    contribution: [
      'Designed the application structure and customer journey across screens, components, services, store, constants, and utilities.',
      'Implemented the React Native / Expo application with Expo Router navigation and Zustand state.',
      'Integrated Supabase authentication (Google OAuth and email OTP), session persistence, location context, Razorpay checkout, notifications, realtime updates, and profile media.',
      'Built the cart, serviceability, booking history, detail, and review flows.',
      'Prepared the Android release configuration under com.zynkly.app and completed a Google Play closed-testing cycle with 12+ testers over 14 days.',
    ],
    verification: {
      title: 'Source-verified status',
      body:
        'The public repository confirms the application structure and feature set. Store approval is a moving external state, so this case study stops at the verified closed-testing milestone. The repository should be cleaned of demo credentials and checked for exposed configuration before any production publication.',
      items: [
        'Android package: com.zynkly.app',
        'Expo slug: zynkly-app',
        'Closed testing: 12+ testers over 14 days (project record)',
        'Production release: confirm in Play Console before publishing',
        'Known gaps: live map placeholder, client-side payment verification, notification deep-link mismatch',
      ],
    },
  },
  {
    slug: 'swarmcity',
    name: 'SwarmCity',
    kicker: 'Multi-agent smart city simulation',
    category: 'Agentic AI system',
    year: '2026',
    status: 'In development',
    statusTone: 'development',
    tagline: 'A simulated city where specialised agents coordinate, call tools, and leave a trace.',
    summary:
      'A multi-agent simulation exploring how specialised AI agents can coordinate around urban systems, with a FastAPI backend, a React dashboard, persistent records, and observability.',
    description:
      'Google Agent Development Kit and Gemini agents orchestrated through a Python backend, with a TypeScript dashboard and Langfuse traces.',
    role: 'Agent architecture · backend APIs · full-stack implementation',
    focus: ['Agent orchestration', 'Tool use', 'Observability', 'Simulation design'],
    stack: ['Google ADK', 'Gemini', 'Python', 'FastAPI', 'React', 'TypeScript', 'SQLite', 'Langfuse'],
    links: {
      note: 'The repository is not public in the inspected GitHub profile. A private code walkthrough can be arranged.',
    },
    visual: 'swarmcity',
    featured: true,
    overview: [
      'SwarmCity explores a specific question: what changes when a city simulation is built from specialised agents instead of a single monolithic model? The project models urban domains as separate agent responsibilities, then coordinates them through an orchestration layer.',
      'The system pairs a Python backend with a React and TypeScript dashboard. Google Agent Development Kit and Gemini provide the agent layer; FastAPI exposes simulation APIs; SQLite persists simulation records; Langfuse provides observability into agent runs and handoffs.',
    ],
    problem: [
      'A single general-purpose agent tends to blur responsibility. It is difficult to inspect why a decision was made, where a tool was called, or which domain an answer came from.',
      'A simulation adds another constraint: state has to persist, events have to be sequenced, and the interface has to make the system understandable to a human observer. The project is as much about legibility as it is about agent intelligence.',
    ],
    approach: [
      'Each agent owns a bounded urban domain and a defined set of tools. The orchestrator interprets a simulation request, decides which agent should act, and routes handoffs. The backend records the run; the dashboard presents the simulation state; Langfuse captures traces.',
      'The design separates the agent layer from the simulation API and the presentation layer. That keeps the orchestration logic testable and lets the frontend evolve without redefining agent behaviour.',
    ],
    diagram: {
      title: 'Agent orchestration topology',
      code: 'FIG. 02 / SWARMCITY',
      columns: [
        {
          label: 'Interface',
          caption: 'React + Vite',
          nodes: [
            { title: 'Simulation dashboard', detail: 'Scenario controls', meta: 'React' },
            { title: 'Agent activity view', detail: 'Handoffs & outcomes', meta: 'TypeScript' },
          ],
        },
        {
          label: 'Orchestration',
          caption: 'Python backend',
          nodes: [
            { title: 'FastAPI', detail: 'Simulation endpoints', meta: 'API', accent: true },
            { title: 'Orchestrator', detail: 'Routing & coordination', meta: 'ADK' },
            { title: 'Run lifecycle', detail: 'State transitions', meta: 'Python' },
          ],
        },
        {
          label: 'Specialised agents',
          caption: 'Google ADK + Gemini',
          nodes: [
            { title: 'Mobility agent', detail: 'Transit & routing', meta: 'agent' },
            { title: 'Energy agent', detail: 'Demand & grid', meta: 'agent' },
            { title: 'Safety agent', detail: 'Incident context', meta: 'agent' },
            { title: 'Environment agent', detail: 'Air & noise', meta: 'agent' },
          ],
        },
        {
          label: 'State & tools',
          caption: 'Simulation substrate',
          nodes: [
            { title: 'SQLite', detail: 'Persistent records', meta: 'storage' },
            { title: 'Domain tools', detail: 'External service calls', meta: 'tools' },
          ],
        },
        {
          label: 'Observability',
          caption: 'Trace layer',
          nodes: [
            { title: 'Langfuse', detail: 'Agent runs & handoffs', meta: 'traces', accent: true },
          ],
        },
      ],
      footer:
        'Advanced simulation behaviour is still under development. The case study separates the implemented system layers from the parts that remain in progress.',
    },
    features: [
      { title: 'Specialised agents', detail: 'Bounded urban domains with explicit responsibilities.' },
      { title: 'Agent coordination', detail: 'Orchestration and handoffs between agents.' },
      { title: 'Simulation APIs', detail: 'FastAPI endpoints for running and inspecting scenarios.' },
      { title: 'Persistent records', detail: 'SQLite-backed simulation state and history.' },
      { title: 'Interactive dashboard', detail: 'React and TypeScript interface for simulation control.' },
      { title: 'Observability', detail: 'Langfuse traces for agent activity and workflow inspection.' },
    ],
    decisions: [
      {
        title: 'Specialisation over one general agent',
        detail:
          'Bounded agent responsibilities make behaviour easier to reason about, evaluate, and extend without one prompt becoming an unmaintainable policy document.',
      },
      {
        title: 'Google ADK as the agent substrate',
        detail:
          'ADK provides a structured way to define agents and tools while keeping the orchestration layer explicit rather than hiding it in prompt chains.',
      },
      {
        title: 'Observability from the start',
        detail:
          'Langfuse traces make multi-agent behaviour inspectable. Without them, debugging a handoff is guesswork.',
      },
      {
        title: 'API-first simulation boundary',
        detail:
          'The dashboard talks to FastAPI rather than embedding orchestration in the client, keeping the system headless and testable.',
      },
    ],
    challenges: [
      {
        title: 'Coordination without runaway loops',
        detail:
          'Multi-agent systems can recurse or duplicate work. Bounded responsibilities and explicit routing reduce the surface for runaway handoffs.',
      },
      {
        title: 'Simulation state vs. agent memory',
        detail:
          'The simulation has durable state; an agent has working context. Keeping those concepts separate prevents the model from becoming the database.',
      },
      {
        title: 'Scope discipline',
        detail:
          'Advanced simulation features remain unfinished. The project is presented as an in-development system, not a completed city-scale product.',
      },
    ],
    contribution: [
      'Defined specialised agent responsibilities and the orchestration model for the simulation.',
      'Built the FastAPI backend surface and persistent simulation records.',
      'Developed the React and TypeScript dashboard for simulation interaction.',
      'Integrated Langfuse for observability across agent runs and handoffs.',
    ],
    verification: {
      title: 'Source availability',
      body:
        'SwarmCity is not present in the public GitHub repositories inspected for this portfolio. The architecture and feature descriptions reflect the project context supplied for this site; the advanced simulation layer is explicitly in progress.',
      items: [
        'Public repository: not available',
        'Implemented layers: agents, orchestration, API, persistence, dashboard, tracing',
        'In progress: advanced simulation functionality',
      ],
    },
  },
  {
    slug: 'finvault',
    name: 'FinVault',
    kicker: 'Financial management platform',
    category: 'Distributed backend system',
    year: '2026',
    status: 'Source-verified build',
    statusTone: 'verified',
    tagline: 'A financial platform built around service boundaries, not a single monolith.',
    summary:
      'A .NET microservices-style financial application with five domain services, an Ocelot gateway, an Angular client, RabbitMQ events, per-service SQL Server databases, and a constrained AI support assistant.',
    description:
      'Identity, cards, billing, payments, and notifications as separate .NET services with CQRS, validation, JWT auth, asynchronous messaging, Docker Compose, and an Angular SPA.',
    role: 'Backend architecture · distributed services · full-stack integration',
    focus: ['Microservices', 'CQRS', 'Messaging', 'AI support'],
    stack: ['.NET 9', 'C#', 'Angular', 'SQL Server', 'RabbitMQ', 'Docker', 'FastAPI', 'Groq'],
    links: {
      github: 'https://github.com/deepakgitproject/Finvalut_all_code',
      note: 'The repository README describes a broader system than the source implements; this case study is aligned to the inspected code.',
    },
    visual: 'finvault',
    featured: true,
    overview: [
      'FinVault is a full-stack financial management application organised around bounded services: Identity, Cards, Billing, Payments, and Notifications. Each service has its own API, application layer, domain layer, infrastructure layer, and SQL Server database. An Ocelot gateway fronts the services; an Angular single-page application provides the customer interface.',
      'The repository includes real implementation, not just scaffolding: JWT authentication with BCrypt password and OTP hashing, EF Core migrations, MediatR command/query handlers, FluentValidation pipeline behaviour, MassTransit RabbitMQ consumers, Docker Compose orchestration, and a separate FastAPI service that powers an AI support assistant.',
    ],
    problem: [
      'A financial product concentrates risk in its boundaries. Account identity, card state, billing schedules, payments, and notifications all change for different reasons and at different rates. A single application layer makes every change a shared change.',
      'The engineering problem is therefore not just "build a finance app". It is to define ownership, keep consistency across asynchronous workflows, and make the system observable enough to operate.',
    ],
    approach: [
      'The backend is split into five domain services, each with Clean Architecture-style layering and its own database. MediatR provides a CQRS-shaped application layer; FluentValidation runs as a pipeline behaviour; EF Core owns persistence.',
      'Synchronous HTTP calls pass through an Ocelot gateway. Asynchronous events pass through RabbitMQ using MassTransit. The Notification service consumes nine event endpoints, including user registration, password reset, payment completion, fraud detection, bill reminders, and external bill payment. The Angular client uses route guards, an HTTP interceptor, and a signal-based auth service.',
    ],
    diagram: {
      title: 'Service and event topology',
      code: 'FIG. 03 / FINVAULT',
      columns: [
        {
          label: 'Client',
          caption: 'Angular 21 SPA',
          nodes: [
            { title: 'Angular workspace', detail: 'Auth · dashboard · cards', meta: 'SPA', accent: true },
            { title: 'Route guards', detail: 'JWT session', meta: 'client' },
            { title: 'AI support chat', detail: 'Guided navigation', meta: 'client' },
          ],
        },
        {
          label: 'Edge',
          caption: 'Single entry point',
          nodes: [
            { title: 'Ocelot gateway', detail: 'Route aggregation', meta: 'gateway', accent: true },
            { title: 'JWT validation', detail: 'HS256 · shared key', meta: 'auth' },
          ],
        },
        {
          label: 'Domain services',
          caption: 'Five bounded contexts',
          nodes: [
            { title: 'Identity', detail: 'Auth · users · KYC flags', meta: 'API' },
            { title: 'Cards', detail: 'Limits · verification', meta: 'API' },
            { title: 'Billing', detail: 'Bills · schedules', meta: 'API' },
            { title: 'Payments', detail: 'Payment lifecycle', meta: 'API' },
            { title: 'Notifications', detail: 'Event-driven inbox', meta: 'API' },
          ],
        },
        {
          label: 'Async',
          caption: 'MassTransit',
          nodes: [
            { title: 'RabbitMQ', detail: 'Domain events', meta: 'broker', accent: true },
            { title: 'Consumers', detail: 'Billing · cards · notifications', meta: 'workers' },
          ],
        },
        {
          label: 'Data & AI',
          caption: 'Per-service stores',
          nodes: [
            { title: 'SQL Server × 5', detail: 'Database per service', meta: 'EF Core' },
            { title: 'FastAPI assistant', detail: 'Groq · prompt guardrails', meta: 'AI', accent: true },
          ],
        },
      ],
      footer:
        'Verified from source: five domain services, Ocelot gateway, MassTransit/RabbitMQ, EF Core SQL Server, Angular 21, and a prompt-based FastAPI/Groq assistant. The assistant is not retrieval-augmented in the inspected code.',
    },
    features: [
      { title: 'Identity & auth', detail: 'Register, login, email verification, refresh, forgot and reset password.' },
      { title: 'Cards', detail: 'Create, delete, set default, verify, adjust limits, view utilization, reveal details.' },
      { title: 'Billing', detail: 'Bills, status updates, upcoming bills, summaries, and schedules.' },
      { title: 'Payments', detail: 'Create, complete, reverse, list, and inspect payments.' },
      { title: 'Transactions', detail: 'List, sync, and risk lookup for a payment.' },
      { title: 'External bills', detail: 'Pay and verify external bills.' },
      { title: 'Notifications', detail: 'Per-user inbox, unread count, single and bulk read state.' },
      { title: 'AI support', detail: 'Guided chat that returns a message and a validated navigation target.' },
    ],
    decisions: [
      {
        title: 'Database per service',
        detail:
          'Identity, cards, billing, payments, and notifications each own a SQL Server database. This preserves service autonomy and makes cross-service coupling visible.',
      },
      {
        title: 'Events for side effects',
        detail:
          'Notifications are driven by RabbitMQ events rather than synchronous calls from every service. Adding a notification consumer does not require the producer to know about it.',
      },
      {
        title: 'Validation as a pipeline behaviour',
        detail:
          'FluentValidation runs inside the MediatR pipeline, so command handlers receive validated input without repeating guard logic.',
      },
      {
        title: 'A constrained AI assistant',
        detail:
          'The FastAPI service asks Groq for strict JSON containing a message and a permitted navigation target. It is intentionally a scoped support assistant, not an open-ended financial advisor.',
      },
    ],
    challenges: [
      {
        title: 'Distributed consistency',
        detail:
          'Payment, billing, and card state cross service boundaries. A payment saga entity exists, but the inspected code does not register a MassTransit state machine; the case study does not claim one.',
      },
      {
        title: 'README drift',
        detail:
          'The repository README describes more services, .NET 10, Angular Material, RS256, and a RAG chatbot than the source contains. I treated the source as the authority and documented the gap rather than repeating the claims.',
      },
      {
        title: 'Auth consistency',
        detail:
          'The gateway and services share a symmetric HS256 signing key. That works in a local topology, but a production deployment would need key rotation and stronger secret management.',
      },
      {
        title: 'Runtime verification',
        detail:
          'Docker Compose defines SQL Server, RabbitMQ, Redis, five APIs, the gateway, and the AI service. The case study reflects static source inspection; a full end-to-end build was not executed as part of this portfolio.',
      },
    ],
    contribution: [
      'Designed and implemented the .NET services with layered API, application, domain, and infrastructure projects.',
      'Implemented CQRS handlers with MediatR, FluentValidation pipeline behaviour, EF Core persistence, and SQL Server migrations.',
      'Wired MassTransit RabbitMQ publishers and consumers for cross-service domain events.',
      'Built the Angular client with guarded routes, an HTTP interceptor, and a signal-based auth service.',
      'Added a FastAPI/Groq support assistant with strict JSON navigation targets and guardrails.',
      'Packaged the local topology with Docker Compose and documented the architecture, API surface, and case study.',
    ],
    verification: {
      title: 'What the source actually contains',
      body:
        'This case study was written after inspecting the repository at commit f3917cd. The README overstates several areas; the distinction between implemented and described is deliberate.',
      items: [
        'Verified: 5 domain services + Ocelot gateway + Angular 21 + FastAPI assistant',
        'Verified: EF Core SQL Server, MediatR/CQRS, FluentValidation, MassTransit/RabbitMQ',
        'Verified: JWT HS256, BCrypt, refresh tokens, route guards, Docker Compose',
        'Not implemented: MassTransit saga state machine, vector retrieval/RAG, Redis usage',
      ],
    },
  },
  {
    slug: 'mediassist-ai',
    name: 'MediAssist AI',
    kicker: 'Healthcare information assistant',
    category: 'Generative AI',
    year: '2026',
    status: 'Project build',
    statusTone: 'limited',
    tagline: 'A supervised assistant for healthcare information — with clear boundaries.',
    summary:
      'A healthcare-focused conversational assistant with specialised tools, document processing, conversational memory, and supervisor-based orchestration.',
    description:
      'Python and Streamlit application built with LangChain and LangGraph, using PyPDF for reports and local or hosted models through Ollama and Groq.',
    role: 'Agent design · tool orchestration · document processing',
    focus: ['LangGraph', 'Tool use', 'Document processing', 'Safety boundaries'],
    stack: ['Python', 'Streamlit', 'LangChain', 'LangGraph', 'PyPDF', 'Ollama', 'Groq'],
    links: {
      note: 'No public repository was found for this project in the inspected GitHub profile.',
    },
    visual: 'mediassist',
    featured: false,
    overview: [
      'MediAssist AI is a conversational information assistant for healthcare-adjacent tasks. It combines a Streamlit interface with a LangGraph workflow: a supervisor routes requests to specialised capabilities for doctors, appointments, symptoms, medicines, and PDF reports.',
      'The project explores a useful pattern for applied AI: keep the model inside a governed workflow. The supervisor decides which tool is appropriate, the tools handle bounded tasks, and conversational memory maintains context across turns.',
    ],
    problem: [
      'General-purpose chat interfaces are poor at bounded tasks. They mix retrieval with invention, lose track of tool state, and rarely expose which capability produced an answer.',
      'Healthcare information raises the bar further. The system must be clear about what it is: an information assistant, not a diagnostic product. That constraint has to be designed into the routing and the interface, not added as a disclaimer at the end.',
    ],
    approach: [
      'LangGraph models the workflow as a supervisor with specialised tool branches. PyPDF extracts text from uploaded reports; healthcare tools provide structured information; memory carries context between turns; Ollama and Groq provide local and hosted model options.',
      'The interface labels the assistant as informational and routes symptom-related questions toward general guidance rather than diagnosis.',
    ],
    diagram: {
      title: 'Supervised tool workflow',
      code: 'FIG. 04 / MEDIASSIST',
      columns: [
        {
          label: 'Interface',
          caption: 'Streamlit',
          nodes: [
            { title: 'Chat surface', detail: 'Conversational input', meta: 'UI' },
            { title: 'Report upload', detail: 'PDF documents', meta: 'PyPDF' },
          ],
        },
        {
          label: 'Orchestration',
          caption: 'LangGraph',
          nodes: [
            { title: 'Supervisor', detail: 'Intent routing', meta: 'graph', accent: true },
            { title: 'Memory', detail: 'Conversation context', meta: 'state' },
          ],
        },
        {
          label: 'Tools',
          caption: 'Bounded capabilities',
          nodes: [
            { title: 'Doctor assistance', detail: 'Information lookup', meta: 'tool' },
            { title: 'Appointments', detail: 'Workflow support', meta: 'tool' },
            { title: 'Symptom info', detail: 'Non-diagnostic guidance', meta: 'tool' },
            { title: 'Medicine info', detail: 'Reference information', meta: 'tool' },
            { title: 'Report summaries', detail: 'Document extraction', meta: 'tool' },
          ],
        },
        {
          label: 'Models',
          caption: 'Local + hosted',
          nodes: [
            { title: 'Ollama', detail: 'Local inference', meta: 'runtime' },
            { title: 'Groq', detail: 'Hosted inference', meta: 'API', accent: true },
          ],
        },
      ],
      footer:
        'Information assistant, not a clinically validated diagnostic product. No clinical outcome claims are made.',
    },
    features: [
      { title: 'Specialised tools', detail: 'Doctor, appointment, symptom, medicine, and report capabilities.' },
      { title: 'Supervisor orchestration', detail: 'LangGraph routes each request to the appropriate branch.' },
      { title: 'PDF processing', detail: 'Medical report extraction with PyPDF.' },
      { title: 'Conversational memory', detail: 'Context preserved across turns.' },
      { title: 'Flexible inference', detail: 'Local Ollama models or hosted Groq models.' },
    ],
    decisions: [
      {
        title: 'Supervisor pattern',
        detail: 'A dedicated routing node keeps tool selection explicit and makes the workflow easier to reason about than a single large prompt.',
      },
      {
        title: 'Local-first model option',
        detail: 'Ollama allows sensitive document experimentation without sending data to a hosted provider; Groq provides a faster hosted option.',
      },
      {
        title: 'Explicit non-diagnostic boundary',
        detail: 'The assistant is presented as an information tool. That framing shapes both the prompts and the user interface.',
      },
    ],
    challenges: [
      {
        title: 'Grounded document answers',
        detail: 'PDF extraction introduces noise. The workflow has to keep the model close to the extracted content instead of letting it fill gaps.',
      },
      {
        title: 'Tool routing ambiguity',
        detail: 'A symptom question can overlap with a medicine or appointment request. The supervisor needs clear intent boundaries.',
      },
      {
        title: 'Safety language',
        detail: 'The product must avoid implying clinical validation while still being useful for information retrieval.',
      },
    ],
    contribution: [
      'Designed the LangGraph supervisor and specialised tool workflow.',
      'Built the Streamlit interface, report upload flow, and conversational memory.',
      'Integrated PyPDF extraction and local/hosted model runtimes.',
      'Defined the information-assistant boundary and non-diagnostic language.',
    ],
    verification: {
      title: 'Source availability',
      body:
        'No public MediAssist repository was found in the inspected GitHub profile. The description reflects the project context supplied for this portfolio and is deliberately limited to capabilities that are clearly stated.',
      items: [
        'Public repository: not available in inspected profile',
        'Not presented as clinically validated',
        'Stack: Python, Streamlit, LangChain, LangGraph, PyPDF, Ollama, Groq',
      ],
    },
  },
  {
    slug: 'newsintel',
    name: 'NewsIntel',
    kicker: 'NLP news classification',
    category: 'Machine learning',
    year: '2025',
    status: 'Project build',
    statusTone: 'limited',
    tagline: 'A classical NLP pipeline that makes text classification inspectable.',
    summary:
      'A news article classifier using TF-IDF feature extraction and a support vector machine, exposed through a Streamlit interface.',
    description:
      'Python NLP pipeline over the BBC News dataset: preprocessing, vectorisation, supervised training, evaluation, and interactive inference.',
    role: 'NLP pipeline · model training · interface',
    focus: ['Text preprocessing', 'TF-IDF', 'SVM', 'Model inference'],
    stack: ['Python', 'TF-IDF', 'Support Vector Machine', 'BBC News dataset', 'Streamlit'],
    links: {
      note: 'No public repository was found for this project in the inspected GitHub profile.',
    },
    visual: 'newsintel',
    featured: false,
    overview: [
      'NewsIntel is a text classification project built on classical machine learning. News articles are cleaned, tokenised, and converted into TF-IDF features, then classified with a support vector machine.',
      'The project is intentionally classical. It demonstrates the fundamentals that still matter in the LLM era: preprocessing, feature engineering, train/test discipline, evaluation, and a simple inference surface.',
    ],
    problem: [
      'News arrives unstructured and at volume. Before any generative layer is useful, there is a simpler question: can the text be classified reliably into a known category?',
      'The project uses a supervised approach with an interpretable feature space, making it a useful counterpoint to black-box classification.',
    ],
    approach: [
      'The pipeline preprocesses article text, builds a TF-IDF matrix, trains a linear support vector machine, and exposes prediction through Streamlit. The BBC News dataset provides labelled articles across business, entertainment, politics, sport, and technology.',
    ],
    diagram: {
      title: 'Classification pipeline',
      code: 'FIG. 05 / NEWSINTEL',
      columns: [
        {
          label: 'Input',
          caption: 'Text corpus',
          nodes: [{ title: 'BBC News articles', detail: 'Labelled categories', meta: 'dataset' }],
        },
        {
          label: 'Preprocess',
          caption: 'Cleaning',
          nodes: [
            { title: 'Tokenise', detail: 'Lowercase · split', meta: 'NLP' },
            { title: 'Normalise', detail: 'Stopwords · stemming', meta: 'NLP' },
          ],
        },
        {
          label: 'Features',
          caption: 'Vectorisation',
          nodes: [{ title: 'TF-IDF matrix', detail: 'Weighted term features', meta: 'features', accent: true }],
        },
        {
          label: 'Model',
          caption: 'Supervised learning',
          nodes: [
            { title: 'Linear SVM', detail: 'Category boundary', meta: 'classifier', accent: true },
            { title: 'Evaluation', detail: 'Train / test split', meta: 'metrics' },
          ],
        },
        {
          label: 'Surface',
          caption: 'Inference',
          nodes: [{ title: 'Streamlit', detail: 'Paste text · predict', meta: 'UI' }],
        },
      ],
    },
    features: [
      { title: 'Text preprocessing', detail: 'Cleaning, tokenisation, and normalisation of article text.' },
      { title: 'TF-IDF features', detail: 'Weighted term representation for classification.' },
      { title: 'SVM classifier', detail: 'Supervised category prediction.' },
      { title: 'Streamlit interface', detail: 'Interactive inference surface for new text.' },
        ],
    decisions: [
      {
        title: 'TF-IDF over embeddings',
        detail: 'For a small labelled corpus, TF-IDF plus a linear model is fast, inspectable, and strong enough to demonstrate the workflow.',
      },
      {
        title: 'Linear SVM',
        detail: 'The model handles high-dimensional sparse features well and provides a clear baseline for text classification.',
      },
      {
        title: 'Separate training and inference',
        detail: 'Keeping the pipeline reproducible makes the interface a thin layer over a trained artifact rather than a notebook cell.',
      },
    ],
    challenges: [
      {
        title: 'Vocabulary drift',
        detail: 'News language changes. A TF-IDF vocabulary fitted on historical articles will miss new terms without retraining.',
      },
      {
        title: 'Class imbalance',
        detail: 'Category distribution affects evaluation. Accuracy alone can hide weak performance on smaller classes.',
      },
      {
        title: 'Preprocessing choices',
        detail: 'Stemming and stopword removal help some categories and hurt others; the pipeline needs deliberate choices rather than defaults.',
      },
    ],
    contribution: [
      'Built the text preprocessing and TF-IDF feature pipeline.',
      'Trained and evaluated a support vector machine classifier on the BBC News dataset.',
      'Developed the Streamlit inference interface.',
    ],
    verification: {
      title: 'Source availability',
      body:
        'No public NewsIntel repository was found in the inspected GitHub profile. The description reflects the project context supplied for this portfolio.',
      items: ['Public repository: not available in inspected profile', 'Stack: Python, TF-IDF, SVM, BBC News dataset, Streamlit'],
    },
  },
  {
    slug: 'tripmate',
    name: 'TripMate',
    kicker: 'Collaborative travel planning',
    category: 'AI-assisted application',
    year: '2025',
    status: 'Team project',
    statusTone: 'limited',
    tagline: 'A shared itinerary that can reason about constraints.',
    summary:
      'An AI-assisted collaborative travel planning application with a PostgreSQL-backed itinerary and local or hosted model integration.',
    description:
      'A team-built product spanning backend development, database design, and AI-assisted itinerary planning.',
    role: 'Backend & database · AI integration · team delivery',
    focus: ['Database design', 'AI integration', 'Collaboration', 'Product flow'],
    stack: ['Python', 'PostgreSQL', 'Groq API', 'Ollama'],
    links: {
      note: 'No public repository was found for this project in the inspected GitHub profile.',
    },
    visual: 'tripmate',
    featured: false,
    overview: [
      'TripMate is an AI-assisted travel planning application built collaboratively. It combines a shared itinerary model with model-generated suggestions, allowing a group to plan around time, budget, and preferences.',
      'The project covers backend development, relational data modelling, and AI integration. It is included here as an example of team delivery rather than a solo product claim.',
    ],
    problem: [
      'Travel planning is collaborative and iterative. Suggestions are easy; maintaining a coherent shared plan across multiple people and constraints is harder.',
      'The application needs durable itinerary state, a usable planning surface, and model assistance that responds to the current plan rather than generating a disconnected list.',
    ],
    approach: [
      'The backend stores itinerary data in PostgreSQL and exposes the planning flow to the client. Groq provides hosted inference and Ollama provides a local option, allowing the team to experiment with different runtime trade-offs.',
    ],
    diagram: {
      title: 'Planning data flow',
      code: 'FIG. 06 / TRIPMATE',
      columns: [
        {
          label: 'Client',
          caption: 'Planning surface',
          nodes: [{ title: 'Shared itinerary', detail: 'Days · activities · notes', meta: 'UI' }],
        },
        {
          label: 'Backend',
          caption: 'Application layer',
          nodes: [
            { title: 'Planning API', detail: 'Itinerary operations', meta: 'Python' },
            { title: 'PostgreSQL', detail: 'Relational plan state', meta: 'database', accent: true },
          ],
        },
        {
          label: 'Intelligence',
          caption: 'Model runtime',
          nodes: [
            { title: 'Groq API', detail: 'Hosted inference', meta: 'API' },
            { title: 'Ollama', detail: 'Local inference', meta: 'runtime' },
          ],
        },
      ],
      footer: 'Team project. Individual contribution boundaries should be confirmed before a public claim is made.',
    },
    features: [
      { title: 'Shared itinerary', detail: 'A structured plan with days, activities, and notes.' },
      { title: 'AI suggestions', detail: 'Model-assisted planning against the current itinerary.' },
      { title: 'Relational persistence', detail: 'PostgreSQL-backed plan state.' },
      { title: 'Runtime flexibility', detail: 'Local Ollama or hosted Groq inference.' },
    ],
    decisions: [
      {
        title: 'PostgreSQL for plan state',
        detail: 'A relational model fits days, activities, and participants better than an opaque document.',
      },
      {
        title: 'Dual inference paths',
        detail: 'Ollama supports local experimentation; Groq provides a faster hosted path for demos.',
      },
    ],
    challenges: [
      {
        title: 'Collaborative state',
        detail: 'Multiple planners can create conflicting edits; the data model needs a clear source of truth.',
      },
      {
        title: 'Grounded suggestions',
        detail: 'Model output has to respect the existing itinerary and stated constraints rather than restarting the plan.',
      },
    ],
    contribution: [
      'Contributed to backend development and relational database design.',
      'Integrated model-assisted planning through Groq and Ollama.',
      'Worked within a team delivery process on a shared product surface.',
    ],
    verification: {
      title: 'Team attribution',
      body:
        'TripMate was a team project. This portfolio describes the shared system and the areas of contribution, not sole ownership of every component. A detailed individual contribution breakdown can be supplied on request.',
      items: ['Public repository: not available in inspected profile', 'Team project: individual scope stated conservatively'],
    },
  },
  {
    slug: 'training-pulse',
    name: 'Training Pulse',
    kicker: 'Learning analytics, enterprise context',
    category: 'Enterprise AI workflow',
    year: '2026',
    status: 'Confidential engagement',
    statusTone: 'limited',
    tagline: 'Turning training operations into a connected reporting workflow.',
    summary:
      'An enterprise AI-assisted learning and development analytics concept spanning Gemini Enterprise, Google Cloud Storage, Drive, Gmail, Google Chat, and a GitHub connector.',
    description:
      'A workflow for training report aggregation, batch progress, and future batch design. Public detail is intentionally limited.',
    role: 'Workflow design · enterprise integrations',
    focus: ['Enterprise AI', 'Workflow design', 'Integrations', 'Analytics'],
    stack: ['Gemini Enterprise', 'Google Cloud Storage', 'Google Drive', 'Gmail', 'Google Chat', 'GitHub connector'],
    links: {
      note: 'Enterprise engagement. No confidential client data, metrics, or internal screens are published.',
    },
    visual: 'trainingpulse',
    featured: false,
    overview: [
      'Training Pulse is an enterprise learning-and-development analytics solution. Its workflows connect training reports, batch progress, and future batch planning across the Google ecosystem and a GitHub connector.',
      'Because this work sits in an enterprise context, the public description is deliberately high-level. The value shown here is the workflow design: aggregating scattered reporting inputs, making batch progress visible, and feeding planning decisions.',
    ],
    problem: [
      'Training operations generate information across documents, mail, chat, storage, and code repositories. Reporting becomes manual because the sources do not share a workflow.',
      'The problem is integration and interpretation, not model capability alone: collect the right signals, normalise them, and present them in a form that supports a planning decision.',
    ],
    approach: [
      'The workflow uses Gemini Enterprise as the AI layer, Google Cloud Storage and Drive for documents, Gmail and Google Chat for communication signals, and a GitHub connector for repository activity. The output is an aggregated view of training reports and batch progress, with future batch design as a planning input.',
    ],
    diagram: {
      title: 'Enterprise workflow map',
      code: 'FIG. 07 / TRAINING PULSE',
      columns: [
        {
          label: 'Sources',
          caption: 'Enterprise surface',
          nodes: [
            { title: 'Google Drive', detail: 'Reports & documents', meta: 'source' },
            { title: 'Cloud Storage', detail: 'Batch artifacts', meta: 'source' },
            { title: 'Gmail / Chat', detail: 'Communication signals', meta: 'source' },
            { title: 'GitHub connector', detail: 'Repository activity', meta: 'source' },
          ],
        },
        {
          label: 'Processing',
          caption: 'AI-assisted layer',
          nodes: [
            { title: 'Gemini Enterprise', detail: 'Summarise & interpret', meta: 'AI', accent: true },
            { title: 'Aggregation', detail: 'Training reports', meta: 'workflow' },
          ],
        },
        {
          label: 'Outputs',
          caption: 'Planning surface',
          nodes: [
            { title: 'Batch progress', detail: 'Completion signals', meta: 'view' },
            { title: 'Future batch design', detail: 'Planning inputs', meta: 'view', accent: true },
          ],
        },
      ],
      footer:
        'Approved, non-confidential information only. No client names, internal metrics, or proprietary data are represented.',
    },
    features: [
      { title: 'Report aggregation', detail: 'Training reports collected across connected sources.' },
      { title: 'Batch progress', detail: 'A consolidated view of batch-level signals.' },
      { title: 'Future batch design', detail: 'Planning inputs derived from prior training cycles.' },
      { title: 'Enterprise integrations', detail: 'Google Workspace, Cloud Storage, and GitHub connector context.' },
    ],
    decisions: [
      {
        title: 'Use the enterprise surface',
        detail: 'The workflow meets information where it already lives rather than asking teams to adopt another reporting tool.',
      },
      {
        title: 'Keep AI in the interpretation layer',
        detail: 'Gemini Enterprise summarises and structures; the source systems remain the authority.',
      },
      {
        title: 'Publish the pattern, not the data',
        detail: 'The public case study describes the workflow shape while withholding confidential operational detail.',
      },
    ],
    challenges: [
      {
        title: 'Source fragmentation',
        detail: 'Reports, messages, and repository activity have different schemas and access models.',
      },
      {
        title: 'Confidentiality',
        detail: 'A public portfolio cannot show internal dashboards or client data; the write-up has to be useful without them.',
      },
    ],
    contribution: [
      'Contributed to the workflow design across enterprise data sources and AI-assisted interpretation.',
      'Worked with Gemini Enterprise and Google ecosystem integrations in a training-operations context.',
      'Kept the public description within approved, non-confidential boundaries.',
    ],
    verification: {
      title: 'Confidentiality boundary',
      body:
        'This is an enterprise engagement. The portfolio intentionally omits client identity, internal metrics, proprietary workflows, and screens. Only approved, non-confidential information should be added here.',
      items: ['Client details: withheld', 'Internal metrics: withheld', 'Public screenshots: none'],
    },
  },
  {
    slug: 'secureops',
    name: 'SecureOps',
    kicker: 'AI security assistant',
    category: 'Capstone project',
    year: '2026',
    status: 'Implementation review',
    statusTone: 'limited',
    tagline: 'A security assistant concept that keeps the analyst in the loop.',
    summary:
      'An AI-powered security assistant developed as a capstone project, focused on making security signals easier to triage and explain.',
    description:
      'The public write-up is intentionally limited until the implementation, frameworks, and functionality are verified from the repository.',
    role: 'Capstone · AI assistant design',
    focus: ['Security workflows', 'AI assistance', 'Triage support'],
    stack: ['Python', 'AI assistant', 'Security workflows'],
    links: {
      note: 'Detailed implementation is pending repository verification. No unverified frameworks or functionality are claimed.',
    },
    visual: 'secureops',
    featured: false,
    overview: [
      'SecureOps is an AI-powered security assistant developed as a capstone project. The concept is to support security triage: collect signals, explain context, and help an analyst decide what to do next.',
      'The implementation details are not yet verified for public description. This entry is therefore a scoped project note rather than a full technical case study.',
    ],
    problem: [
      'Security analysts face noisy signals, incomplete context, and repetitive triage work. An assistant can help summarise and prioritise, but it must not pretend to replace analyst judgement.',
    ],
    approach: [
      'The project explores an assistant that supports security workflows with context and explanations. Frameworks, models, and exact functionality will be documented after a source-level review.',
    ],
    diagram: {
      title: 'Assistant concept',
      code: 'FIG. 08 / SECUREOPS',
      columns: [
        {
          label: 'Signals',
          caption: 'Security inputs',
          nodes: [{ title: 'Alerts & context', detail: 'Triage inputs', meta: 'source' }],
        },
        {
          label: 'Assistant',
          caption: 'AI layer',
          nodes: [
            { title: 'Summarise', detail: 'Plain-language context', meta: 'AI' },
            { title: 'Explain', detail: 'Supporting detail', meta: 'AI' },
          ],
        },
        {
          label: 'Analyst',
          caption: 'Human decision',
          nodes: [{ title: 'Review & action', detail: 'Human in the loop', meta: 'decision', accent: true }],
        },
      ],
      footer: 'Detailed implementation pending source verification. No security outcome claims are made.',
    },
    features: [
      { title: 'Signal summarisation', detail: 'Condense security context into a reviewable summary.' },
      { title: 'Explanation support', detail: 'Provide context around a finding.' },
      { title: 'Human decision boundary', detail: 'Keep the analyst responsible for action.' },
    ],
    decisions: [
      {
        title: 'Assist, do not automate judgement',
        detail: 'Security decisions carry consequences; the assistant is framed as triage support.',
      },
      {
        title: 'Verify before publishing',
        detail: 'The portfolio does not claim frameworks or capabilities that are not confirmed in the capstone source.',
      },
    ],
    challenges: [
      {
        title: 'Sensitive context',
        detail: 'Security data is sensitive; a demo needs sanitised inputs and a clear data boundary.',
      },
      {
        title: 'Evaluation',
        detail: 'Security assistance requires more than plausible text; it needs measurable triage quality.',
      },
    ],
    contribution: [
      'Developed the capstone concept around AI-assisted security triage.',
      'Defined the human-in-the-loop boundary for assistant recommendations.',
    ],
    verification: {
      title: 'Verification pending',
      body:
        'The exact implementation, frameworks, tools, and functionality must be verified from the capstone repository before a detailed public case study is published.',
      items: ['Frameworks: to verify', 'Functionality: to verify', 'Outcome claims: none'],
    },
  },
  {
    slug: 'qr-menu',
    name: 'QR Digital Menu',
    kicker: 'Restaurant menu prototype',
    category: 'Frontend prototype',
    year: '2026',
    status: 'Static prototype',
    statusTone: 'limited',
    tagline: 'A fast, backend-free menu surface for a restaurant with a large catalogue.',
    summary:
      'A single-page restaurant menu built with React, Vite, and Tailwind — 114 dishes across 11 categories, with search, filters, and interactive menu sections.',
    description:
      'A static frontend prototype that keeps the menu in editable JavaScript data and renders a mobile-first catalogue with Cloudinary-hosted food imagery.',
    role: 'Frontend engineering · data structure · product scope',
    focus: ['Frontend engineering', 'Search & filtering', 'Mobile UX', 'Static data'],
    stack: ['React 19', 'Vite', 'Tailwind CSS', 'JavaScript', 'Cloudinary'],
    links: {
      github: 'https://github.com/deepakgitproject/MENU_OM_restaurant',
      note: 'The inspected repository is a static menu prototype. WhatsApp ordering, pincode coverage, and a Vercel deployment config are not present in the source.',
    },
    visual: 'qrmenu',
    featured: false,
    overview: [
      'The QR Digital Menu is a restaurant menu frontend built around a practical constraint: a venue needs a useful digital menu without standing up a backend or maintaining a native app.',
      'The inspected repository is a React 19 + Vite 8 + Tailwind 4 single-page application. It holds 114 dish entries across 11 categories in editable JavaScript data, with 54 items flagged as popular. Search and category filtering drive the menu view; images are hosted on Cloudinary; contact is a telephone link.',
      'The broader concept also mentioned WhatsApp ordering, Google Maps, pincode coverage, and a Vercel deployment. None of those are implemented in the inspected source, so they are not presented here as shipped features.',
    ],
    problem: [
      'Paper menus are hard to update and poor to browse on a phone. A custom app is too expensive for a small venue; a PDF loses search, filtering, and structure.',
      'The useful slice is a fast, mobile-first menu with a catalogue that is simple to edit and cheap to host.',
    ],
    approach: [
      'Menu content lives in a single JavaScript data module, so the interface is a rendering layer over editable content. The page exposes search, category filters, and sectioned menu groups. The build is static, with no backend or order state.',
    ],
    diagram: {
      title: 'Static menu architecture',
      code: 'FIG. 09 / QR MENU',
      columns: [
        {
          label: 'Access',
          caption: 'Menu entry',
          nodes: [{ title: 'Shared menu link', detail: 'QR code can point here', meta: 'entry' }],
        },
        {
          label: 'Frontend',
          caption: 'React + Vite',
          nodes: [
            { title: 'React 19', detail: 'Menu rendering', meta: 'client', accent: true },
            { title: 'Search + filters', detail: 'Category state', meta: 'interaction' },
            { title: 'Tailwind 4', detail: 'Mobile-first layout', meta: 'styling' },
          ],
        },
        {
          label: 'Content',
          caption: 'Editable data',
          nodes: [
            { title: 'menuData.js', detail: '114 dishes · 11 categories', meta: 'data', accent: true },
            { title: 'Cloudinary', detail: 'Food imagery', meta: 'media' },
          ],
        },
        {
          label: 'Actions',
          caption: 'Current scope',
          nodes: [
            { title: 'Telephone link', detail: 'Venue contact', meta: 'tel:' },
            { title: 'Static build', detail: 'No backend', meta: 'deploy' },
          ],
        },
      ],
      footer:
        'Inspected source: static React menu with search and categories. No WhatsApp integration, pincode logic, venue-specific Maps link, or Vercel config was found.',
    },
    features: [
      { title: 'Large catalogue', detail: '114 dish entries across 11 categories in editable data.' },
      { title: 'Search', detail: 'Text search across the menu catalogue.' },
      { title: 'Category filters', detail: 'Filtered browsing by menu section.' },
      { title: 'Popular items', detail: '54 dishes flagged as popular in the data model.' },
      { title: 'Food imagery', detail: 'Cloudinary-hosted menu images.' },
      { title: 'Phone contact', detail: 'Direct tel: link for the venue.' },
      { title: 'Static delivery', detail: 'Vite build with no backend dependency.' },
    ],
    decisions: [
      {
        title: 'No backend',
        detail: 'A static site removes hosting cost and operational burden. The menu is a content file, not a database-backed admin product.',
      },
      {
        title: 'Search and filters over a flat list',
        detail: 'A large menu needs structure. Category filters and text search make the catalogue usable on a small screen.',
      },
      {
        title: 'Scope boundaries made explicit',
        detail: 'The repository does not implement ordering, coverage checks, or a deployment config. The portfolio states that instead of inheriting the concept brief as fact.',
      },
    ],
    challenges: [
      {
        title: 'Content maintenance without a CMS',
        detail: 'Editable JavaScript is simple for a developer but not ideal for a non-technical owner; a future version could add a lightweight admin surface.',
      },
      {
        title: 'Metadata drift',
        detail: 'The category counts and popular-item metadata do not consistently match the catalogue entries. A real menu product needs validation between content and presentation.',
      },
    ],
    contribution: [
      'Built the React and Vite menu frontend with search and category filtering.',
      'Structured the menu data model and connected Cloudinary-hosted imagery.',
      'Kept the implementation backend-free and documented the gap between the broader concept and the inspected source.',
    ],
    verification: {
      title: 'What is actually implemented',
      body:
        'This case study follows the repository, not the original concept notes. The app is a static menu prototype; ordering and deployment claims are excluded until they exist in source.',
      items: [
        'Verified: React 19, Vite 8, Tailwind 4, 114 dishes, 11 categories, search and filters',
        'Not present: WhatsApp ordering, pincode logic, venue-specific Maps URL, Vercel config',
        'Deployment: static build only; no live URL verified',
      ],
    },
  },
]

export const featuredProjects = projects.filter((project) => project.featured)
export const otherProjects = projects.filter((project) => !project.featured)

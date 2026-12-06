import type { Locale, ProjectItem, TimelineEntry } from "@/shared/types/portfolio";

export const EXPERIENCE_SLUGS = [
  "pinax-platform",
  "harrypotterhead-core",
  "instalaciones-garcias",
] as const;

export const EDUCATION_DATA: Record<Locale, TimelineEntry[]> = {
  es: [
    {
      id: "iujo",
      title: "Ingeniería en Informática",
      organization: "Instituto Universitario Jesús Obrero (IUJO)",
      period: "2026 – 2028 (En curso)",
      location: "Caracas, Venezuela",
      description:
        "Formación en arquitectura de software, estructuras de datos, algoritmos y sistemas de bases de datos relacionales.",
    },
    {
      id: "edtecnica-diploma",
      title: "Diploma Programador Full Stack (240h)",
      organization: "EDTecnica — La Neo Universidad de Venezuela",
      period: "Mar. 2026 · Calificación 19/20",
      location: "Caracas, Venezuela",
      description:
        "Título oficial de graduación tras completar el plan de estudios completo de desarrollo web Full Stack, APIs y arquitectura moderna.",
      credentialImageSrc: "/images/diploma-fullstack.jpg",
      credentialLabel: "Ver Diploma",
    },
    {
      id: "edtecnica-certificado",
      title: "Certificado Programación Full Stack (240h)",
      organization: "EDTecnica — Escuela de Tecnología",
      period: "Dic. 2025 · 240h académicas",
      location: "Caracas, Venezuela",
      description:
        "Constancia oficial de aprobación de la totalidad de horas académicas en Frontend, Backend con Node.js y bases de datos.",
      credentialImageSrc: "/images/certificado-fullstack.jpg",
      credentialLabel: "Ver Constancia",
    },
  ],
  en: [
    {
      id: "iujo",
      title: "B.S. in Computer Engineering",
      organization: "Instituto Universitario Jesús Obrero (IUJO)",
      period: "2026 – 2028 (In progress)",
      location: "Caracas, Venezuela",
      description:
        "Coursework in software architecture, data structures, algorithms, and relational database systems.",
    },
    {
      id: "edtecnica-diploma",
      title: "Full Stack Developer Diploma (240h)",
      organization: "EDTecnica — La Neo Universidad de Venezuela",
      period: "Mar 2026 · Grade 19/20",
      location: "Caracas, Venezuela",
      description:
        "Official graduation diploma upon completing the full-stack engineering curriculum covering Frontend, Backend APIs, and databases.",
      credentialImageSrc: "/images/diploma-fullstack.jpg",
      credentialLabel: "View Diploma",
    },
    {
      id: "edtecnica-certificado",
      title: "Full Stack Programming Certificate (240h)",
      organization: "EDTecnica — School of Technology",
      period: "Dec 2025 · 240 academic hrs",
      location: "Caracas, Venezuela",
      description:
        "Official academic certificate validating 240 hours of Frontend, Node.js Backend, and relational database engineering.",
      credentialImageSrc: "/images/certificado-fullstack.jpg",
      credentialLabel: "View Certificate",
    },
  ],
};

export const EXPERIENCE_PROJECTS: Record<Locale, ProjectItem[]> = {
  es: [
    {
      id: "pinax-platform",
      title: "PINAX Financial AI Platform",
      subtitle: "Equipo Obeltech C.A. · Empleo Actual",
      summary:
        "Plataforma financiera empresarial donde lidero la capa Frontend/BFF en Next.js dentro de un equipo de 4 capas, cerrando +45 incidencias críticas en seguridad Zero-Trust, Hasura-First (15/15 SPs) y streaming SSE resiliente.",
      imageSrc: "/images/project-pinax.jpg",
      imageAlt: "Diagrama de arquitectura financiera y pipeline de datos",
      tags: ["Next.js", "TypeScript", "Hasura", "SSE", "n8n"],
      badge: "Empleo actual · Privado",
      actionLabel: "Explorar +45 Issues & Logros",
      caseStudy: {
        challenge:
          "Coordinar en tiempo real flujos de análisis documental e IA sobre Next.js BFF, Hasura GraphQL, FastAPI y n8n sin race conditions, fugas de estado entre documentos ni exposición de consultas SQL/secretos en el navegador.",
        metrics: [
          { value: "+45", label: "Tickets Resueltos" },
          { value: "15 / 15", label: "Hasura SPs" },
          { value: "0 F5", label: "SSE HTTP/3" },
          { value: "1,784 → 692", label: "Refactor SRP" },
        ],
        resolutions: [
          {
            id: "pinax-sse",
            title: "Streaming SSE Resiliente a Cloudflare HTTP/3 (0 F5)",
            tag: "Real-Time · SSE",
            symptom:
              "Cortes de conexión por inactividad (error 524/QUIC), eventos mezclados entre pestañas (<1s race conditions) y necesidad de recargar (F5) tras procesos largos.",
            rootCause:
              "Ausencia de latidos Keep-Alive, canales no aislados por UUID/jobId y listeners concurrentes sin cola serializada.",
            fix: "Construí un túnel SSE dual (jobId + UUID), Keep-Alive cada 15s + cabeceras anti-buffering, fan-out multi-suscriptor resistente a HMR y cola serializada (openTabsQueue) con limpieza determinista.",
            outcome:
              "Hidratación reactiva en vivo de extremo a extremo sin recargas manuales (0 F5) ni State Bleed.",
          },
          {
            id: "pinax-zero-trust",
            title: "Seguridad BFF Zero-Trust & Cero Secretos en Cliente",
            tag: "Security · BFF",
            symptom:
              "Endpoints internos sin verificación uniforme de sesión y credenciales heredadas en capa cliente.",
            rootCause:
              "Falta de guardia centralizada en el BFF de Next.js y ausencia de validación criptográfica en webhooks.",
            fix: "Implementé cookies HttpOnly, guardia centralizada (requireSession / requireAdmin), validación HMAC en tiempo constante (crypto.timingSafeEqual), mitigación anti-path-traversal y purga total de secretos en cliente/Docker.",
            outcome:
              "100% de rutas críticas protegidas con HTTP 401/403 y cero credenciales expuestas en el bundle.",
          },
          {
            id: "pinax-hasura",
            title: "Migración Hasura-First (15/15 Stored Procedures)",
            tag: "Data · Hasura",
            symptom:
              "+55 consultas SQL directas desde múltiples rutas API generando acoplamiento y caídas en cascada.",
            rootCause:
              "Acceso directo a tablas desde el servidor web sin contratos tipados ni catálogo unificado de errores.",
            fix: "Migré la capa BFF hacia 15/15 Stored Procedures certificados vía Hasura GraphQL/REST con introspección JSONB cacheada, catálogo api_error_codes y cierre del 100% de fallbacks críticos P0 (10/10).",
            outcome:
              "Contratos deterministas de lectura/escritura y trazabilidad exacta entre Frontend, BD y n8n.",
          },
          {
            id: "pinax-algoritmos",
            title: "Aislamiento Determinista FNV-1a & O(N²) → Map",
            tag: "Algorithms · Integrity",
            symptom:
              "Contaminación cruzada entre subdocumentos en distintas escalas monetarias, cálculos O(N²) y reportes sin trazabilidad de descuadres.",
            rootCause:
              "Cachés sin hash de contenido y agrupaciones por texto plano en lugar de linaje jerárquico.",
            fix: "Diseñé particionamiento por SubdocumentUnit, indexación recursiva de linaje N-niveles, caché determinista con hash FNV-1a, optimización O(N²) → Map y exportación Excel con fórmulas dinámicas.",
            outcome:
              "Cero mezcla entre subdocumentos, cuadres auditables al centavo y renderizado fluido.",
          },
          {
            id: "pinax-refactor",
            title: "Refactor SRP (1,784 → 692L), Nginx Gateway & Equipo",
            tag: "Architecture · Infra",
            symptom:
              "Monolitos difíciles de mantener, prop drilling, CSS roto en modo oscuro y errores acumulados bloqueando builds estrictos.",
            rootCause:
              "Lógica de hidratación, estado y UI acopladas en un único archivo junto a configuración fragmentada.",
            fix: "Descompuse el visor en Context + hooks (1,784 → 692L), creé adaptadores multi-sector y tokens CSS multi-marca, monté Nginx Gateway + Docker Linux y certifiqué E2E en 4 capas con el equipo.",
            outcome:
              "Build estricto 58/58 rutas con 0 errores, arquitectura escalable y despliegue unificado en producción.",
          },
        ],
        architectureFlow: [
          {
            label: "Next.js BFF",
            detail: "Sesiones HttpOnly, guardia RBAC y proxy seguro sin exponer tokens en el navegador.",
            layerTag: "Frontend & BFF",
          },
          {
            label: "Hasura :8085",
            detail: "15 Stored Procedures certificados con autenticación M2M RS256 y permisos por rol.",
            layerTag: "GraphQL Layer",
          },
          {
            label: "PostgreSQL 18",
            detail: "Auditoría contable, balances con cuadre al centavo y aislamiento por subdocumento.",
            layerTag: "Data Core",
          },
          {
            label: "n8n + Gemini AI",
            detail: "Extracción OCR de estados financieros y emisión de eventos SSE en tiempo real.",
            layerTag: "AI Automation",
          },
        ],
        architecture: [
          "Capa BFF Zero-Trust en Next.js con sesiones HttpOnly, verificación HMAC (crypto.timingSafeEqual) y guardia RBAC.",
          "Migración Hasura-First hacia 15/15 Stored Procedures certificados en PostgreSQL 18.",
          "Motor SSE multi-suscriptor con cola serializada para hidratación sin recargas (0 F5).",
          "Descomposición de God Files (1,784 → 692L) y exportador Excel con fórmulas dinámicas.",
        ],
        impact: [
          "683 errores de ESLint reducidos a 0 con build estricto de 58/58 rutas.",
          "Cuadre contable exacto al centavo con aislamiento determinista de subdocumentos.",
          "Operación en entorno productivo bancario con Nginx Gateway y Docker.",
        ],
      },
    },
    {
      id: "harrypotterhead-core",
      title: "HarryPotterHead Core Systems",
      subtitle: "Equipo HarryPotterHead · Empleo Anterior",
      summary:
        "Plataforma internacional (+20k usuarios diarios) donde trabajé en economía virtual con SQL atómico, optimización de queries O(n)→O(1) y gamificación por eventos.",
      imageSrc: "/images/project-hph.jpg",
      imageAlt: "Ilustración de transacciones atómicas y gamificación",
      tags: ["PHP", "SQL Atómico", "JavaScript", "AJAX", "Git Flow"],
      badge: "Empleo anterior · +20k DAU",
      actionLabel: "Explorar Logros & Issues",
      caseStudy: {
        challenge:
          "Garantizar la integridad de saldos y coleccionables ante más de 20,000 usuarios diarios concurrentes, eliminando duplicidad de canjes y cuellos de botella en consultas repetitivas.",
        metrics: [
          { value: "+20k", label: "Usuarios Diarios" },
          { value: "O(n)→O(1)", label: "Bulk Inserts" },
          { value: "0", label: "Race Conditions" },
          { value: "100%", label: "Code Review" },
        ],
        resolutions: [
          {
            id: "hph-reroll",
            title: "Duplicidad de Canjes en Smart Reroll",
            tag: "Concurrency · SQL",
            symptom:
              "Peticiones simultáneas permitían duplicar canjes o generar inconsistencias de saldo en picos de tráfico.",
            rootCause:
              "Lectura-validación-escritura separadas sin bloqueo transaccional atómico.",
            fix: "Refactoricé el flujo de canje usando transacciones SQL atómicas y validación condicional en una sola operación.",
            outcome:
              "Cero inconsistencias de saldo bajo concurrencia real en producción.",
          },
          {
            id: "hph-bulk",
            title: "Latencia por Queries Repetitivas O(n)",
            tag: "Performance · DB",
            symptom:
              "Asignaciones masivas de recompensas y eventos generaban decenas de queries secuenciales por petición.",
            rootCause:
              "Bucles de inserción individual ejecutando round-trips repetidos contra la base de datos.",
            fix: "Reemplacé los loops de escritura por Bulk Inserts parametrizados y cargas diferidas vía AJAX.",
            outcome:
              "Complejidad reducida de O(n) a O(1) en escrituras y menor carga de servidor.",
          },
          {
            id: "hph-ux",
            title: "Recargas Completas en Perfiles y Logros",
            tag: "UX · AJAX",
            symptom:
              "Consultar detalles de perfil o desbloquear alertas obligaba a navegar fuera del contexto actual.",
            rootCause:
              "Renderizado acoplado a recargas completas de página sin endpoints ligeros.",
            fix: "Implementé tooltips dinámicos y vistas previas asíncronas con AJAX más motor de alertas por eventos.",
            outcome:
              "Navegación visiblemente más fluida para la comunidad internacional.",
          },
        ],
        architectureFlow: [
          {
            label: "AJAX Client UI",
            detail: "Tooltips dinámicos y vistas previas asíncronas sin recargar la página completa.",
            layerTag: "Frontend UX",
          },
          {
            label: "Core PHP Engine",
            detail: "Controladores de economía virtual y motor de logros disparado por eventos.",
            layerTag: "Business Logic",
          },
          {
            label: "Atomic SQL Layer",
            detail: "Transacciones atómicas anti race-conditions y Bulk Inserts O(1).",
            layerTag: "Database",
          },
          {
            label: "Git Flow CI",
            detail: "Flujo estricto de Pull Requests y Code Reviews con equipo internacional.",
            layerTag: "Quality",
          },
        ],
        architecture: [
          "Refactorización del sistema de canje (Smart Reroll) con transacciones SQL atómicas.",
          "Optimización de escrituras O(n) → O(1) mediante Bulk Inserts.",
          "Motor de logros y alertas en tiempo real disparado por eventos de actividad.",
          "Tooltips dinámicos y previews vía AJAX reduciendo carga del servidor.",
        ],
        impact: [
          "Cero inconsistencias de saldo en operaciones concurrentes.",
          "Reducción directa de carga en base de datos y mayor fluidez de navegación.",
        ],
      },
    },
    {
      id: "instalaciones-garcias",
      title: "Instalaciones Garcia's",
      subtitle: "Web Corporativa & Identidad Digital",
      summary:
        "Sitio corporativo moderno orientado a conversión con catálogo claro de servicios técnicos, arquitectura responsiva y carga instantánea en móviles.",
      imageSrc: "/images/project-web.jpg",
      imageAlt: "Wireframe de interfaz web responsiva",
      tags: ["Next.js", "Tailwind CSS", "TypeScript", "UI/UX"],
      badge: "Cliente · Web",
      actionLabel: "Explorar Arquitectura",
      caseStudy: {
        challenge:
          "Transformar la presencia digital de la empresa en una plataforma rápida, confiable y pensada para dispositivos móviles que convierta visitas en solicitudes de presupuesto.",
        metrics: [
          { value: "100%", label: "Responsive UI" },
          { value: "SEO", label: "Técnico Base" },
          { value: "0", label: "Fricción Móvil" },
          { value: "Modular", label: "Escalable" },
        ],
        resolutions: [
          {
            id: "ig-conversion",
            title: "Claridad de Oferta y Captación Directa",
            tag: "UI/UX · Conversion",
            symptom:
              "Clientes potenciales no distinguían rápido los servicios técnicos ni encontraban un canal directo.",
            rootCause:
              "Ausencia de jerarquía visual y llamados a la acción visibles en el primer viewport.",
            fix: "Diseñé bloques modulares con jerarquía clara, espacio negativo y flujo de contacto directo.",
            outcome:
              "Presentación profesional y ruta directa hacia cotizaciones desde móvil o desktop.",
          },
          {
            id: "ig-perf",
            title: "Velocidad de Carga y SEO Técnico",
            tag: "Performance · Next.js",
            symptom:
              "Necesidad de posicionar servicios locales sin penalizar la velocidad en redes móviles.",
            rootCause:
              "Sitios corporativos tradicionales sobrecargados de scripts innecesarios.",
            fix: "Construcción con Next.js, TypeScript y Tailwind CSS optimizada para renderizado rápido y metadatos limpios.",
            outcome:
              "Base ligera lista para escalar nuevas líneas de servicio sin deuda técnica.",
          },
        ],
        architectureFlow: [
          {
            label: "Next.js App",
            detail: "Páginas rápidas con metadatos SEO y estructura semántica.",
            layerTag: "Framework",
          },
          {
            label: "Tailwind Design",
            detail: "Sistema visual limpio, responsive y orientado a legibilidad.",
            layerTag: "UI System",
          },
          {
            label: "Lead Capture",
            detail: "Flujo directo de contacto y cotización optimizado para móvil.",
            layerTag: "Conversion",
          },
        ],
        architecture: [
          "Diseño modular orientado a jerarquía visual y espacio negativo.",
          "Componentes responsivos optimizados para carga instantánea y SEO técnico.",
          "Flujo de contacto directo para captación de clientes.",
        ],
        impact: [
          "Identidad digital sólida en desktop y móvil.",
          "Estructura lista para escalar nuevas secciones sin fricción.",
        ],
      },
    },
  ],
  en: [
    {
      id: "pinax-platform",
      title: "PINAX Financial AI Platform",
      subtitle: "Obeltech C.A. Team · Current Employment",
      summary:
        "Enterprise financial platform where I own the Next.js Frontend/BFF layer inside a 4-tier engineering team—closing 45+ production issues across Zero-Trust security, Hasura-First (15/15 SPs), and resilient SSE streaming.",
      imageSrc: "/images/project-pinax.jpg",
      imageAlt: "Financial AI architecture and data pipeline diagram",
      tags: ["Next.js", "TypeScript", "Hasura", "SSE", "n8n"],
      badge: "Current job · Private",
      actionLabel: "Explore 45+ Issues & Impact",
      caseStudy: {
        challenge:
          "Coordinate real-time AI and document pipelines across Next.js BFF, Hasura GraphQL, FastAPI, and n8n without UI race conditions, cross-document state bleed, or client-side secret/SQL exposure.",
        metrics: [
          { value: "45+", label: "Issues Resolved" },
          { value: "15 / 15", label: "Hasura SPs" },
          { value: "0 F5", label: "HTTP/3 SSE" },
          { value: "1,784 → 692", label: "SRP Refactor" },
        ],
        resolutions: [
          {
            id: "pinax-sse",
            title: "HTTP/3-Resilient Dual SSE Streaming (0 F5)",
            tag: "Real-Time · SSE",
            symptom:
              "Idle stream drops (524/QUIC), cross-tab race conditions (<1s), and manual browser reloads (F5) after long AI jobs.",
            rootCause:
              "Missing Keep-Alive heartbeats, unscoped event streams, and concurrent listeners without a serialized queue.",
            fix: "Built a dual SSE tunnel (jobId + UUID), 15s Keep-Alive + anti-buffering headers, HMR-safe multi-subscriber fan-out, and serialized openTabsQueue hydration.",
            outcome:
              "End-to-end reactive live UI updates with zero manual reloads (0 F5) and zero state bleed.",
          },
          {
            id: "pinax-zero-trust",
            title: "Zero-Trust BFF & Client Secret Purge",
            tag: "Security · BFF",
            symptom:
              "Unprotected internal endpoints and legacy credential references near client code.",
            rootCause:
              "Lack of centralized BFF session guards and constant-time webhook signature checks.",
            fix: "Enforced HttpOnly sessions, centralized requireSession/requireAdmin guards, timingSafeEqual HMAC checks, path-traversal sanitization, and full secret purge from client/Docker.",
            outcome:
              "100% of critical endpoints protected (HTTP 401/403) with zero client bundle secrets.",
          },
          {
            id: "pinax-hasura",
            title: "Hasura-First Migration (15/15 Stored Procedures)",
            tag: "Data · Hasura",
            symptom:
              "55+ direct SQL queries across API routes creating tight coupling and cascading failures.",
            rootCause:
              "Direct DB access from route handlers without typed contracts or standardized error codes.",
            fix: "Migrated BFF reads/writes to 15/15 certified Hasura Stored Procedures with cached JSONB introspection, api_error_codes catalog, and 100% P0 fallback removal (10/10).",
            outcome:
              "Deterministic data contracts and clean traceability across Frontend, DB, and n8n.",
          },
          {
            id: "pinax-algoritmos",
            title: "Deterministic FNV-1a Isolation & O(N²) → Map",
            tag: "Algorithms · Integrity",
            symptom:
              "Cross-contamination between subdocuments in different monetary scales, O(N²) lookups, and opaque exports.",
            rootCause:
              "Content-blind caches and flat text matching instead of hierarchical parent lineage.",
            fix: "Built SubdocumentUnit partitioning, N-level recursive lineage indexing, FNV-1a deterministic cache keys, O(N²) → Map optimization, and formula-driven Excel exports.",
            outcome:
              "Zero cross-document bleed, cent-accurate auditable totals, and fast rendering.",
          },
          {
            id: "pinax-refactor",
            title: "SRP Refactor (1,784 → 692L), Nginx Gateway & Team",
            tag: "Architecture · Infra",
            symptom:
              "Monolithic components, prop drilling, broken dark-mode overrides, and lint/build debt.",
            rootCause:
              "Hydration, state, and presentation tightly coupled alongside fragmented routing.",
            fix: "Decomposed viewer into Context + hooks (1,784 → 692L), added multi-sector adapters and multi-brand CSS tokens, deployed Nginx Gateway + Docker, and ran 4-tier E2E QA.",
            outcome:
              "Strict 58/58 route production builds with 0 errors and unified gateway deployment.",
          },
        ],
        architectureFlow: [
          {
            label: "Next.js BFF",
            detail: "HttpOnly sessions, RBAC guards, and secure proxy without exposing tokens to the browser.",
            layerTag: "Frontend & BFF",
          },
          {
            label: "Hasura :8085",
            detail: "15 certified Stored Procedures with M2M RS256 auth and role-based permissions.",
            layerTag: "GraphQL Layer",
          },
          {
            label: "PostgreSQL 18",
            detail: "Financial audit trails, cent-accurate balance reconciliation, and subdocument isolation.",
            layerTag: "Data Core",
          },
          {
            label: "n8n + Gemini AI",
            detail: "OCR statement extraction and real-time SSE event streaming.",
            layerTag: "AI Automation",
          },
        ],
        architecture: [
          "Zero-Trust Next.js BFF with HttpOnly sessions, HMAC verification (crypto.timingSafeEqual), and RBAC.",
          "Hasura-First migration to 15/15 certified PostgreSQL 18 Stored Procedures.",
          "Multi-subscriber SSE engine with serialized hydration queue (zero reloads).",
          "Decomposed God Files (1,784 → 692L) and formula-driven Excel exports.",
        ],
        impact: [
          "683 ESLint errors reduced to 0 with strict 58/58 route production builds.",
          "Cent-accurate balance reconciliation and deterministic subdocument isolation.",
          "Production banking deployment behind Nginx Gateway and Docker.",
        ],
      },
    },
    {
      id: "harrypotterhead-core",
      title: "HarryPotterHead Core Systems",
      subtitle: "HarryPotterHead Team · Past Employment",
      summary:
        "International platform (20k+ DAU) where I engineered atomic SQL virtual economy flows, O(n)→O(1) query optimizations, and event-driven gamification.",
      imageSrc: "/images/project-hph.jpg",
      imageAlt: "Atomic transactions and gamification diagram",
      tags: ["PHP", "Atomic SQL", "JavaScript", "AJAX", "Git Flow"],
      badge: "Past job · 20k+ DAU",
      actionLabel: "Explore Impact & Issues",
      caseStudy: {
        challenge:
          "Protect virtual economy balance and collectible integrity under 20,000+ daily active users while eliminating duplicate redemptions and slow sequential queries.",
        metrics: [
          { value: "20k+", label: "Daily Users" },
          { value: "O(n)→O(1)", label: "Bulk Inserts" },
          { value: "0", label: "Race Conditions" },
          { value: "100%", label: "Code Review" },
        ],
        resolutions: [
          {
            id: "hph-reroll",
            title: "Duplicate Redemptions in Smart Reroll",
            tag: "Concurrency · SQL",
            symptom:
              "Concurrent requests could trigger duplicate redemptions or balance drift during peak hours.",
            rootCause:
              "Non-atomic read-then-write checks without transactional row locking.",
            fix: "Refactored redemption logic into atomic SQL transactions with single-step conditional updates.",
            outcome:
              "Zero balance inconsistencies under concurrent production traffic.",
          },
          {
            id: "hph-bulk",
            title: "O(n) Sequential Query Bottlenecks",
            tag: "Performance · DB",
            symptom:
              "Batch reward assignments triggered dozens of sequential DB round-trips per request.",
            rootCause:
              "Loop-based single-row inserts instead of batched operations.",
            fix: "Replaced write loops with parameterized Bulk Inserts and async AJAX loading.",
            outcome:
              "Reduced write complexity from O(n) to O(1) and lowered DB server load.",
          },
          {
            id: "hph-ux",
            title: "Full Page Reloads on Profiles & Alerts",
            tag: "UX · AJAX",
            symptom:
              "Inspecting user profiles or alerts forced full-page navigation.",
            rootCause:
              "Server-rendered pages without lightweight async endpoints.",
            fix: "Built dynamic AJAX tooltips, profile previews, and an event-driven alert engine.",
            outcome:
              "Noticeably snappier navigation across the international community.",
          },
        ],
        architectureFlow: [
          {
            label: "AJAX Client UI",
            detail: "Dynamic tooltips and async profile previews without full reloads.",
            layerTag: "Frontend UX",
          },
          {
            label: "Core PHP Engine",
            detail: "Virtual economy controllers and event-triggered achievement rules.",
            layerTag: "Business Logic",
          },
          {
            label: "Atomic SQL Layer",
            detail: "Race-condition-free transactions and O(1) Bulk Inserts.",
            layerTag: "Database",
          },
          {
            label: "Git Flow CI",
            detail: "Strict Pull Requests and international peer Code Reviews.",
            layerTag: "Quality",
          },
        ],
        architecture: [
          "Refactored Smart Reroll redemption with atomic SQL transactions.",
          "Optimized batch writes from O(n) to O(1) via Bulk Inserts.",
          "Event-driven achievement and real-time alert engine.",
          "Dynamic AJAX tooltips and profile previews reducing server load.",
        ],
        impact: [
          "Zero balance inconsistencies under concurrent user actions.",
          "Lower database load and noticeably smoother navigation.",
        ],
      },
    },
    {
      id: "instalaciones-garcias",
      title: "Instalaciones Garcia's",
      subtitle: "Corporate Web & Digital Identity",
      summary:
        "Conversion-focused modern corporate landing page with clean technical service presentation, responsive layout, and fast mobile load performance.",
      imageSrc: "/images/project-web.jpg",
      imageAlt: "Minimalist responsive web interface wireframe",
      tags: ["Next.js", "Tailwind CSS", "TypeScript", "UI/UX"],
      badge: "Client · Web",
      actionLabel: "Explore Architecture",
      caseStudy: {
        challenge:
          "Turn the company's digital presence into a fast, credible, mobile-first platform that converts visitors into quote requests.",
        metrics: [
          { value: "100%", label: "Responsive UI" },
          { value: "SEO", label: "Technical Base" },
          { value: "0", label: "Mobile Friction" },
          { value: "Modular", label: "Scalable" },
        ],
        resolutions: [
          {
            id: "ig-conversion",
            title: "Service Clarity & Direct Lead Flow",
            tag: "UI/UX · Conversion",
            symptom:
              "Prospective clients struggled to quickly scan technical services and request quotes.",
            rootCause:
              "Lack of above-the-fold hierarchy and clear contact entry points.",
            fix: "Designed modular service cards with clear visual hierarchy and direct contact triggers.",
            outcome:
              "Credible brand presence with seamless quote requests on mobile and desktop.",
          },
          {
            id: "ig-perf",
            title: "Instant Load & Clean Technical SEO",
            tag: "Performance · Next.js",
            symptom:
              "Needed strong local search visibility without heavy client bundles.",
            rootCause:
              "Traditional corporate templates bloated with unused scripts.",
            fix: "Built with Next.js, TypeScript, and Tailwind CSS for instant first paint and semantic metadata.",
            outcome:
              "Lightweight foundation ready to add new service lines cleanly.",
          },
        ],
        architectureFlow: [
          {
            label: "Next.js App",
            detail: "Fast static pages with semantic HTML and technical SEO metadata.",
            layerTag: "Framework",
          },
          {
            label: "Tailwind Design",
            detail: "Clean responsive UI system focused on readability.",
            layerTag: "UI System",
          },
          {
            label: "Lead Capture",
            detail: "Direct mobile-friendly contact and quote flow.",
            layerTag: "Conversion",
          },
        ],
        architecture: [
          "Modular layout built around visual hierarchy and whitespace.",
          "Responsive UI tuned for instant first paint and technical SEO.",
          "Direct lead-capture contact flow.",
        ],
        impact: [
          "Cohesive brand identity across desktop and mobile viewports.",
          "Extensible structure ready for new service lines.",
        ],
      },
    },
  ],
};

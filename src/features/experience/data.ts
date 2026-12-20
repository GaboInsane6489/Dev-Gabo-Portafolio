import type { Locale, ProjectItem, TimelineEntry } from "@/shared/types/portfolio";
import { OBELTECH_ISSUES } from "./obeltechIssues";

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
        "Plataforma financiera empresarial donde lidero la capa Frontend/BFF en Next.js dentro de un equipo de 4 capas, cerrando 42+ incidencias críticas en seguridad Zero-Trust, Hasura-First (15/15 SPs) y streaming SSE resiliente.",
      imageSrc: "/images/exp-pinax-day.jpg",
      imageNightSrc: "/images/exp-pinax-night.jpg",
      imageAlt: "Ilustración Lo-Fi de arquitectura modular y pipeline de datos",
      tags: ["Next.js", "TypeScript", "Hasura", "SSE", "n8n"],
      badge: "Empleo actual · Privado",
      actionLabel: "Explorar 42 Issues & Logros",
      caseStudy: {
        role: "Lead Frontend & BFF (Next.js)",
        team: "Equipo de 4 capas (UI, Backend, BD, IA)",
        scale: "Entorno bancario · 58/58 rutas",
        productOverview:
          "Plataforma empresarial de análisis financiero asistido por IA que procesa estados financieros, concilia balances al centavo y muestra resultados en vivo a equipos de auditoría.",
        challenge:
          "Antes de mi intervención, la interfaz sufría recargas manuales (F5) cuando los agentes IA tardaban en procesar, cruces de estado al abrir varios documentos en paralelo, consultas SQL directas desde rutas críticas y un archivo monolítico de 1,784 líneas difícil de mantener.",
        metrics: [
          { value: "42+", label: "Tickets Resueltos" },
          { value: "15 / 15", label: "Hasura SPs" },
          { value: "0 F5", label: "SSE HTTP/3" },
          { value: "1,784 → 692", label: "Refactor SRP" },
        ],
        benchmarks: [
          {
            id: "monolith",
            title: "De Monolito a Arquitectura Modular",
            deltaBadge: "-61% líneas",
            beforeHeadline: "1,784 líneas acopladas en un solo archivo",
            beforeDetail:
              "Estado global, lógica financiera, llamadas fetch y UI convivían juntos, provocando regresiones en cada cambio.",
            afterHeadline: "692 líneas modulares + hooks puros",
            afterDetail:
              "Separación limpia por responsabilidades (SRP), contratos estrictos en TypeScript y cero efectos colaterales.",
          },
          {
            id: "complexity",
            title: "Conciliación O(N²) → O(1)",
            deltaBadge: "Aislamiento total",
            beforeHeadline: "Búsquedas anidadas y fuga de estado entre pestañas",
            beforeDetail:
              "Recorridos O(N²) ralentizaban documentos grandes y mezclaban métricas al cambiar de pestaña.",
            afterHeadline: "Map O(1) + hash determinista FNV-1a",
            afterDetail:
              "Indexación lineal instantánea y aislamiento por unidad de subdocumento sin fugas de datos.",
          },
          {
            id: "hasura",
            title: "SQL Directo → 15/15 Hasura SPs",
            deltaBadge: "Zero-Trust BFF",
            beforeHeadline: "Consultas acopladas con riesgo de exposición",
            beforeDetail:
              "Consultas directas dificultaban auditar permisos por rol y blindar la capa de datos.",
            afterHeadline: "15 Stored Procedures + JWT M2M RS256",
            afterDetail:
              "Contratos deterministas detrás de Hasura y sesiones HttpOnly sin exponer credenciales en el navegador.",
          },
          {
            id: "sse",
            title: "Cortes SSE HTTP/3 → Tiempo Real 0 F5",
            deltaBadge: "Keep-Alive 15s",
            beforeHeadline: "Timeouts 524 congelaban el progreso de la IA",
            beforeDetail:
              "El buffering en proxy cortaba el stream y obligaba a recargar manualmente la página.",
            afterHeadline: "Túnel SSE dual + cola serializada",
            afterDetail:
              "Heartbeats cada 15s, cabeceras anti-buffering y actualización reactiva instantánea sin recargas.",
          },
        ],
        resolutions: OBELTECH_ISSUES.es,
        architectureFlow: [
          {
            label: "Browser UI (React 19)",
            detail:
              "Interfaz reactiva con estado aislado por documento, exportación Excel con fórmulas y 0 secretos en cliente.",
            layerTag: "Frontend UI",
            ownership: true,
          },
          {
            label: "Next.js BFF",
            detail:
              "Sesiones HttpOnly, verificación HMAC en tiempo constante, guardia RBAC y motor de streaming SSE.",
            layerTag: "Zero-Trust BFF",
            ownership: true,
          },
          {
            label: "Hasura GraphQL",
            detail:
              "15 Stored Procedures certificados con autenticación M2M RS256 y control estricto de permisos.",
            layerTag: "GraphQL Layer",
            ownership: true,
          },
          {
            label: "PostgreSQL 18 + n8n IA",
            detail:
              "Persistencia contable auditable y pipelines asíncronos de OCR con Gemini AI emitiendo eventos SSE.",
            layerTag: "Data & AI Core",
            ownership: false,
          },
        ],
        architecture: [
          "Capa BFF Zero-Trust en Next.js con sesiones HttpOnly, verificación HMAC (crypto.timingSafeEqual) y guardia RBAC.",
          "Migración Hasura-First hacia 15/15 Stored Procedures certificados en PostgreSQL 18.",
          "Motor SSE multi-suscriptor con cola serializada para hidratación sin recargas (0 F5).",
          "Descomposición de monolito (1,784 → 692L) y exportador Excel con fórmulas dinámicas.",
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
      imageSrc: "/images/exp-hph-day.jpg",
      imageNightSrc: "/images/exp-hph-night.jpg",
      imageAlt: "Ilustración Lo-Fi de transacciones atómicas y gamificación",
      tags: ["PHP", "SQL Atómico", "JavaScript", "AJAX", "Git Flow"],
      badge: "Empleo anterior · +20k DAU",
      actionLabel: "Explorar Logros & Issues",
      caseStudy: {
        role: "Desarrollador Full Stack",
        team: "Equipo remoto internacional (Suiza)",
        scale: "+20,000 usuarios activos diarios",
        productOverview:
          "Comunidad internacional de entretenimiento y coleccionables con economía virtual en tiempo real, eventos masivos y sistema de logros para más de 20,000 usuarios diarios.",
        challenge:
          "En horas pico de tráfico concurrente, los canjes simultáneos generaban duplicidad de recompensas, las asignaciones masivas saturaban la base de datos con bucles O(n) y consultar perfiles forzaba recargas completas de página.",
        metrics: [
          { value: "+20k", label: "Usuarios Diarios" },
          { value: "O(n)→O(1)", label: "Bulk Inserts" },
          { value: "0", label: "Race Conditions" },
          { value: "100%", label: "Code Review" },
        ],
        benchmarks: [
          {
            id: "hph-atomic",
            title: "Canjes Concurrentes → SQL Atómico",
            deltaBadge: "0 duplicados",
            beforeHeadline: "Lectura y escritura separadas bajo picos de tráfico",
            beforeDetail:
              "Peticiones paralelas podían canjear el mismo premio dos veces o desajustar saldos virtuales.",
            afterHeadline: "Transacción SQL atómica en un solo paso",
            afterDetail:
              "Bloqueo transaccional y validación condicional blindaron por completo la economía virtual.",
          },
          {
            id: "hph-bulk-bench",
            title: "Bucles O(n) → Bulk Inserts O(1)",
            deltaBadge: "Menor carga DB",
            beforeHeadline: "Decenas de queries secuenciales por evento",
            beforeDetail:
              "Entregar recompensas masivas multiplicaba round-trips a la base de datos y elevaba la latencia.",
            afterHeadline: "Escrituras parametrizadas en bloque O(1)",
            afterDetail:
              "Una sola operación parametrizada redujo drásticamente el consumo de CPU y conexiones.",
          },
          {
            id: "hph-ajax-bench",
            title: "Recargas Completas → Previews AJAX",
            deltaBadge: "UX fluida",
            beforeHeadline: "Cada perfil o alerta sacaba al usuario de su vista",
            beforeDetail:
              "La navegación pesada interrumpía la participación durante eventos en vivo de la comunidad.",
            afterHeadline: "Tooltips dinámicos y alertas por eventos",
            afterDetail:
              "Cargas ligeras asíncronas mejoraron la retención y redujeron tráfico innecesario al servidor.",
          },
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
            detail:
              "Tooltips dinámicos y vistas previas asíncronas sin recargar la página completa.",
            layerTag: "Frontend UX",
            ownership: true,
          },
          {
            label: "Core PHP Engine",
            detail:
              "Controladores de economía virtual y motor de logros disparado por eventos.",
            layerTag: "Business Logic",
            ownership: true,
          },
          {
            label: "Atomic SQL Layer",
            detail:
              "Transacciones atómicas anti race-conditions y Bulk Inserts O(1).",
            layerTag: "Database",
            ownership: true,
          },
          {
            label: "Git Flow CI",
            detail:
              "Flujo estricto de Pull Requests y Code Reviews con equipo internacional.",
            layerTag: "Quality",
            ownership: false,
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
      imageSrc: "/images/exp-web-day.jpg",
      imageNightSrc: "/images/exp-web-night.jpg",
      imageAlt: "Ilustración Lo-Fi de diseño web responsivo",
      tags: ["Next.js", "Tailwind CSS", "TypeScript", "UI/UX"],
      badge: "Cliente · Web",
      actionLabel: "Explorar Arquitectura",
      caseStudy: {
        role: "Frontend & UI/UX Engineer",
        team: "Entrega directa con cliente",
        scale: "Web corporativa mobile-first",
        productOverview:
          "Plataforma web corporativa diseñada para presentar servicios técnicos especializados con claridad inmediata y convertir visitas móviles en solicitudes de presupuesto.",
        challenge:
          "La empresa necesitaba proyectar credibilidad profesional en digital sin plantillas lentas ni menús confusos, priorizando que un cliente desde el teléfono encuentre el servicio y pida presupuesto en menos de 30 segundos.",
        metrics: [
          { value: "100%", label: "Responsive UI" },
          { value: "SEO", label: "Técnico Base" },
          { value: "0", label: "Fricción Móvil" },
          { value: "Modular", label: "Escalable" },
        ],
        benchmarks: [
          {
            id: "ig-ux-bench",
            title: "Oferta Dispersa → Embudo Directo",
            deltaBadge: "Conversión clara",
            beforeHeadline: "Servicios técnicos difíciles de escanear en móvil",
            beforeDetail:
              "Sin jerarquía visual ni llamados a la acción claros, los clientes abandonaban antes de cotizar.",
            afterHeadline: "Bloques modulares con CTA directo",
            afterDetail:
              "Catálogo claro en el primer viewport con ruta inmediata hacia contacto y cotización.",
          },
          {
            id: "ig-speed-bench",
            title: "Plantilla Pesada → Next.js Estático",
            deltaBadge: "Carga instantánea",
            beforeHeadline: "Scripts innecesarios penalizando redes móviles",
            beforeDetail:
              "Tiempos altos de carga reducían la confianza y el posicionamiento en búsquedas locales.",
            afterHeadline: "Next.js + Tailwind + SEO semántico",
            afterDetail:
              "Renderizado estático ligero, metadatos limpios y arquitectura lista para nuevas líneas de servicio.",
          },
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
            ownership: true,
          },
          {
            label: "Tailwind Design",
            detail: "Sistema visual limpio, responsive y orientado a legibilidad.",
            layerTag: "UI System",
            ownership: true,
          },
          {
            label: "Lead Capture",
            detail: "Flujo directo de contacto y cotización optimizado para móvil.",
            layerTag: "Conversion",
            ownership: true,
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
        "Enterprise financial platform where I own the Next.js Frontend/BFF layer inside a 4-tier engineering team—closing 42+ production issues across Zero-Trust security, Hasura-First (15/15 SPs), and resilient SSE streaming.",
      imageSrc: "/images/exp-pinax-day.jpg",
      imageNightSrc: "/images/exp-pinax-night.jpg",
      imageAlt: "Lo-Fi illustration of modular BFF architecture and data pipelines",
      tags: ["Next.js", "TypeScript", "Hasura", "SSE", "n8n"],
      badge: "Current job · Private",
      actionLabel: "Explore 42 Issues & Impact",
      caseStudy: {
        role: "Lead Frontend & BFF (Next.js)",
        team: "4-tier team (UI, Backend, DB, AI)",
        scale: "Banking production · 58/58 routes",
        productOverview:
          "Enterprise AI-assisted financial analysis platform that extracts financial statements, reconciles balances to the cent, and streams live progress to audit teams.",
        challenge:
          "Before my ownership, the interface required manual page reloads (F5) during long AI runs, suffered cross-tab state bleed on parallel documents, relied on direct SQL in critical paths, and carried a fragile 1,784-line monolithic file.",
        metrics: [
          { value: "42+", label: "Issues Resolved" },
          { value: "15 / 15", label: "Hasura SPs" },
          { value: "0 F5", label: "HTTP/3 SSE" },
          { value: "1,784 → 692", label: "SRP Refactor" },
        ],
        benchmarks: [
          {
            id: "monolith",
            title: "Monolith → Modular Architecture",
            deltaBadge: "-61% LOC",
            beforeHeadline: "1,784 lines coupled in a single file",
            beforeDetail:
              "Global state, financial logic, fetch calls, and complex UI lived together, causing regressions on every edit.",
            afterHeadline: "692 modular lines + pure hooks",
            afterDetail:
              "Clean Single-Responsibility decomposition, strict TypeScript contracts, and zero side-effect bleed.",
          },
          {
            id: "complexity",
            title: "O(N²) Reconciliation → O(1)",
            deltaBadge: "Full isolation",
            beforeHeadline: "Nested scans & cross-tab state bleed",
            beforeDetail:
              "O(N²) lookups slowed down large documents and leaked metrics when switching tabs.",
            afterHeadline: "O(1) Map + deterministic FNV-1a hash",
            afterDetail:
              "Linear indexing and strict per-subdocument isolation with zero state collisions.",
          },
          {
            id: "hasura",
            title: "Direct SQL → 15/15 Hasura SPs",
            deltaBadge: "Zero-Trust BFF",
            beforeHeadline: "Coupled queries with schema exposure risk",
            beforeDetail:
              "Ad-hoc queries complicated role permission audits and hardened data boundaries.",
            afterHeadline: "15 Stored Procedures + M2M RS256 JWT",
            afterDetail:
              "Deterministic contracts behind Hasura and HttpOnly BFF sessions with zero browser secrets.",
          },
          {
            id: "sse",
            title: "HTTP/3 SSE Drops → 0-F5 Real-Time",
            deltaBadge: "15s Keep-Alive",
            beforeHeadline: "524 proxy timeouts froze AI progress",
            beforeDetail:
              "Proxy buffering dropped live streams and forced manual browser refreshes.",
            afterHeadline: "Dual SSE tunnel + serialized queue",
            afterDetail:
              "15s heartbeats, anti-buffering headers, and deterministic live updates with zero reloads.",
          },
        ],
        resolutions: OBELTECH_ISSUES.en,
        architectureFlow: [
          {
            label: "Browser UI (React 19)",
            detail:
              "Reactive UI with isolated per-document state, formula-driven Excel exports, and zero client secrets.",
            layerTag: "Frontend UI",
            ownership: true,
          },
          {
            label: "Next.js BFF",
            detail:
              "HttpOnly sessions, constant-time HMAC verification, RBAC guards, and SSE streaming engine.",
            layerTag: "Zero-Trust BFF",
            ownership: true,
          },
          {
            label: "Hasura GraphQL",
            detail:
              "15 certified Stored Procedures with M2M RS256 auth and role-based permissions.",
            layerTag: "GraphQL Layer",
            ownership: true,
          },
          {
            label: "PostgreSQL 18 + n8n AI",
            detail:
              "Auditable financial storage and async Gemini AI OCR pipelines emitting live SSE events.",
            layerTag: "Data & AI Core",
            ownership: false,
          },
        ],
        architecture: [
          "Zero-Trust Next.js BFF with HttpOnly sessions, HMAC verification (crypto.timingSafeEqual), and RBAC.",
          "Hasura-First migration to 15/15 certified PostgreSQL 18 Stored Procedures.",
          "Multi-subscriber SSE engine with serialized hydration queue (zero reloads).",
          "Decomposed monolith (1,784 → 692L) and formula-driven Excel exports.",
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
      imageSrc: "/images/exp-hph-day.jpg",
      imageNightSrc: "/images/exp-hph-night.jpg",
      imageAlt: "Lo-Fi illustration of atomic transactions and achievements",
      tags: ["PHP", "Atomic SQL", "JavaScript", "AJAX", "Git Flow"],
      badge: "Past job · 20k+ DAU",
      actionLabel: "Explore Impact & Issues",
      caseStudy: {
        role: "Full Stack Developer",
        team: "International remote team (Switzerland)",
        scale: "20,000+ daily active users",
        productOverview:
          "International entertainment and collectibles community featuring a real-time virtual economy, live events, and achievement systems serving 20,000+ daily users.",
        challenge:
          "During peak concurrent traffic, simultaneous redemptions caused duplicate rewards, batch assignments overloaded the database with O(n) query loops, and checking profiles forced full-page reloads.",
        metrics: [
          { value: "20k+", label: "Daily Users" },
          { value: "O(n)→O(1)", label: "Bulk Inserts" },
          { value: "0", label: "Race Conditions" },
          { value: "100%", label: "Code Review" },
        ],
        benchmarks: [
          {
            id: "hph-atomic",
            title: "Concurrent Redemptions → Atomic SQL",
            deltaBadge: "0 duplicates",
            beforeHeadline: "Split read-then-write checks under peak load",
            beforeDetail:
              "Parallel requests could redeem the same reward twice or drift virtual balances.",
            afterHeadline: "Single-step atomic SQL transaction",
            afterDetail:
              "Transactional row locking and conditional updates completely protected the virtual economy.",
          },
          {
            id: "hph-bulk-bench",
            title: "O(n) Loops → O(1) Bulk Inserts",
            deltaBadge: "Lower DB load",
            beforeHeadline: "Dozens of sequential queries per event",
            beforeDetail:
              "Batch reward assignments multiplied DB round-trips and increased response latency.",
            afterHeadline: "Parameterized O(1) bulk writes",
            afterDetail:
              "Single batched database writes dramatically reduced CPU load and active connections.",
          },
          {
            id: "hph-ajax-bench",
            title: "Full Reloads → Async AJAX Previews",
            deltaBadge: "Snappy UX",
            beforeHeadline: "Inspecting profiles pulled users out of context",
            beforeDetail:
              "Heavy page reloads interrupted community participation during live events.",
            afterHeadline: "Dynamic tooltips & event-driven alerts",
            afterDetail:
              "Lightweight async endpoints boosted responsiveness and cut unnecessary server traffic.",
          },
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
            detail:
              "Dynamic tooltips and async profile previews without full reloads.",
            layerTag: "Frontend UX",
            ownership: true,
          },
          {
            label: "Core PHP Engine",
            detail:
              "Virtual economy controllers and event-triggered achievement rules.",
            layerTag: "Business Logic",
            ownership: true,
          },
          {
            label: "Atomic SQL Layer",
            detail:
              "Race-condition-free transactions and O(1) Bulk Inserts.",
            layerTag: "Database",
            ownership: true,
          },
          {
            label: "Git Flow CI",
            detail:
              "Strict Pull Requests and international peer Code Reviews.",
            layerTag: "Quality",
            ownership: false,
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
      imageSrc: "/images/exp-web-day.jpg",
      imageNightSrc: "/images/exp-web-night.jpg",
      imageAlt: "Lo-Fi illustration of responsive web interface design",
      tags: ["Next.js", "Tailwind CSS", "TypeScript", "UI/UX"],
      badge: "Client · Web",
      actionLabel: "Explore Architecture",
      caseStudy: {
        role: "Frontend & UI/UX Engineer",
        team: "Direct client delivery",
        scale: "Mobile-first corporate web",
        productOverview:
          "Corporate web platform engineered to showcase specialized technical services with immediate clarity and convert mobile visitors into direct quote requests.",
        challenge:
          "The company needed a credible digital presence without bloated templates or confusing menus, ensuring mobile customers could locate the right service and request a quote in under 30 seconds.",
        metrics: [
          { value: "100%", label: "Responsive UI" },
          { value: "SEO", label: "Technical Base" },
          { value: "0", label: "Mobile Friction" },
          { value: "Modular", label: "Scalable" },
        ],
        benchmarks: [
          {
            id: "ig-ux-bench",
            title: "Scattered Info → Direct Funnel",
            deltaBadge: "Clear conversion",
            beforeHeadline: "Technical services hard to scan on mobile",
            beforeDetail:
              "Without clear hierarchy or visible CTAs, prospective clients dropped off before requesting a quote.",
            afterHeadline: "Modular service blocks + direct CTA",
            afterDetail:
              "Clear above-the-fold catalog with an immediate path to mobile and desktop contact.",
          },
          {
            id: "ig-speed-bench",
            title: "Heavy Template → Static Next.js",
            deltaBadge: "Instant load",
            beforeHeadline: "Unnecessary scripts hurting mobile networks",
            beforeDetail:
              "Slow first paint reduced credibility and hurt local search discoverability.",
            afterHeadline: "Next.js + Tailwind + semantic SEO",
            afterDetail:
              "Lightweight static rendering, clean metadata, and modular architecture ready to grow.",
          },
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
            detail:
              "Fast static pages with semantic HTML and technical SEO metadata.",
            layerTag: "Framework",
            ownership: true,
          },
          {
            label: "Tailwind Design",
            detail: "Clean responsive UI system focused on readability.",
            layerTag: "UI System",
            ownership: true,
          },
          {
            label: "Lead Capture",
            detail: "Direct mobile-friendly contact and quote flow.",
            layerTag: "Conversion",
            ownership: true,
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

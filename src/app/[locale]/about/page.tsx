import { Container } from "@/components/layout/Container";
import Link from "next/link";
import Image from "next/image";

// ─── Types ───────────────────────────────────────────────────────────────────

type L = { fr: string; en: string };
type Locale = "fr" | "en";

type Experience = {
  name: string;
  project?: L;
  role: L;
  period: L;
  focus: L;
};

// ─── Static data ─────────────────────────────────────────────────────────────

const heroSocials = [
  { name: "GitHub", href: "https://github.com/ricken07", icon: GitHubIcon },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/rickenbazolo/", icon: LinkedinIcon },
  { name: "X", href: "https://x.com/RickenBrice", icon: XIcon },
  { name: "Bluesky", href: "https://bsky.app/profile/ricken07.bsky.social", icon: BlueskyIcon },
  { name: "YouTube", href: "https://www.youtube.com/@autourducode", icon: YoutubeIcon },
];

const expertise: { title: L; items: L[] }[] = [
  {
    title: { fr: "Architecture et ingénierie logicielle", en: "Software Architecture & Engineering" },
    items: [
      { fr: "Architecture des systèmes logiciels et des applications d’entreprise.", en: "Enterprise software architecture and application design." },
      { fr: "Java, JVM et écosystème Spring.", en: "Java, JVM, and the Spring ecosystem." },
      { fr: "Conception d’API et intégration de systèmes.", en: "API design and systems integration." },
      { fr: "Architectures distribuées et cloud.", en: "Distributed and cloud architectures." },
      { fr: "Modernisation des systèmes legacy.", en: "Legacy system modernization." },
      { fr: "Qualité, performance, maintenabilité et sécurité logicielle.", en: "Software quality, performance, maintainability, and security." },
    ],
  },
  {
    title: { fr: "Architecture et ingénierie IA", en: "AI Architecture & Engineering" },
    items: [
      { fr: "Conception d’architectures d’intelligence artificielle générative.", en: "Generative AI architecture design." },
      { fr: "Intégration de LLM dans les applications métier.", en: "LLM integration into business applications." },
      { fr: "Retrieval-Augmented Generation (RAG).", en: "Retrieval-Augmented Generation (RAG)." },
      { fr: "Recherche sémantique et gestion des connaissances.", en: "Semantic search and knowledge management." },
      { fr: "Architecture, développement et orchestration d’agents IA.", en: "AI agent architecture, development, and orchestration." },
      { fr: "Intégration d’outils et Model Context Protocol (MCP).", en: "Tool integration and Model Context Protocol (MCP)." },
      { fr: "Expérimentation, évaluation et déploiement de solutions IA.", en: "AI experimentation, evaluation, and deployment." },
      { fr: "Sécurité et gouvernance des systèmes intégrant l’IA.", en: "Security and governance of AI-enabled systems." },
    ],
  },
  {
    title: { fr: "Ingénierie logicielle agentique", en: "Agentic Software Engineering" },
    items: [
      { fr: "Ingénierie logicielle augmentée par l’IA.", en: "AI-augmented software engineering." },
      { fr: "Industrialisation des agents de code.", en: "Industrialization of coding agents." },
      { fr: "Conception de harnais d’ingénierie agentique.", en: "Agentic engineering harness design." },
      { fr: "Standardisation et orchestration des workflows de développement.", en: "Development workflow standardization and orchestration." },
      { fr: "Gouvernance de l’autonomie des agents.", en: "Agent autonomy governance." },
      { fr: "Traçabilité, validation et reproductibilité des exécutions.", en: "Execution traceability, validation, and reproducibility." },
      { fr: "Modernisation logicielle assistée par l’IA.", en: "AI-assisted software modernization." },
    ],
  },
  {
    title: { fr: "Conseil et leadership technique", en: "Consulting & Technical Leadership" },
    items: [
      { fr: "Audit technique et évaluation de systèmes logiciels.", en: "Technical audits and software system assessments." },
      { fr: "Accompagnement des décisions architecturales.", en: "Architectural decision support." },
      { fr: "Leadership technique et accompagnement des équipes.", en: "Technical leadership and team enablement." },
      { fr: "Amélioration des processus d’ingénierie et de delivery.", en: "Engineering and software delivery process improvement." },
      { fr: "Formation et transfert de compétences.", en: "Training and knowledge transfer." },
    ],
  },
];

const sectors: { title: L; description: L }[] = [
  {
    title: { fr: "Services financiers et fintech", en: "Financial Services & Fintech" },
    description: { fr: "Banque, assurance, solutions de paiement numérique et plateformes financières.", en: "Banking, insurance, digital payment solutions, and financial platforms." },
  },
  {
    title: { fr: "Jeux et plateformes transactionnelles", en: "Gaming & Transactional Platforms" },
    description: { fr: "Systèmes transactionnels, applications à fort volume et parcours utilisateurs numériques.", en: "Transactional systems, high-volume applications, and digital user journeys." },
  },
  {
    title: { fr: "Hôtellerie et hospitalité", en: "Hospitality" },
    description: { fr: "Audit technique et évaluation de systèmes logiciels dans le contexte de groupes hôteliers internationaux.", en: "Technical audits and software system assessments in the context of international hospitality groups." },
  },
  {
    title: { fr: "Construction, BTP et ingénierie", en: "Construction & Civil Engineering" },
    description: { fr: "Intelligence artificielle appliquée aux connaissances métier, capitalisation des retours d’expérience et exploitation de bases documentaires complexes.", en: "Applied artificial intelligence for business knowledge management, lessons learned, and large-scale document repositories." },
  },
  {
    title: { fr: "Services publics et institutions", en: "Public Services & Institutions" },
    description: { fr: "Justice, administration et systèmes d’information institutionnels.", en: "Justice, public administration, and institutional information systems." },
  },
  {
    title: { fr: "Éducation et formation", en: "Education & Training" },
    description: { fr: "Technologies éducatives, apprentissage numérique, formation technique et mentoring.", en: "Educational technologies, digital learning, technical training, and mentoring." },
  },
  {
    title: { fr: "Industrie, IoT et systèmes embarqués", en: "Industry, IoT & Embedded Systems" },
    description: { fr: "Objets connectés, robotique, domotique et intégration de systèmes.", en: "Connected devices, robotics, home automation, and systems integration." },
  },
  {
    title: { fr: "Santé et impact social", en: "Healthcare & Social Impact" },
    description: { fr: "Sensibilisation, santé numérique et initiatives open source à impact social.", en: "Awareness initiatives, digital health, and socially driven open-source projects." },
  },
];

const experiences: Experience[] = [
  {
    name: "Carbon IT",
    role: { fr: "Architecte logiciel & IA / AI Engineer", en: "Software & AI Architect / AI Engineer" },
    period: { fr: "2026 – Présent", en: "2026 – Present" },
    focus: { fr: "Conseil, architecture, ingénierie IA et industrialisation des pratiques de développement", en: "Consulting, architecture, AI engineering, and software engineering industrialization" },
  },
  {
    name: "Bouygues Construction",
    role: { fr: "AI Engineer", en: "AI Engineer" },
    period: { fr: "2026", en: "2026" },
    focus: { fr: "Architecture, implémentation et industrialisation de solutions IA, RAG, AWS Bedrock et gestion des connaissances", en: "AI architecture, implementation and industrialization, RAG, AWS Bedrock, and knowledge management" },
  },
  {
    name: "Accor",
    role: { fr: "Consultant IT", en: "IT Consultant" },
    period: { fr: "2026", en: "2026" },
    focus: { fr: "Audit technique et architectural, amélioration de la vélocité d’ingénierie et du delivery logiciel", en: "Technical and architectural auditing, engineering velocity, and software delivery improvement" },
  },
  {
    name: "FDJ United",
    role: { fr: "Software Engineer", en: "Software Engineer" },
    period: { fr: "2025 – 2026", en: "2025 – 2026" },
    focus: { fr: "Ingénierie logicielle et plateformes transactionnelles", en: "Software engineering and transactional platforms" },
  },
  {
    name: "Société Générale",
    role: { fr: "Lead technique & ingénieur IA générative", en: "Tech Lead & Generative AI Engineer" },
    period: { fr: "2024 – 2025", en: "2024 – 2025" },
    focus: { fr: "Banque, leadership technique et IA générative", en: "Banking, technical leadership, and generative AI" },
  },
  {
    name: "SCIAM",
    project: { fr: "Projet interne", en: "Internal Project" },
    role: { fr: "Architecte logiciel & ingénieur IA générative", en: "Software Architect & Generative AI Engineer" },
    period: { fr: "2023 – 2024", en: "2023 – 2024" },
    focus: { fr: "Architecture et expérimentation autour de l’IA", en: "Architecture and AI experimentation" },
  },
  {
    name: "BNP Paribas",
    role: { fr: "Lead technique", en: "Tech Lead" },
    period: { fr: "2023 – 2024", en: "2023 – 2024" },
    focus: { fr: "Ingénierie logicielle et systèmes bancaires", en: "Software engineering and banking systems" },
  },
  {
    name: "INETUM",
    role: { fr: "Lead technique", en: "Tech Lead" },
    period: { fr: "2021 – 2023", en: "2021 – 2023" },
    focus: { fr: "Services publics et systèmes institutionnels", en: "Public services and institutional systems" },
  },
  {
    name: "WAPICASH",
    role: { fr: "Référent technique", en: "Technical Lead" },
    period: { fr: "2020 – 2021", en: "2020 – 2021" },
    focus: { fr: "Fintech et solutions de paiement", en: "Fintech and payment solutions" },
  },
  {
    name: "WAPICASH",
    role: { fr: "CTO", en: "Chief Technology Officer (CTO)" },
    period: { fr: "2018 – 2020", en: "2018 – 2020" },
    focus: { fr: "Direction technique et architecture logicielle", en: "Technology leadership and software architecture" },
  },
  {
    name: "FONGWAMA",
    role: { fr: "Développeur & chef de projet technique", en: "Software Developer & Technical Project Lead" },
    period: { fr: "2016 – 2020", en: "2016 – 2020" },
    focus: { fr: "Développement logiciel et gestion de projets", en: "Software development and project management" },
  },
  {
    name: "YEKOLAB",
    role: { fr: "Lead développeur & responsable de la formation technique", en: "Lead Developer & Head of Technical Training" },
    period: { fr: "2016 – 2018", en: "2016 – 2018" },
    focus: { fr: "Développement, formation et mentoring", en: "Software development, training, and mentoring" },
  },
  {
    name: "NET-TECHNOLOGY",
    role: { fr: "Développeur web & mobile senior", en: "Senior Web & Mobile Developer" },
    period: { fr: "2015 – 2017", en: "2015 – 2017" },
    focus: { fr: "Ingénierie web et mobile", en: "Web and mobile engineering" },
  },
];

const missionTypes: L[] = [
  { fr: "Conseil et architecture logicielle", en: "Technology consulting and software architecture" },
  { fr: "Architecture de solutions IA", en: "AI solution architecture" },
  { fr: "Développement Java, Spring et fullstack", en: "Java, Spring, and full-stack development" },
  { fr: "Ingénierie IA et intégration de modèles de langage", en: "AI engineering and LLM integration" },
  { fr: "Conception et développement de systèmes RAG", en: "RAG system design and implementation" },
  { fr: "Développement et orchestration d’agents IA", en: "AI agent development and orchestration" },
  { fr: "Conception de POC et expérimentation technologique", en: "Proof-of-concept development and technology experimentation" },
  { fr: "Audit technique et évaluation de solutions", en: "Technical audits and solution assessments" },
  { fr: "Modernisation des systèmes legacy", en: "Legacy system modernization" },
  { fr: "Industrialisation des solutions IA", en: "AI solution industrialization" },
  { fr: "Structuration des pratiques d’ingénierie augmentées par l’IA", en: "AI-augmented software engineering practices" },
  { fr: "Gouvernance et industrialisation des agents de code", en: "Coding agent governance and industrialization" },
  { fr: "Leadership technique et accompagnement des équipes", en: "Technical leadership and team enablement" },
  { fr: "Formation et transfert de compétences", en: "Training and knowledge transfer" },
];

const trainingActivities: L[] = [
  { fr: "Formation de développeurs et de formateurs", en: "Developer training and train-the-trainer programs" },
  { fr: "Mentoring et accompagnement technique", en: "Technical mentoring and coaching" },
  { fr: "Conférences et interventions dans les communautés technologiques", en: "Conference speaking and technology community events" },
  { fr: "Animation de communautés Java, notamment le Congo JUG", en: "Java community involvement, particularly Congo JUG" },
  { fr: "Publication d’articles techniques", en: "Technical articles and publications" },
  { fr: "Formation autour de Java, de Spring et de l’intelligence artificielle", en: "Java, Spring, and artificial intelligence training" },
  { fr: "Transmission de pratiques d’architecture et d’ingénierie logicielle", en: "Sharing software architecture and engineering practices" },
  { fr: "Robotique, IoT et domotique", en: "Robotics, IoT, and home automation" },
  { fr: "Relecture technique d’ouvrages spécialisés", en: "Technical book reviewing" },
];

const aiefFocus: L[] = [
  { fr: "Architecture indépendante des agents et des technologies", en: "Agent-agnostic and technology-agnostic architecture" },
  { fr: "Gestion du contexte et des connaissances d’ingénierie", en: "Engineering knowledge and context management" },
  { fr: "Orchestration déterministe des workflows", en: "Deterministic workflow orchestration" },
  { fr: "Gouvernance de l’autonomie selon les risques", en: "Risk-based autonomy governance" },
  { fr: "Contrôles et validations intermédiaires", en: "Engineering controls and validation gates" },
  { fr: "Traçabilité et reproductibilité des exécutions", en: "Execution traceability and reproducibility" },
];

const contributions: { title: string; description: L; href?: string }[] = [
  {
    title: "Spring AI",
    description: {
      fr: "Contribution au projet Spring AI, dans le prolongement de mon engagement dans l’écosystème Java et Spring et de mes travaux sur l’intégration de l’intelligence artificielle dans les applications d’entreprise.",
      en: "Contributor to the Spring AI project, extending my involvement in the Java and Spring ecosystem and my work on integrating artificial intelligence into enterprise applications.",
    },
    href: "https://github.com/spring-projects/spring-ai",
  },
  {
    title: "Toon4j",
    description: {
      fr: "Création de Toon4j, une bibliothèque Java consacrée à la représentation compacte des données structurées pour les usages associés aux modèles de langage.",
      en: "Creator of Toon4j, a Java library designed for the compact representation of structured data in large language model applications.",
    },
  },
  {
    title: "EduPalu & DensiPara",
    description: {
      fr: "Participation à des initiatives open source associant technologies numériques, éducation, sensibilisation au paludisme et impact social dans le domaine de la santé.",
      en: "Participation in open-source initiatives combining digital technologies, education, malaria awareness, and social impact in healthcare.",
    },
  },
];

// ─── Small helpers ───────────────────────────────────────────────────────────

function SectionHeading({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="space-y-4">
      <h2 className="font-heading text-3xl font-bold">{title}</h2>
      {intro ? <p className="max-w-2xl text-muted-foreground">{intro}</p> : null}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === "fr" ? "fr" : "en";
  const fr = locale === "fr";
  const tx = (v: L) => v[locale];

  return (
    <main className="py-16 md:py-24">
      <Container className="space-y-24">

        {/* 1. IDENTITÉ PROFESSIONNELLE */}
        <section className="grid gap-12 md:grid-cols-2 md:items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="font-heading text-4xl font-bold leading-tight sm:text-6xl">
                {fr ? "À propos de Ricken Bazolo" : "About Ricken Bazolo"}
              </h1>
              <p className="text-xl font-medium text-accent">
                {fr ? "Architecte logiciel & IA · AI Engineer" : "Software & AI Architect · AI Engineer"}
              </p>
              <p className="text-base italic text-muted-foreground">
                {fr
                  ? "Consultant IT · Technologue Java senior · Entrepreneur Tech"
                  : "IT Consultant · Senior Java Technologist · Tech Entrepreneur"}
              </p>
            </div>

            <div className="prose prose-lg dark:prose-invert text-muted-foreground">
              {fr ? (
                <>
                  <p>Je suis Ricken Bazolo, <strong className="text-foreground">architecte logiciel et IA, AI Engineer</strong>, consultant IT et technologue Java senior. Depuis plus de dix ans, j’accompagne les organisations dans la conception, la modernisation et l’industrialisation de leurs systèmes logiciels et IA, dans la banque, la fintech, l’hôtellerie, la construction et les services publics.</p>
                  <p>Je reste <strong className="text-foreground">proche du code et de l’implémentation</strong> : expérimentation, développement, intégration, évaluation et déploiement de solutions opérationnelles (LLM, RAG, agents IA). Mes travaux portent aussi sur l’<strong className="text-foreground">industrialisation des agents de code</strong> et la gouvernance du développement assisté par l’IA, avec le projet open source AIEF.</p>
                  <p>Auteur de <em>Ultimate Java Design Patterns</em>, formateur, conférencier, co-organisateur du Congo JUG et contributeur open source, je suis aussi le fondateur de <strong className="text-foreground">Gad Digital</strong>, entreprise spécialisée en ingénierie logicielle et IA appliquée.</p>
                </>
              ) : (
                <>
                  <p>I am Ricken Bazolo, a <strong className="text-foreground">software and AI architect, AI engineer</strong>, IT consultant, and senior Java technologist. For more than a decade, I have helped organizations design, modernize, and industrialize their software and AI systems across banking, fintech, hospitality, construction, and public services.</p>
                  <p>I stay <strong className="text-foreground">close to code and implementation</strong>: experimentation, development, integration, evaluation, and deployment of operational solutions (LLMs, RAG, AI agents). My work also explores the <strong className="text-foreground">industrialization of coding agents</strong> and the governance of AI-assisted development, through the open-source project AIEF.</p>
                  <p>Author of <em>Ultimate Java Design Patterns</em>, trainer, conference speaker, Congo JUG co-organizer, and open-source contributor, I am also the founder of <strong className="text-foreground">Gad Digital</strong>, a company specializing in software engineering and applied AI.</p>
                </>
              )}
            </div>

            <div className="flex flex-wrap gap-3">
              {heroSocials.map(({ name, href, icon: Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={name}
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card transition hover:-translate-y-1 hover:border-accent hover:text-accent"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div className="relative aspect-square overflow-hidden rounded-3xl border border-border/80 shadow-2xl">
            <img
              src="/avatar.jpeg"
              alt="Ricken Bazolo"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
          </div>
        </section>

        {/* 2. CONSULTANT IT, ARCHITECTE ET INGÉNIEUR IA */}
        <section className="rounded-3xl border border-border/70 bg-card/50 p-8 md:p-16">
          <div className="mx-auto max-w-3xl space-y-6 text-center">
            <h2 className="font-heading text-3xl font-bold md:text-4xl">
              {fr ? "Ricken Bazolo, consultant IT, architecte et ingénieur IA" : "Ricken Bazolo, IT Consultant, Architect and AI Engineer"}
            </h2>
            {fr ? (
              <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
                <p>J’accompagne les organisations <strong className="text-foreground">de l’analyse des besoins à l’industrialisation</strong> de leurs systèmes d’information, en combinant trois dimensions : l’<strong className="text-foreground">architecture</strong> pour maîtriser la complexité, l’<strong className="text-foreground">ingénierie</strong> pour transformer les décisions en solutions opérationnelles, et le <strong className="text-foreground">conseil</strong> pour aligner la technologie sur les objectifs métier.</p>
                <p>En IA, j’interviens de la conception à la mise en œuvre (LLM, RAG, architectures agentiques, sécurité, évaluation). Cette continuité entre architecture et implémentation me permet de privilégier des solutions <strong className="text-foreground">maintenables, sécurisées et évolutives</strong>.</p>
              </div>
            ) : (
              <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
                <p>I help organizations <strong className="text-foreground">from requirements analysis to industrialization</strong> of their information systems, combining three dimensions: <strong className="text-foreground">architecture</strong> to manage complexity, <strong className="text-foreground">engineering</strong> to turn decisions into operational solutions, and <strong className="text-foreground">consulting</strong> to align technology with business objectives.</p>
                <p>In AI, I work from design to implementation (LLMs, RAG, agentic architectures, security, evaluation). This continuity between architecture and implementation lets me favor <strong className="text-foreground">maintainable, secure, and scalable</strong> solutions.</p>
              </div>
            )}
          </div>
        </section>

        {/* 3. DOMAINES D'EXPERTISE */}
        <section className="space-y-12">
          <SectionHeading title={fr ? "Domaines d’expertise" : "Areas of Expertise"} />
          <div className="grid gap-6 md:grid-cols-2">
            {expertise.map((group) => (
              <div key={group.title.en} className="space-y-4 rounded-2xl border border-border/60 bg-card p-8 shadow-sm">
                <h3 className="font-heading text-xl font-bold">{tx(group.title)}</h3>
                <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-accent">
                  {group.items.map((item) => (
                    <li key={item.en}>{tx(item)}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 4. SECTEURS D'INTERVENTION */}
        <section className="space-y-12">
          <SectionHeading
            title={fr ? "Secteurs d’intervention" : "Industry Experience"}
            intro={
              fr
                ? "Mon expérience couvre plusieurs secteurs où les enjeux de fiabilité, de sécurité, de performance et de maintenabilité sont essentiels."
                : "My experience covers several sectors where reliability, security, performance and maintainability are essential."
            }
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {sectors.map((sector) => (
              <div key={sector.title.en} className="space-y-2 rounded-2xl border border-border/60 bg-card p-6 shadow-sm">
                <h3 className="text-sm font-bold">{tx(sector.title)}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{tx(sector.description)}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. PARCOURS PROFESSIONNEL */}
        <section className="space-y-12">
          <SectionHeading
            title={fr ? "Parcours professionnel" : "Professional Experience"}
            intro={
              fr
                ? "Mon parcours associe des expériences en entreprise, des missions de conseil, des responsabilités de leadership technique et des interventions portant sur l’architecture, l’ingénierie logicielle et l’intelligence artificielle."
                : "My professional journey combines corporate experience, consulting engagements, technical leadership responsibilities, and work across software architecture, software engineering, and artificial intelligence."
            }
          />
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="py-4 pr-4 font-semibold text-foreground">{fr ? "Période" : "Period"}</th>
                  <th className="py-4 pr-4 font-semibold text-foreground">{fr ? "Organisation" : "Organization"}</th>
                  <th className="py-4 pr-4 font-semibold text-foreground">{fr ? "Rôle" : "Role"}</th>
                  <th className="py-4 font-semibold text-foreground">{fr ? "Domaines d’intervention" : "Areas of Focus"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {experiences.map((item) => (
                  <tr key={item.name + item.period.en + item.role.en} className="align-top transition-colors hover:bg-card/30">
                    <td className="whitespace-nowrap py-4 pr-4 text-muted-foreground">{tx(item.period)}</td>
                    <td className="py-4 pr-4 font-medium text-foreground">{item.name}{item.project ? ` — ${tx(item.project)}` : ""}</td>
                    <td className="py-4 pr-4 text-muted-foreground">{tx(item.role)}</td>
                    <td className="py-4 text-xs leading-relaxed text-muted-foreground">{tx(item.focus)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 7. TYPES DE MISSIONS */}
        <section className="grid gap-12 lg:grid-cols-[1fr_2fr]">
          <div className="space-y-6">
            <h2 className="font-heading text-3xl font-bold">
              {fr ? "Types de missions" : "Consulting Services"}
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              {fr
                ? "Mes interventions couvrent l’ensemble du cycle de vie des systèmes logiciels et IA, depuis leur conception jusqu’à leur mise en production et leur évolution."
                : "My engagements cover the entire lifecycle of software and AI systems, from design to production deployment and continuous evolution."}
            </p>
          </div>
          <div className="flex flex-wrap content-start gap-3">
            {missionTypes.map((type) => (
              <div key={type.en} className="rounded-full border border-border/80 bg-card px-5 py-2.5 text-sm font-medium shadow-sm transition hover:border-accent/40">
                {tx(type)}
              </div>
            ))}
          </div>
        </section>

        {/* 8. RECHERCHE ET INNOVATION */}
        <section className="rounded-3xl border border-border/70 bg-accent/5 p-8 md:p-16">
          <div className="mx-auto max-w-3xl space-y-6">
            <h2 className="font-heading text-3xl font-bold">
              {fr ? "Recherche et innovation en ingénierie logicielle" : "Software Engineering Research & Innovation"}
            </h2>
            {fr ? (
              <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
                <p>Mes travaux de recherche et d’expérimentation portent sur la transformation des pratiques d’ingénierie logicielle à l’ère des agents d’intelligence artificielle.</p>
                <p>Je m’intéresse particulièrement à la manière dont les organisations peuvent intégrer les agents de code dans leurs processus de développement sans perdre la maîtrise de leur architecture, de leurs standards, de leurs décisions techniques et de la qualité des logiciels produits.</p>
                <p>Cette démarche associe réflexion architecturale, expérimentation, développement d’outils et formalisation de pratiques d’ingénierie. Elle se traduit notamment par la conception de l’AI Engineering Factory (AIEF), un projet open source consacré à l’exécution gouvernée des workflows d’ingénierie logicielle par des agents de code.</p>
                <p>Mes principaux axes de travail sont la gouvernance des agents, les harnais d’ingénierie, la gestion du contexte, la maîtrise de l’autonomie, la traçabilité, la reproductibilité et l’évaluation des livrables générés.</p>
              </div>
            ) : (
              <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
                <p>My research and experimental work focus on the transformation of software engineering practices in the age of AI agents.</p>
                <p>I am particularly interested in how organizations can integrate coding agents into their development processes while retaining control over software architecture, engineering standards, technical decisions, and the quality of delivered software.</p>
                <p>This approach combines architectural thinking, experimentation, tooling development, and the formalization of engineering practices. One of its outcomes is AI Engineering Factory (AIEF), an open-source project dedicated to the governed execution of software engineering workflows by coding agents.</p>
                <p>My main areas of investigation include agent governance, engineering harnesses, context management, controlled autonomy, traceability, reproducibility, and the evaluation of agent-generated deliverables.</p>
              </div>
            )}
          </div>
        </section>

        {/* 9. OPEN SOURCE & CONTRIBUTIONS */}
        <section className="space-y-12">
          <SectionHeading title={fr ? "Open source & contributions" : "Open Source & Contributions"} />

          {/* AIEF — en première position */}
          <article className="space-y-6 rounded-3xl border border-accent/40 bg-card p-8 shadow-sm md:p-12">
            <header className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="font-heading text-2xl font-bold md:text-3xl">AI Engineering Factory (AIEF)</h3>
                <span className="rounded-full border border-accent/50 px-3 py-1 text-xs font-semibold text-accent">Alpha</span>
              </div>
              <p className="text-sm font-medium text-muted-foreground">
                {fr ? "Créateur et mainteneur" : "Creator and Maintainer"}
              </p>
            </header>

            <div className="grid gap-8 md:grid-cols-2">
              <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
                {fr ? (
                  <>
                    <p>AI Engineering Factory est un runtime d’ingénierie et une couche de gouvernance indépendants des agents de code, conçus pour transformer l’intention du développeur en workflows d’ingénierie logicielle contextualisés, structurés, gouvernés et traçables.</p>
                    <p>AIEF définit un cadre d’exécution commun permettant aux organisations de formaliser leurs standards, leurs pratiques, leur contexte projet, leurs règles d’autonomie et leurs mécanismes de validation indépendamment de l’agent utilisé.</p>
                    <p>Le projet ne cherche pas à remplacer les agents tels que Claude Code ou Codex, mais à définir le système d’ingénierie dans lequel ils interviennent.</p>
                  </>
                ) : (
                  <>
                    <p>AI Engineering Factory is an agent-independent engineering runtime and governance layer designed to transform developer intent into contextualized, structured, governed, and traceable software engineering workflows.</p>
                    <p>AIEF provides a common execution framework that enables organizations to formalize their engineering standards, practices, project context, autonomy policies, and validation mechanisms independently of the coding agent performing the work.</p>
                    <p>Rather than replacing coding agents such as Claude Code or Codex, AIEF defines the engineering system within which they operate.</p>
                  </>
                )}
              </div>
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-foreground">{fr ? "Principaux axes" : "Core Focus Areas"}</h4>
                <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-accent">
                  {aiefFocus.map((item) => (
                    <li key={item.en}>{tx(item)}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border/60 pt-6">
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">{fr ? "Statut :" : "Status:"}</span>{" "}
                {fr ? "projet open source en phase alpha, sous licence MIT." : "open-source project in alpha, released under the MIT license."}
              </p>
              <Link
                href="https://github.com/ricken07/ai-engineering-factory"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent/90"
              >
                <GitHubIcon className="h-4 w-4" />
                {fr ? "Voir le projet sur GitHub" : "View project on GitHub"}
              </Link>
            </div>
          </article>

          <div className="grid gap-6 md:grid-cols-3">
            {contributions.map((contribution) => (
              <div key={contribution.title} className="space-y-4 rounded-2xl border border-border/60 bg-card p-8 shadow-sm">
                <h3 className="font-heading text-xl font-bold">{contribution.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{tx(contribution.description)}</p>
                {contribution.href ? (
                  <Link
                    href={contribution.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block text-sm font-semibold text-accent hover:underline"
                  >
                    {fr ? "Voir le projet →" : "View project →"}
                  </Link>
                ) : null}
              </div>
            ))}
          </div>
        </section>

        {/* 10. ENTREPRENEURIAT — GAD DIGITAL */}
        <section className="space-y-8">
          <div className="mx-auto max-w-3xl space-y-4 text-center">
            <div className="relative mx-auto h-40 w-40 overflow-hidden">
              <Image
                src="/logo_gd_a.png"
                alt="Gad Digital Logo"
                fill
                className="object-contain"
              />
            </div>
            <h2 className="font-heading text-3xl font-bold">
              {fr ? "Entrepreneuriat — Gad Digital" : "Entrepreneurship — Gad Digital"}
            </h2>
            <p className="text-sm font-medium text-accent">
              {fr ? "Depuis 2022 · Fondateur & architecte logiciel" : "Since 2022 · Founder & Software Architect"}
            </p>
            <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
              {fr ? (
                <>
                  <p>En parallèle de mon activité de consultant, je développe Gad Digital, une entreprise technologique que j’ai fondée pour accompagner les organisations dans la conception, le développement et l’intégration de solutions numériques.</p>
                  <p>Nos activités couvrent l’ingénierie logicielle, l’architecture, l’intelligence artificielle appliquée, la transformation digitale et le développement de produits numériques.</p>
                  <p>À travers Gad Digital, je participe également à la conception de solutions répondant à des enjeux concrets dans les domaines de l’éducation, du paiement numérique, de la restauration et de l’intelligence opérationnelle, notamment sur les marchés africains et européens.</p>
                  <p>Cette activité constitue également un espace d’expérimentation et d’application de nouvelles approches d’ingénierie logicielle et d’intelligence artificielle.</p>
                </>
              ) : (
                <>
                  <p>Alongside my consulting activities, I am developing Gad Digital, a technology company I founded to help organizations design, develop, and integrate digital solutions.</p>
                  <p>Our activities cover software engineering, architecture, applied artificial intelligence, digital transformation, and digital product development.</p>
                  <p>Through Gad Digital, I also contribute to the design of solutions addressing practical challenges in education, digital payments, the restaurant industry, and operational intelligence, particularly across African and European markets.</p>
                  <p>This entrepreneurial activity also provides an environment for experimenting with and applying new approaches to software engineering and artificial intelligence.</p>
                </>
              )}
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                href={`/${locale}/gad-digital`}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-8 py-3.5 font-semibold text-white transition hover:bg-accent/90"
              >
                {fr ? "Découvrir Gad Digital" : "Discover Gad Digital"}
              </Link>
              <Link
                href="https://gaddigital.io"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border px-8 py-3.5 font-semibold transition hover:border-accent hover:text-accent"
              >
                gaddigital.io
              </Link>
            </div>
          </div>
        </section>

        {/* 11. FORMATION & TRANSMISSION */}
        <section className="relative overflow-hidden rounded-3xl border border-border/70 bg-accent/5 p-8 md:p-16">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="space-y-6">
              <h2 className="font-heading text-3xl font-bold">
                {fr ? "Formation & transmission" : "Training & Knowledge Sharing"}
              </h2>
              <p className="text-lg leading-relaxed text-muted-foreground">
                {fr
                  ? "La transmission des connaissances occupe une place essentielle dans mon parcours. J’accompagne les développeurs, les équipes techniques, les formateurs et les jeunes talents dans leur montée en compétences autour de l’ingénierie logicielle et des technologies émergentes."
                  : "Knowledge sharing is an essential part of my professional journey. I help developers, engineering teams, trainers, and emerging talent develop their skills in software engineering and emerging technologies."}
              </p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {trainingActivities.map((item) => (
                <li key={item.en} className="rounded-xl border border-border/40 bg-background/50 p-4 text-sm font-medium">
                  {tx(item)}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 12. PUBLICATIONS & OUVRAGES */}
        <section className="space-y-12">
          <SectionHeading title={fr ? "Publications & ouvrages" : "Publications & Books"} />

          <div className="overflow-hidden rounded-3xl bg-[#1a1d2e] text-white">
            <div className="grid gap-8 md:grid-cols-2">
              <div className="flex flex-col justify-center p-8 md:p-16">
                <h3 className="mb-2 font-heading text-3xl font-bold md:text-4xl">
                  Ultimate Java Design Patterns
                </h3>
                <p className="mb-6 text-sm font-medium text-slate-400">
                  {fr ? "Auteur — Orange AVA" : "Author — Orange AVA"}
                </p>
                <div className="mb-8 space-y-4 text-slate-300">
                  <p>
                    {fr
                      ? "Auteur de Ultimate Java Design Patterns, un ouvrage consacré aux design patterns Java, à la conception logicielle et aux bonnes pratiques d’ingénierie."
                      : "Author of Ultimate Java Design Patterns, a book dedicated to Java design patterns, software design, and software engineering best practices."}
                  </p>
                  <p>
                    {fr
                      ? "Ce livre s’inscrit dans ma démarche de transmission des connaissances et de promotion d’une ingénierie logicielle structurée, maintenable et évolutive."
                      : "The book reflects my commitment to knowledge sharing and the promotion of structured, maintainable, and evolvable software engineering practices."}
                  </p>
                </div>
                <Link
                  href="https://orangeava.com/products/ultimate-java-design-patterns"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-8 py-3.5 font-semibold text-[#1a1d2e] transition hover:bg-slate-100"
                >
                  {fr ? "Voir le livre" : "View the book"}
                </Link>
              </div>
              <div className="flex min-h-[400px] items-center justify-center bg-accent/10 p-12">
                <div className="relative aspect-[3/4] w-64 rotate-2 rounded-lg shadow-2xl">
                  <Image
                    src="/book_cover_a.png"
                    alt="Ultimate Java Design Patterns Cover"
                    fill
                    className="rounded-lg object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-3 rounded-2xl border border-border/60 bg-card p-8 shadow-sm">
              <h3 className="font-heading text-xl font-bold">Spring AI in Action</h3>
              <p className="text-sm font-medium text-accent">Technical Reviewer — Manning Publications</p>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {fr
                  ? "Participation à la relecture technique de l’ouvrage Spring AI in Action, dans le prolongement de mes contributions à l’écosystème Java, Spring et intelligence artificielle."
                  : "Technical reviewer for Spring AI in Action, extending my contributions to the Java, Spring, and artificial intelligence ecosystems."}
              </p>
            </div>
            <div className="space-y-3 rounded-2xl border border-border/60 bg-card p-8 shadow-sm">
              <h3 className="font-heading text-xl font-bold">
                {fr ? "Articles techniques et publications" : "Technical Articles & Publications"}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {fr
                  ? "Je publie régulièrement des contenus consacrés à l’architecture logicielle, à Java, à Spring, à l’intelligence artificielle appliquée, à la modernisation des systèmes legacy et à l’évolution des pratiques d’ingénierie logicielle. Ces publications explorent également les enjeux liés à l’ingénierie agentique, à la gouvernance des agents de code et à l’industrialisation du développement logiciel assisté par l’IA."
                  : "I regularly publish articles on software architecture, Java, Spring, applied artificial intelligence, legacy system modernization, and the evolution of software engineering practices. My publications also explore agentic software engineering, coding agent governance, and the industrialization of AI-assisted software development."}
              </p>
              <Link href={`/${locale}/blog`} className="inline-block text-sm font-semibold text-accent hover:underline">
                {fr ? "Lire le blog →" : "Read the blog →"}
              </Link>
            </div>
          </div>
        </section>

      </Container>
    </main>
  );
}

// ─── SVG Icons ────────────────────────────────────────────────────────────────

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <path
        fill="currentColor"
        d="M12 .5C5.65.5.5 5.65.5 12.02c0 5.11 3.29 9.45 7.86 10.98.58.12.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.53-1.35-1.29-1.71-1.29-1.71-1.06-.73.08-.72.08-.72 1.17.08 1.78 1.2 1.78 1.2 1.04 1.79 2.74 1.27 3.41.97.1-.76.41-1.27.75-1.56-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.29 1.2-3.1-.12-.3-.52-1.51.11-3.15 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.64.23 2.85.11 3.15.75.82 1.19 1.85 1.19 3.1 0 4.42-2.68 5.39-5.24 5.67.42.36.8 1.08.8 2.18 0 1.57-.01 2.83-.01 3.22 0 .31.21.68.8.56A10.53 10.53 0 0 0 23.5 12C23.5 5.65 18.36.5 12 .5Z"
      />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <path
        fill="currentColor"
        d="M20.45 20.45h-3.56v-5.37c0-1.28-.02-2.92-1.78-2.92-1.78 0-2.05 1.39-2.05 2.83v5.46H9.5V9h3.42v1.56h.05c.48-.9 1.66-1.85 3.42-1.85 3.65 0 4.33 2.4 4.33 5.52v6.22ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM7.12 20.45H3.56V9h3.56v11.45ZM21.88 0H2.12C.95 0 0 .95 0 2.12v19.76C0 23.05.95 24 2.12 24h19.76c1.17 0 2.12-.95 2.12-2.12V2.12C24 .95 23.05 0 21.88 0Z"
      />
    </svg>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <path
        fill="currentColor"
        d="m3 3 7.78 9.28L3.22 21h3.3l6.07-6.9L17.8 21h3l-7.13-8.46L21 3h-3.3l-5.64 6.41L8.2 3H3Z"
      />
    </svg>
  );
}

function BlueskyIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <path
        fill="currentColor"
        d="M12 10.9c-2.4-2.35-5.44-4.3-7.28-4.9-.73-.24-1.37.44-1.28 1.2.38 3.19 1.96 5.13 3.45 6.15-1.8.73-3.25 2.13-2.47 3.96.6 1.4 2.4 1.61 3.82.44 1.15-.95 2.28-2.87 3.76-4.73 1.48 1.86 2.61 3.78 3.76 4.73 1.42 1.17 3.22.96 3.82-.44.78-1.83-.67-3.23-2.47-3.96 1.49-1.02 3.07-2.96 3.45-6.15.09-.76-.55-1.44-1.28-1.2-1.84.6-4.88 2.55-7.28 4.9Z"
      />
    </svg>
  );
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <path
        fill="currentColor"
        d="M22.54 6.42c-.26-.98-1.02-1.75-2-2.02C18.92 4 12 4 12 4s-6.92 0-8.54.4c-.98.27-1.74 1.04-2 2.02C1 8.04 1 12 1 12s0 3.96.46 5.58c.26.98 1.02 1.75 2 2.02C5.08 20 12 20 12 20s6.92 0 8.54-.4c.98-.27 1.74-1.04 2-2.02.46-1.62.46-5.58.46-5.58s0-3.96-.46-5.58ZM9.75 15.02V8.98L15.5 12l-5.75 3.02Z"
      />
    </svg>
  );
}

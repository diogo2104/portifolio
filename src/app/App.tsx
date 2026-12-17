import { useState, useEffect } from "react";
import {
  Github, Linkedin, Mail, Phone, MapPin, Menu, X, ChevronDown,
  Code2, Database, Server, Globe, Award, GraduationCap, Shield,
} from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";

import photoDiogo from "@/imports/file_000000006e18820e836fe2560f94e114.png";
import logoDePaulaSystems from "@/imports/file_0000000099f4820eae31a69e8b972f71.png";
import logoConstrusys from "@/imports/file_000000009f0c820e88b8d932cef9fe56.png";
import logoFoodSys from "@/imports/file_00000000e6f0820ebfcf81a24a12d190.png";
import logoHortifruti from "@/imports/file_00000000b46c820e9634c7ac299166e5.png";
import logoAgendaControl from "@/imports/file_0000000034b0820e8a0638332aac31b1.png";
import logoSalesys from "@/imports/file_000000009774820e930a0c80bf6ca0e9.png";
import logoMixSabores from "@/imports/image.png";

const navLinks = [
  { label: "Sobre", href: "#sobre" },
  { label: "Projetos", href: "#projetos" },
  { label: "Habilidades", href: "#habilidades" },
  { label: "Experiência", href: "#experiencia" },
  { label: "Contato", href: "#contato" },
];

type Project = {
  name: string;
  logo: string | null;
  desc: string;
  stack: string[];
  category: string;
  color: string;
  repository?: string;
};

const projects: Project[] = [
  {
    name: "DP Construsys",
    logo: logoConstrusys,
    desc: "Projeto de PDV e ERP para materiais de construção: vendas, caixa, estoque, clientes, fornecedores e relatórios.",
    stack: ["React", "TypeScript", "Java", "Spring Boot", "PostgreSQL"],
    category: "ERP / PDV",
    color: "#0c1a30",
  },
  {
    name: "DP FoodSys",
    logo: logoFoodSys,
    desc: "Sistema para lanchonetes, bares e restaurantes com PDV, comandas, cozinha, delivery, financeiro e marketing.",
    stack: ["React", "TypeScript", "Spring Boot", "PostgreSQL"],
    category: "Food & Beverage",
    color: "#1a0808",
  },
  {
    name: "DP Hortifruti",
    logo: logoHortifruti,
    desc: "PDV e ERP para hortifrutis e mercados com controle de peso, validade, perdas e relatórios gerenciais.",
    stack: ["React", "TypeScript", "Java", "SQLite", "PostgreSQL"],
    category: "ERP / PDV",
    color: "#071a0c",
  },
  {
    name: "DP AgendaControl",
    logo: logoAgendaControl,
    desc: "Plataforma de agendamentos com agenda online, clientes, profissionais, comissões, estoque e relatórios.",
    stack: ["React", "TypeScript", "Spring Boot", "PostgreSQL"],
    category: "Gestão",
    color: "#08101e",
  },
  {
    name: "DP Salesys",
    logo: logoSalesys,
    desc: "Sistema de vendas para varejo integrando PDV, ERP, estoque, crediário, catálogo digital e versão desktop.",
    stack: ["React", "TypeScript", "Tailwind CSS", "Java", "SQLite"],
    category: "ERP / PDV",
    color: "#081420",
  },
  {
    name: "Creperia Mix Sabores",
    repository: "https://github.com/diogo2104/sistem-creperia",
    logo: logoMixSabores,
    desc: "Protótipo de gestão comercial com telas de vendas, pedidos, estoque e relatórios; backend em desenvolvimento.",
    stack: ["React", "TypeScript", "Ruby on Rails", "PostgreSQL"],
    category: "Food & Beverage",
    color: "#140e04",
  },
  {
    name: "Portal Lagoinha",
    repository: "https://github.com/diogo2104/Site-PortalLagoinha",
    logo: null,
    desc: "Site de conteúdo regional, eventos e informações locais; área administrativa ainda demonstrativa.",
    stack: ["HTML", "CSS", "JavaScript"],
    category: "Web",
    color: "#08121e",
  },
  {
    name: "AgroGesys",
    logo: null,
    desc: "Gestão de propriedades rurais com rebanhos, pesagens, vacinações, reprodução, produção de leite e relatórios.",
    stack: ["Java", "Spring Boot", "React", "Expo", "SQLite", "PostgreSQL"],
    category: "Agronegócio",
    color: "#0a1408",
  },
  { name: "SecureTask API", logo: null, desc: "API REST de tarefas em Rust, com JWT e persistência PostgreSQL; validação de segurança em andamento.", stack: ["Rust","Axum","PostgreSQL","Docker"], category: "Backend", color: "#081420", repository: "https://github.com/diogo2104/securetask-rust-api" },
  { name: "ChocaFácil Mobile", logo: null, desc: "Aplicativo de acompanhamento de chocagens com armazenamento offline.", stack: ["React Native","Expo","SQLite","TypeScript"], category: "Mobile", color: "#081420", repository: "https://github.com/diogo2104/chocafacil-mobile" },
  { name: "Projeto Embras", logo: null, desc: "Aplicação de gerenciamento de publicidades desenvolvida como teste técnico.", stack: ["Angular","Rails","PostgreSQL","Docker"], category: "Web", color: "#081420", repository: "https://github.com/diogo2104/projeto-embras" },
  { name: "Sistema de Vendas React", logo: null, desc: "Interface de gestão comercial e backend PHP/MySQL em revisão.", stack: ["React","TypeScript","PHP","MySQL"], category: "ERP / PDV", color: "#081420", repository: "https://github.com/diogo2104/Sistemas-de-Vendas-React" },
];

const skills = [
  { category: "Front-end", icon: Globe, items: ["React", "Angular", "TypeScript", "JavaScript", "Tailwind CSS", "HTML/CSS"] },
  { category: "Back-end", icon: Server, items: ["Java", "Spring Boot", "Ruby on Rails", "Node.js", "Express", "Python", "Rust", "PHP"] },
  { category: "Mobile", icon: Globe, items: ["React Native", "Expo", "SQLite"] },
  { category: "Banco de Dados", icon: Database, items: ["PostgreSQL", "MySQL", "SQLite"] },
  { category: "Ferramentas", icon: Code2, items: ["Git", "GitHub", "Docker", "GitHub Actions", "Scrum", "Kanban", "Power BI"] },
  { category: "Cibersegurança", icon: Shield, items: ["Segurança Web", "OWASP Top 10", "Análise de Vulnerabilidades", "Redes", "Linux", "Em aprendizado"] },
];

const certifications = [
  { title: "Power BI", org: "Santander Open Academy", year: "2026" },
  { title: "JavaScript", org: "Udemy", year: "2024" },
  { title: "Introdução à Linguagem Python", org: "Anhanguera", year: "2024" },
  { title: "Análise de Dados com Python", org: "Anhanguera", year: "2024" },
];

const categories = ["Todos", "ERP / PDV", "Food & Beverage", "Gestão", "Web", "Agronegócio", "Backend", "Mobile"];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("sobre");
  const [scrolled, setScrolled] = useState(false);
  const [filter, setFilter] = useState("Todos");

  const filtered = filter === "Todos" ? projects : projects.filter((p) => p.category === filter);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      const ids = ["sobre", "projetos", "habilidades", "experiencia", "contato"];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom > 120) { setActiveSection(id); break; }
        }
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const closeMenu = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        document.getElementById("portfolio-menu-toggle")?.focus();
      }
    };
    document.addEventListener("keydown", closeMenu);
    return () => document.removeEventListener("keydown", closeMenu);
  }, [menuOpen]);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    document.getElementById(href.replace("#", ""))?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground" style={{ fontFamily: "'Nunito Sans', sans-serif" }}>
      {/* Subtle grid */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage: "linear-gradient(rgba(29,143,232,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(29,143,232,0.03) 1px,transparent 1px)",
          backgroundSize: "60px 60px",
          zIndex: 0,
        }}
      />

      <a href="#sobre" className="sr-only focus:not-sr-only focus:fixed focus:z-[100] focus:bg-white focus:text-black focus:p-3">Pular para o conteúdo</a>
      {/* ── NAV ── */}
      <nav aria-label="Navegação principal"
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? "rgba(6,16,30,0.96)" : "transparent",
          backdropFilter: scrolled ? "blur(14px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(29,143,232,0.14)" : "none",
        }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <ImageWithFallback src={logoDePaulaSystems} alt="De Paula Systems" className="w-8 h-8 sm:w-9 sm:h-9 object-contain flex-shrink-0" />
            <span className="font-bold text-base sm:text-lg tracking-wide text-foreground truncate" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
              Diogo Alessandro
            </span>
          </div>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-7">
            {navLinks.map((l) => (
              <button
                key={l.href}
                onClick={() => scrollTo(l.href)}
                className="text-sm font-semibold transition-colors duration-200"
                style={{ color: activeSection === l.href.replace("#", "") ? "#1d8fe8" : "#a8bfd6" }}
              >
                {l.label}
              </button>
            ))}
            <a
              href="https://github.com/diogo2104"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded text-sm font-semibold text-white hover:brightness-110 transition-all"
              style={{ background: "linear-gradient(135deg,#1d8fe8,#0ea5e9)" }}
            >
              <Github size={14} /> GitHub
            </a>
          </div>

          <button className="lg:hidden p-1 text-foreground" onClick={() => setMenuOpen(!menuOpen)} id="portfolio-menu-toggle" type="button" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen} aria-controls={menuOpen ? "portfolio-mobile-nav" : undefined}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div
            id="portfolio-mobile-nav" className="lg:hidden px-4 pb-5 pt-2 flex flex-col gap-1"
            style={{ background: "rgba(6,16,30,0.98)", borderBottom: "1px solid rgba(29,143,232,0.15)" }}
          >
            {navLinks.map((l) => (
              <button
                key={l.href}
                onClick={() => scrollTo(l.href)}
                className="text-left py-2.5 px-3 rounded-lg text-base font-medium transition-colors"
                style={{ color: activeSection === l.href.replace("#", "") ? "#1d8fe8" : "#a8bfd6" }}
              >
                {l.label}
              </button>
            ))}
            <a
              href="https://github.com/diogo2104"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center justify-center gap-2 py-2.5 rounded-lg font-semibold text-sm text-white"
              style={{ background: "linear-gradient(135deg,#1d8fe8,#0369a1)" }}
            >
              <Github size={15} /> Ver GitHub
            </a>
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <main>
      <section id="sobre" tabIndex={-1} className="relative min-h-screen flex items-center pt-16 sm:pt-20" style={{ zIndex: 1 }}>
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
          <div style={{ width: "min(700px, 100vw)", height: "min(700px, 100vw)", background: "radial-gradient(ellipse,rgba(29,143,232,0.1) 0%,transparent 70%)" }} />
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full">
          <div className="flex flex-col-reverse lg:grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Text */}
            <div className="flex flex-col gap-5 sm:gap-6 text-center lg:text-left items-center lg:items-start">
              <div
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase px-3 py-1.5 rounded-full"
                style={{ border: "1px solid rgba(29,143,232,0.4)", color: "#1d8fe8", background: "rgba(29,143,232,0.08)" }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                Full Stack Developer
              </div>

              <h1
                className="text-4xl sm:text-5xl xl:text-6xl font-bold leading-tight"
                style={{ fontFamily: "'Rajdhani', sans-serif", color: "#e8f0f8" }}
              >
                Diogo <span style={{ color: "#1d8fe8" }}>Alessandro</span> de Paula
              </h1>

              <p className="text-sm sm:text-base leading-relaxed max-w-lg" style={{ color: "#7a9ab5" }}>
                Desenvolvedor Full Stack com experiência em aplicações web e desktop para múltiplos segmentos.
                React, TypeScript, Java, Spring Boot e Ruby on Rails — do front-end ao banco de dados.
              </p>

              <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                <a
                  href="https://github.com/diogo2104"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded font-semibold text-sm text-white hover:brightness-110 transition-all"
                  style={{ background: "linear-gradient(135deg,#1d8fe8,#0369a1)" }}
                >
                  <Github size={15} /> Ver GitHub
                </a>
                <a
                  href="https://linkedin.com/in/diogo-alessandro-643575294"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded font-semibold text-sm hover:bg-secondary transition-all"
                  style={{ border: "1px solid rgba(29,143,232,0.35)", color: "#a8bfd6" }}
                >
                  <Linkedin size={15} /> LinkedIn
                </a>
                <button
                  onClick={() => scrollTo("#contato")}
                  className="flex items-center gap-2 px-5 py-2.5 rounded font-semibold text-sm hover:bg-secondary transition-all"
                  style={{ border: "1px solid rgba(29,143,232,0.2)", color: "#6b8aa8" }}
                >
                  <Mail size={15} /> Contato
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-4 sm:gap-6 justify-center lg:justify-start">
                <span className="flex items-center gap-1.5 text-xs sm:text-sm" style={{ color: "#6b8aa8" }}>
                  <MapPin size={13} style={{ color: "#1d8fe8" }} /> Lagoinha, SP
                </span>
                <span className="flex items-center gap-1.5 text-xs sm:text-sm" style={{ color: "#6b8aa8" }}>
                  <Phone size={13} style={{ color: "#1d8fe8" }} /> (12) 99679-2269
                </span>
              </div>

            </div>

            {/* Photo */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                <div
                  className="absolute inset-0 rounded-2xl"
                  style={{ background: "linear-gradient(135deg,rgba(29,143,232,0.45),rgba(14,165,233,0.15))", transform: "translate(8px,8px)", borderRadius: 20 }}
                />
                <div
                  className="relative overflow-hidden"
                  style={{ borderRadius: 18, border: "2px solid rgba(29,143,232,0.4)", width: "clamp(220px,60vw,290px)", height: "clamp(264px,72vw,348px)" }}
                >
                  <ImageWithFallback src={photoDiogo} alt="Diogo Alessandro de Paula" className="w-full h-full object-cover object-top" />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to top,rgba(6,16,30,0.45) 0%,transparent 55%)" }} />
                </div>

                <div
                  className="absolute -bottom-4 -left-5 sm:-bottom-5 sm:-left-8 px-3 sm:px-4 py-2 sm:py-3 rounded-xl"
                  style={{ background: "#0d1c30", border: "1px solid rgba(29,143,232,0.3)", boxShadow: "0 8px 32px rgba(0,0,0,0.4)" }}
                >
                  <div className="text-xs font-semibold" style={{ color: "#1d8fe8" }}>Projetos apresentados</div>
                  <div className="text-xl sm:text-2xl font-bold" style={{ fontFamily: "'Rajdhani', sans-serif", color: "#e8f0f8" }}>{projects.length}</div>
                </div>
                <div
                  className="absolute -top-4 -right-4 sm:-top-5 sm:-right-6 px-3 sm:px-4 py-2 sm:py-3 rounded-xl"
                  style={{ background: "#0d1c30", border: "1px solid rgba(29,143,232,0.3)", boxShadow: "0 8px 32px rgba(0,0,0,0.4)" }}
                >
                  <div className="text-xs font-semibold" style={{ color: "#1d8fe8" }}>Stack principal</div>
                  <div className="text-xs mt-0.5" style={{ color: "#a8bfd6" }}>React · Java · Rails</div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center mt-16 sm:mt-20">
            <button onClick={() => scrollTo("#projetos")} className="flex flex-col items-center gap-2 opacity-40 hover:opacity-70 transition-opacity">
              <span className="text-xs tracking-widest uppercase" style={{ color: "#6b8aa8" }}>Projetos</span>
              <ChevronDown size={18} style={{ color: "#1d8fe8" }} className="animate-bounce" />
            </button>
          </div>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projetos" className="py-20 sm:py-28 relative" style={{ zIndex: 1 }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SectionLabel label="Portfólio" />
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3" style={{ fontFamily: "'Rajdhani', sans-serif", color: "#e8f0f8" }}>
            Projetos e sistemas
          </h2>
          <p className="mb-8 sm:mb-10 max-w-xl text-sm sm:text-base" style={{ color: "#6b8aa8" }}>
            Projetos de software para diferentes segmentos, incluindo protótipos e soluções em desenvolvimento. Consulte os repositórios públicos para escopo e estado de validação.
          </p>

          {/* Filter chips — horizontal scroll on mobile */}
          <div className="flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                aria-pressed={filter === cat}
                className="flex-shrink-0 px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200"
                style={{
                  background: filter === cat ? "#1d8fe8" : "rgba(29,143,232,0.08)",
                  color: filter === cat ? "#fff" : "#6b8aa8",
                  border: filter === cat ? "1px solid #1d8fe8" : "1px solid rgba(29,143,232,0.2)",
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
            {filtered.map((proj) => (
              <ProjectCard key={proj.name} project={proj} />
            ))}
          </div>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section id="habilidades" className="py-20 sm:py-28 relative" style={{ zIndex: 1 }}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(180deg,transparent,rgba(29,143,232,0.04),transparent)" }} />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
          <SectionLabel label="Tecnologias" />
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-10 sm:mb-12" style={{ fontFamily: "'Rajdhani', sans-serif", color: "#e8f0f8" }}>
            Habilidades Técnicas
          </h2>

          {/* Cybersecurity highlight banner */}
          <div
            className="mb-8 sm:mb-10 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4"
            style={{ background: "linear-gradient(135deg,rgba(29,143,232,0.12),rgba(14,165,233,0.06))", border: "1px solid rgba(29,143,232,0.3)" }}
          >
            <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "rgba(29,143,232,0.2)" }}>
              <Shield size={22} style={{ color: "#1d8fe8" }} />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-base font-bold" style={{ fontFamily: "'Rajdhani', sans-serif", color: "#e8f0f8" }}>Cibersegurança</span>
                <span
                  className="text-xs font-semibold px-2 py-0.5 rounded-full animate-pulse"
                  style={{ background: "rgba(29,143,232,0.2)", color: "#7dd3fc", border: "1px solid rgba(29,143,232,0.4)" }}
                >
                  Em aprendizado
                </span>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: "#7a9ab5" }}>
                Estudando segurança de aplicações web, análise de vulnerabilidades, redes, fundamentos de Linux
                e boas práticas do OWASP Top 10. Complementando a visão Full Stack com uma camada de segurança
                no desenvolvimento de software.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-5">
            {skills.map((skill) => (
              <div
                key={skill.category}
                className="rounded-xl p-4 sm:p-5 transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  background: skill.category === "Cibersegurança" ? "rgba(29,143,232,0.07)" : "#0d1c30",
                  border: skill.category === "Cibersegurança" ? "1px solid rgba(29,143,232,0.35)" : "1px solid rgba(29,143,232,0.14)",
                }}
              >
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "rgba(29,143,232,0.15)" }}>
                    <skill.icon size={16} style={{ color: "#1d8fe8" }} />
                  </div>
                  <span className="font-bold text-sm sm:text-base" style={{ fontFamily: "'Rajdhani', sans-serif", color: "#e8f0f8" }}>
                    {skill.category}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {skill.items.map((item) => (
                    <span
                      key={item}
                      className="text-xs font-medium px-2 py-1 rounded-md"
                      style={{ background: "rgba(29,143,232,0.1)", color: "#7dd3fc", border: "1px solid rgba(29,143,232,0.18)" }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 sm:mt-8 rounded-xl p-4 sm:p-6" style={{ background: "#0d1c30", border: "1px solid rgba(29,143,232,0.14)" }}>
            <h3 className="text-lg sm:text-xl font-bold mb-4" style={{ fontFamily: "'Rajdhani', sans-serif", color: "#e8f0f8" }}>
              Habilidades Comportamentais
            </h3>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {["Resolução de problemas", "Organização", "Trabalho em equipe", "Proatividade", "Adaptabilidade", "Aprendizado contínuo", "Scrum", "Kanban"].map((s) => (
                <span key={s} className="text-xs sm:text-sm px-3 py-1.5 rounded-full font-medium" style={{ border: "1px solid rgba(29,143,232,0.2)", color: "#a8bfd6" }}>
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE ── */}
      <section id="experiencia" className="py-20 sm:py-28 relative" style={{ zIndex: 1 }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SectionLabel label="Trajetória" />
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-10 sm:mb-12" style={{ fontFamily: "'Rajdhani', sans-serif", color: "#e8f0f8" }}>
            Experiência & Formação
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10">
            {/* Experience */}
            <div>
              <h3 className="text-lg sm:text-xl font-bold mb-5 flex items-center gap-2" style={{ fontFamily: "'Rajdhani', sans-serif", color: "#1d8fe8" }}>
                <Server size={17} /> Experiência Profissional
              </h3>
              <div className="flex flex-col gap-4">
                <TimelineCard
                  title="Desenvolvedor de Software"
                  org="De Paula Systems"
                  period="Jan/2025 – Atual"
                  logo={logoDePaulaSystems}
                  items={[
                    "Desenvolvimento de sistemas PDV, ERP, agendamento e gestão agropecuária",
                    "Interfaces responsivas com React, TypeScript, Tailwind e Angular",
                    "Back-ends e APIs REST com Java/Spring Boot, Ruby on Rails e Node.js",
                    "Modelagem de bancos PostgreSQL, MySQL e SQLite",
                  ]}
                />
                <TimelineCard
                  title="Trabalhador Operacional"
                  org="Prefeitura Municipal de Lagoinha"
                  period="Mai/2024 – 2025"
                  logo={null}
                  items={[
                    "Serviços operacionais e apoio em obras",
                    "Organização do trânsito e ações da Defesa Civil",
                    "Desenvolvimento de disciplina e trabalho em equipe",
                  ]}
                />
              </div>
            </div>

            {/* Education & certs */}
            <div className="flex flex-col gap-7 sm:gap-8">
              <div>
                <h3 className="text-lg sm:text-xl font-bold mb-5 flex items-center gap-2" style={{ fontFamily: "'Rajdhani', sans-serif", color: "#1d8fe8" }}>
                  <GraduationCap size={17} /> Formação Acadêmica
                </h3>
                <div className="flex flex-col gap-3">
                  <EduCard title="Engenharia de Software" org="Faculdade Anhanguera de Taubaté" period="Conclusão: dez/2027" ongoing />
                  <EduCard title="Análise e Desenvolvimento de Sistemas" org="Faculdade Anhanguera de Taubaté" period="Concluído: jul/2025" ongoing={false} />
                  <EduCard title="Inglês" org="School Zamp English Practice" period="Em andamento desde jul/2025" ongoing />
                  <EduCard title="Cibersegurança" org="Estudos independentes" period="Em andamento" ongoing icon={Shield} />
                </div>
              </div>

              <div>
                <h3 className="text-lg sm:text-xl font-bold mb-4 flex items-center gap-2" style={{ fontFamily: "'Rajdhani', sans-serif", color: "#1d8fe8" }}>
                  <Award size={17} /> Certificações
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                  {certifications.map((cert) => (
                    <div key={cert.title} className="p-3 rounded-lg" style={{ background: "#0d1c30", border: "1px solid rgba(29,143,232,0.14)" }}>
                      <div className="text-sm font-semibold" style={{ color: "#dde6f0" }}>{cert.title}</div>
                      <div className="text-xs mt-0.5" style={{ color: "#6b8aa8" }}>{cert.org} · {cert.year}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contato" className="py-20 sm:py-28 relative" style={{ zIndex: 1 }}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(180deg,transparent,rgba(29,143,232,0.05),transparent)" }} />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center relative">
          <SectionLabel label="Contato" center />
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Rajdhani', sans-serif", color: "#e8f0f8" }}>
            Vamos Trabalhar Juntos?
          </h2>
          <p className="mb-10 text-sm sm:text-base max-w-lg mx-auto" style={{ color: "#6b8aa8" }}>
            Disponível para oportunidades de emprego, freela ou colaboração. Entre em contato!
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-8 sm:mb-10">
            {[
              { icon: Mail, label: "E-mail", value: "diogoalessandrop@gmail.com", href: "mailto:diogoalessandrop@gmail.com" },
              {
  icon: Phone,
  label: "Telefone",
  value: "(12) 99679-2269",
  href: "https://wa.me/5512996792269?text=Ol%C3%A1%2C%20Diogo!%20Encontrei%20seu%20contato%20pelo%20portf%C3%B3lio.",
},
              { icon: Linkedin, label: "LinkedIn", value: "Ver perfil", href: "https://linkedin.com/in/diogo-alessandro-643575294" },
            ].map((c) => (
              <a
                key={c.label}
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-3 p-4 sm:p-5 rounded-xl transition-all duration-200 hover:-translate-y-0.5"
                style={{ background: "#0d1c30", border: "1px solid rgba(29,143,232,0.2)" }}
              >
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center" style={{ background: "rgba(29,143,232,0.15)" }}>
                  <c.icon size={19} style={{ color: "#1d8fe8" }} />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: "#1d8fe8" }}>{c.label}</div>
                  <div className="text-xs sm:text-sm break-all" style={{ color: "#a8bfd6" }}>{c.value}</div>
                </div>
              </a>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
            <a
              href="https://github.com/diogo2104"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm text-white hover:brightness-110 transition-all"
              style={{ background: "linear-gradient(135deg,#1d8fe8,#0369a1)" }}
            >
              <Github size={15} /> Ver GitHub
            </a>
            <a
              href="mailto:diogoalessandrop@gmail.com"
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm hover:bg-secondary transition-all"
              style={{ border: "1px solid rgba(29,143,232,0.35)", color: "#a8bfd6" }}
            >
              <Mail size={15} /> Enviar E-mail
            </a>
          </div>
        </div>
      </section>

      </main>
      {/* ── FOOTER ── */}
      <footer className="py-6 sm:py-8 text-center text-xs sm:text-sm" style={{ borderTop: "1px solid rgba(29,143,232,0.12)", color: "#3a5a7a" }}>
        <p>© {new Date().getFullYear()} Diogo Alessandro de Paula · Desenvolvido com <span style={{ color: "#1d8fe8" }}>React + TypeScript</span></p>
      </footer>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}

function SectionLabel({ label, center }: { label: string; center?: boolean }) {
  return (
    <div className={`flex items-center gap-3 mb-3 ${center ? "justify-center" : ""}`}>
      <div className="w-5 h-0.5 rounded-full" style={{ background: "#1d8fe8" }} />
      <span className="text-xs font-bold tracking-widest uppercase" style={{ color: "#1d8fe8" }}>{label}</span>
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <div
      className="group relative rounded-xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1"
      style={{ background: "#0d1c30", border: "1px solid rgba(29,143,232,0.14)", boxShadow: "0 4px 24px rgba(0,0,0,0.2)" }}
    >
      <div
        className="relative flex items-center justify-center overflow-hidden"
        style={{ background: project.color || "#0a1626", height: "clamp(140px,30vw,176px)" }}
      >
        {project.logo ? (
          <ImageWithFallback
            src={project.logo}
            alt={project.name}
            className="object-contain transition-transform duration-300 group-hover:scale-105"
            style={{ width: "clamp(110px,28vw,144px)", height: "clamp(110px,28vw,144px)" }}
          />
        ) : (
          <div className="flex flex-col items-center gap-2 px-4 text-center">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center" style={{ background: "rgba(29,143,232,0.15)", border: "1px solid rgba(29,143,232,0.3)" }}>
              <Globe size={24} style={{ color: "#1d8fe8" }} />
            </div>
            <span className="text-sm font-bold" style={{ fontFamily: "'Rajdhani', sans-serif", color: "#e8f0f8" }}>{project.name}</span>
          </div>
        )}
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom,transparent 50%,#0d1c30 100%)" }} />
        <span
          className="absolute top-2.5 right-2.5 text-xs font-semibold px-2 py-0.5 rounded-full"
          style={{ background: "rgba(29,143,232,0.2)", color: "#7dd3fc", border: "1px solid rgba(29,143,232,0.3)" }}
        >
          {project.category}
        </span>
      </div>

      <div className="p-4 sm:p-5 flex flex-col gap-2.5 flex-1">
        <h3 className="text-base sm:text-lg font-bold" style={{ fontFamily: "'Rajdhani', sans-serif", color: "#e8f0f8" }}>
          {project.name}
        </h3>
        <p className="text-xs sm:text-sm leading-relaxed flex-1" style={{ color: "#6b8aa8" }}>{project.desc}</p>
        {project.repository && <a href={project.repository} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-cyan-300 underline" aria-label={`Ver repositório de ${project.name}`}><Github size={16} /> Ver código no GitHub</a>}
        <div className="flex flex-wrap gap-1.5 mt-1">
          {project.stack.map((t) => (
            <span key={t} className="text-xs px-2 py-0.5 rounded" style={{ background: "rgba(29,143,232,0.08)", color: "#7dd3fc", border: "1px solid rgba(29,143,232,0.14)" }}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function TimelineCard({ title, org, period, logo, items }: {
  title: string; org: string; period: string; logo: string | null; items: string[];
}) {
  return (
    <div className="rounded-xl p-4 sm:p-5" style={{ background: "#0d1c30", border: "1px solid rgba(29,143,232,0.14)" }}>
      <div className="flex items-start gap-3 mb-3">
        {logo ? (
          <ImageWithFallback src={logo} alt={org} className="w-9 h-9 sm:w-10 sm:h-10 object-contain rounded-lg flex-shrink-0" style={{ background: "#0a1e38" }} />
        ) : (
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg flex-shrink-0 flex items-center justify-center" style={{ background: "rgba(29,143,232,0.12)", border: "1px solid rgba(29,143,232,0.2)" }}>
            <Server size={16} style={{ color: "#1d8fe8" }} />
          </div>
        )}
        <div>
          <div className="font-bold text-sm sm:text-base" style={{ fontFamily: "'Rajdhani', sans-serif", color: "#e8f0f8" }}>{title}</div>
          <div className="text-xs sm:text-sm" style={{ color: "#1d8fe8" }}>{org}</div>
          <div className="text-xs mt-0.5" style={{ color: "#6b8aa8" }}>{period}</div>
        </div>
      </div>
      <ul className="flex flex-col gap-1.5">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2 text-xs sm:text-sm" style={{ color: "#7a9ab5" }}>
            <span className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0" style={{ background: "#1d8fe8" }} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function EduCard({ title, org, period, ongoing, icon: Icon = GraduationCap }: {
  title: string; org: string; period: string; ongoing: boolean; icon?: React.ElementType;
}) {
  return (
    <div className="flex items-center gap-3 p-3 sm:p-4 rounded-xl" style={{ background: "#0d1c30", border: "1px solid rgba(29,143,232,0.14)" }}>
      <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg flex-shrink-0 flex items-center justify-center" style={{ background: "rgba(29,143,232,0.12)" }}>
        <Icon size={15} style={{ color: "#1d8fe8" }} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-xs sm:text-sm font-semibold truncate" style={{ color: "#dde6f0" }}>{title}</div>
        <div className="text-xs truncate" style={{ color: "#6b8aa8" }}>{org}</div>
        <div className="text-xs mt-0.5 flex items-center gap-1.5">
          {ongoing && <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse flex-shrink-0" />}
          <span style={{ color: ongoing ? "#1d8fe8" : "#3a5a7a" }}>{period}</span>
        </div>
      </div>
    </div>
  );
}

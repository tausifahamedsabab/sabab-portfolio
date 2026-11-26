import { useEffect, useState } from "react";
import {
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";
import {
  ArrowDownToLine,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Braces,
  Check,
  Code2,
  ExternalLink,
  Github,
  Layers,
  Linkedin,
  Mail,
  Menu,
  Moon,
  MoveUpRight,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { projects, skills } from "./data";

const GITHUB = "https://github.com/tausifahamedsabab";
const LINKEDIN = "https://linkedin.com/in/tausif-ahamed-sabab";
const EMAIL = "taosifahmed042@gmail.com";

const GMAIL_COMPOSE = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`;

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace("#", "");
      const scrollToHash = () => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          return true;
        }
        return false;
      };

      if (scrollToHash()) return;
      const raf = window.requestAnimationFrame(() => {
        scrollToHash();
      });
      return () => window.cancelAnimationFrame(raf);
    }

    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname, hash]);

  return null;
}

type Theme = "dark" | "light";

function Header() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof document === "undefined") return "dark";
    return document.documentElement.getAttribute("data-theme") === "light"
      ? "light"
      : "dark";
  });
  const location = useLocation();
  const navigate = useNavigate();
  const links = [
    ["Home", "/#home"],
    ["About", "/#about"],
    ["Skills", "/#skills"],
    ["Profiles", "/#profiles"],
    ["Projects", "/#projects"],
    ["Contact", "/#contact"],
  ];

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("theme", theme);
    } catch {}
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "light" ? "#f6f4fb" : "#09090d");
  }, [theme]);
  const jump = (href: string) => {
    setOpen(false);
    if (href.startsWith("/#") && location.pathname !== "/") {
      navigate(href);
      return;
    }
    if (href.startsWith("/#")) {
      const el = document.querySelector(href.slice(1));
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };
  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Link to="/" className="brand" aria-label="Sabab home">
          <span className="brand-mark">
            S<span>.</span>
          </span>
          <span className="brand-name">
            SABAB<span>DEV</span>
          </span>
        </Link>
        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? "nav-links nav-open" : "nav-links"}>
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              onClick={(e) => {
                e.preventDefault();
                jump(href);
              }}
            >
              {label}
            </a>
          ))}
          <button
            type="button"
            className="theme-toggle"
            onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            title={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <a
            className="nav-cta"
            href={GMAIL_COMPOSE}
            onClick={() => setOpen(false)}
          >
            Let's talk <ArrowUpRight size={15} />
          </a>
        </nav>
      </div>
    </header>
  );
}

function SocialLinks() {
  return (
    <div className="social-links">
      <a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub">
        <Github size={18} />
      </a>
      <a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn">
        <Linkedin size={18} />
      </a>
      <a
        href={GMAIL_COMPOSE}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Email"
      >
        <Mail size={18} />
      </a>
    </div>
  );
}

function SectionHeading({
  kicker,
  title,
  accent,
}: {
  kicker: string;
  title: string;
  accent?: string;
}) {
  return (
    <div className="section-heading">
      <span className="eyebrow">
        <span className="eyebrow-dot" />
        {kicker}
      </span>
      <h2>
        {title} {accent && <em>{accent}</em>}
      </h2>
    </div>
  );
}

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  const badges = project.techStack.flatMap((group) => group.items).slice(0, 5);

  return (
    <article className="project-card">
      <Link
        to={`/projects/${project.slug}`}
        className="project-image-wrap"
        aria-label={`View ${project.name} case study`}
      >
        <img
          src={project.image}
          alt={`${project.name} homepage screenshot`}
          loading="lazy"
          decoding="async"
        />
        <span className="project-number">{project.number}</span>
        <span className="image-arrow" aria-hidden="true">
          <ArrowUpRight size={19} />
        </span>
      </Link>
      <div className="project-card-body">
        <span className="project-eyebrow">{project.eyebrow}</span>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <div className="tag-list" aria-label={`${project.name} technologies`}>
          {badges.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <div className="project-card-actions">
          <a
            className="button button-primary project-action-btn"
            href={project.liveDemo}
            target="_blank"
            rel="noreferrer"
          >
            Live Preview <ExternalLink size={15} />
          </a>
          <a
            className="button button-secondary project-action-btn"
            href={project.repoFrontend}
            target="_blank"
            rel="noreferrer"
          >
            <Github size={15} /> Frontend GitHub
          </a>
        </div>
        <Link className="text-link project-case-link" to={`/projects/${project.slug}`}>
          View Case Study <ArrowRight size={16} />
        </Link>
      </div>
    </article>
  );
}

function Home() {
  const [copied, setCopied] = useState(false);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = GMAIL_COMPOSE;
    }
  };
  return (
    <>
      <main>
        <section className="hero section-shell" id="home">
          <div className="hero-grid">
            <div className="hero-copy">
              <div className="availability">
                <span className="status-dot" /> OPEN TO FULL-STACK DEVELOPER
                OPPORTUNITIES
              </div>
              <p className="hero-intro">
                Hello, I'm <span>Tausif Ahamed Sabab</span>
              </p>
              <h1>
                I build digital
                <br />
                experiences that
                <br />
                <span className="gradient-text">feel right.</span>
              </h1>
              <p className="hero-description">
                Full-Stack Web Developer building clean, responsive and
                functional web applications — from thoughtful user interfaces to
                reliable backend systems.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">
                  Explore my work <ArrowRight size={17} />
                </a>
                <a
                  className="button button-secondary"
                  href="/resume.pdf"
                  download="Tausif-Ahamed-Sabab-Resume.pdf"
                >
                  <ArrowDownToLine size={17} /> Download resume
                </a>
              </div>
              <div className="hero-social-row">
                <SocialLinks />
                <span className="hero-social-note">Find me around the web</span>
              </div>
            </div>
            <div className="hero-visual">
              <div className="visual-glow" />
              <div className="visual-orbit orbit-one" />
              <div className="visual-orbit orbit-two" />
              <div className="portrait-frame">
                <div className="portrait-top">
                  <span>PROFILE / 001</span>
                  <span className="portrait-live">
                    <i /> AVAILABLE
                  </span>
                </div>
                <div className="portrait-placeholder">
                  <img
                    src="/my-photo.png"
                    alt="Tausif Ahamed Sabab"
                    className="profile-photo"
                  />
                </div>
                <div className="portrait-bottom">
                  <div>
                    <span className="mini-label">CURRENT FOCUS</span>
                    <strong>Full-Stack Web Development</strong>
                  </div>
                  <Code2 size={24} />
                </div>
              </div>
              <div className="floating-chip chip-code">
                <span className="chip-icon">
                  <Code2 size={17} />
                </span>
                <div>
                  <strong>Clean code</strong>
                  <small>Built with purpose</small>
                </div>
              </div>
              <div className="floating-chip chip-stack">
                <span className="chip-icon">
                  <Sparkles size={17} />
                </span>
                <div>
                  <strong>Always adapting</strong>
                  <small>Growing every day</small>
                </div>
              </div>
              <span className="visual-coordinate">23°48' N / 90°24' E</span>
            </div>
          </div>
          <a className="scroll-cue" href="#about">
            <span className="scroll-line" /> SCROLL TO EXPLORE
          </a>
        </section>

        <section className="about-section section-shell section-pad" id="about">
          <div className="about-left">
            <SectionHeading
              kicker="A LITTLE ABOUT ME"
              title="Curiosity first."
              accent="Code second."
            />
            <div className="about-quote">
              “The best way to learn is to build something real.”
            </div>
          </div>
          <div className="about-content">
            <p className="lead-copy">
              I'm a Bangladesh-based Full-Stack Web Developer who enjoys turning
              ideas into functional, user-friendly web applications.
            </p>
            <p>
              My development journey started with the fundamentals of the web —
              HTML, CSS and JavaScript — and has grown into modern frontend
              development with React, Next.js and TypeScript.
            </p>
            <p>
              I now work across the full development stack, building responsive
              interfaces, developing backend APIs, integrating databases,
              implementing authentication and working through deployment
              workflows.
            </p>
            <p>
              Through projects like SalonBook, StudioSpace and Bazar-Dor, I've
              gained practical experience connecting frontend applications with
              backend services and building features that work beyond the UI.
            </p>
            <p>
              I enjoy creating reusable components, designing thoughtful user
              experiences, solving technical problems and continuously improving
              the quality of my code.
            </p>
            <p>
              I'm focused on becoming a stronger software engineer by building
              real-world applications, adapting to new technologies and
              contributing to meaningful products.
            </p>
            <div className="about-facts">
              <div>
                <span>01</span>
                <strong>Build</strong>
                <small>Learn by making</small>
              </div>
              <div>
                <span>02</span>
                <strong>Improve</strong>
                <small>Small steps, daily</small>
              </div>
              <div>
                <span>03</span>
                <strong>Collaborate</strong>
                <small>Share and grow</small>
              </div>
            </div>
          </div>
        </section>

        <section
          className="skills-section section-shell section-pad"
          id="skills"
        >
          <SectionHeading
            kicker="WHAT I WORK WITH"
            title="Tools of my"
            accent="trade."
          />
          <p className="section-description">
            Technologies I use to build responsive interfaces, backend services,
            and reliable full-stack web applications.
          </p>
          <div className="skills-grid">
            {skills.map((group, idx) => (
              <article className="skill-panel" key={group.title}>
                <div className="skill-panel-head">
                  <span className="skill-index">0{idx + 1}</span>
                  <h3>{group.title}</h3>
                  <span className="panel-icon">
                    <Code2 size={18} />
                  </span>
                </div>
                <div className="skill-badges">
                  {group.items.map((item) => (
                    <span className="skill-badge" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          className="profiles-section section-shell section-pad"
          id="profiles"
        >
          <SectionHeading
            kicker="CODING PROFILES"
            title="Sharpening the"
            accent="fundamentals."
          />
          <p className="section-description">
            Consistent practice to strengthen problem-solving, logic, and
            JavaScript fundamentals.
          </p>
          <div className="profiles-grid">
            <article className="profile-card">
              <div className="profile-card-head">
                <span className="profile-card-icon" aria-hidden="true">
                  <Braces size={20} />
                </span>
                <div>
                  <p className="profile-card-platform">Programming Hero CodeLab</p>
                  <h3>JavaScript Problem Solving</h3>
                </div>
              </div>
              <p className="profile-card-desc">
                Practicing JavaScript problem-solving to strengthen programming
                fundamentals, logical thinking, and coding skills.
              </p>
              <div className="tag-list profile-card-tags" aria-label="Profile focus areas">
                <span>JavaScript</span>
                <span>Problem Solving</span>
                <span>Logic Building</span>
              </div>
              <a
                className="button button-secondary profile-card-link"
                href="https://codelab.programming-hero.com/u/tausifahamedsabab"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Coding Profile <ExternalLink size={16} />
              </a>
            </article>
          </div>
        </section>

        <section
          className="education-section section-shell section-pad"
          id="education"
        >
          <SectionHeading
            kicker="THE FOUNDATION"
            title="Learning is"
            accent="ongoing."
          />
          <div className="timeline">
            <div className="timeline-item">
              <span className="timeline-dot" />
              <div className="timeline-meta">
                PROFESSIONAL LEARNING · PROJECT-BASED DEVELOPMENT
              </div>
              <h3>Full-Stack Web Development</h3>
              <p>
                Completed and ongoing project-based learning through the
                Programming Hero Full-Stack Web Development course and
                independent practice.
              </p>
              <p>
                My learning and development experience includes modern frontend
                development, React and Next.js applications, TypeScript, REST
                APIs, backend development with Node.js and Express.js, MongoDB,
                authentication, and deployment workflows.
              </p>
              <p>
                I continue to strengthen these skills by building projects,
                solving real development problems and exploring better ways to
                develop reliable web applications.
              </p>
            </div>
          </div>
        </section>

        <section
          className="experience-section section-shell section-pad"
          id="experience"
        >
          <div className="experience-card">
            <div className="experience-symbol">
              <Sparkles size={24} />
            </div>
            <div>
              <span className="eyebrow">
                <span className="eyebrow-dot" /> WHERE I AM TODAY
              </span>
              <h2>
                Full-Stack Developer.
                <br />
                <em>Ready to contribute.</em>
              </h2>
              <p>
                I'm actively looking for a Full-Stack Developer internship or
                junior-level opportunity where I can contribute to real products,
                work with experienced developers, solve meaningful problems and
                continue growing as an engineer.
              </p>
              <p>
                I'm comfortable working across frontend and backend development
                and eager to contribute to a collaborative development team.
              </p>
              <div className="experience-tags">
                <span>Open to Full-Stack Roles</span>
                <span>Internship &amp; Junior Opportunities</span>
                <span>Project-Based Experience</span>
                <span>Ready to Collaborate</span>
              </div>
            </div>
            <a
              className="round-link"
              href={GMAIL_COMPOSE}
              target="_blank"
              rel="noreferrer"
              aria-label="Contact me"
            >
              <ArrowUpRight />
            </a>
          </div>
        </section>

        <section
          className="projects-section section-shell section-pad"
          id="projects"
        >
          <div className="projects-heading-row">
            <SectionHeading
              kicker="SELECTED WORK"
              title="Made with"
              accent="intention."
            />
            <p className="section-description">
              A selection of full-stack projects showcasing product thinking,
              clean interfaces, and practical backend implementation.
            </p>
          </div>
          <div className="projects-grid">
            {projects.slice(0, 3).map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
          <div className="more-projects">
            <span>More experiments, more lessons.</span>
            <a
              href={GITHUB}
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              Explore GitHub <ArrowUpRight size={16} />
            </a>
          </div>
        </section>

        <section
          className="contact-section section-shell section-pad"
          id="contact"
        >
          <div className="contact-card">
            <div className="contact-orb orb-a" />
            <div className="contact-orb orb-b" />
            <div className="contact-content">
              <span className="eyebrow">
                <span className="eyebrow-dot" /> HAVE A PROJECT IN MIND?
              </span>
              <h2>
                Let's build
                <br />
                <em>something meaningful.</em>
              </h2>
              <p>
                Have a full-stack developer opportunity, an interesting project
                idea, or a product you'd like to build? I'm open to discussing
                opportunities, collaborating on projects and connecting with
                people who enjoy building useful web applications.
              </p>
              <div className="contact-actions">
                <a
                  className="button button-primary"
                  href={GMAIL_COMPOSE}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Say hello <ArrowUpRight size={17} />
                </a>
                <button className="button button-secondary" onClick={copyEmail}>
                  {copied ? <Check size={16} /> : <Mail size={16} />}
                  {copied ? "Email copied" : "Copy email"}
                </button>
              </div>
            </div>
            <div className="contact-email">
              <span>EMAIL ME DIRECTLY</span>
              <a href={GMAIL_COMPOSE} target="_blank" rel="noopener noreferrer">
                {EMAIL}
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    setActiveImage(0);
  }, [slug]);

  if (!project)
    return (
      <main className="not-found section-shell">
        <span className="eyebrow">404 · PROJECT NOT FOUND</span>
        <h1>Wrong turn.</h1>
        <Link className="button button-primary" to="/">
          Back home <ArrowRight size={16} />
        </Link>
      </main>
    );

  const gallery = project.gallery;
  const selectedImage = gallery[activeImage] ?? gallery[0];
  const nextProject =
    projects[(projects.findIndex((p) => p.slug === slug) + 1) % projects.length];

  return (
    <>
      <main className="detail-page section-shell">
        <Link to="/#projects" className="back-link">
          <ArrowLeft size={16} /> Back to projects
        </Link>

        <div className="detail-hero case-hero">
          <div className="case-hero-copy">
            <span className="eyebrow">
              <span className="eyebrow-dot" /> CASE STUDY / {project.number}
            </span>
            <h1>
              {project.name}
              <span>.</span>
            </h1>
            <p className="case-hero-desc">{project.description}</p>
            <div className="detail-actions">
              <a
                className="button button-primary"
                href={project.liveDemo}
                target="_blank"
                rel="noreferrer"
              >
                Live Frontend Demo <ExternalLink size={16} />
              </a>
              <a
                className="button button-secondary"
                href={project.repoFrontend}
                target="_blank"
                rel="noreferrer"
              >
                <Github size={16} /> Frontend GitHub
              </a>
              {project.repoBackend && (
                <a
                  className="button button-secondary"
                  href={project.repoBackend}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github size={16} /> Backend GitHub
                </a>
              )}
            </div>
          </div>
          <div className="case-hero-media">
            <div className="detail-cover case-cover">
              <img
                src={project.image}
                alt={`${project.name} homepage screenshot`}
                loading="eager"
                decoding="async"
              />
              <span>{project.eyebrow}</span>
            </div>
          </div>
        </div>

        <div className="detail-layout case-layout">
          <article className="detail-main case-main">
            <section className="detail-block case-section">
              <span className="eyebrow">01 / OVERVIEW</span>
              <h2>Project overview</h2>
              <p>{project.overview}</p>
            </section>

            <section className="detail-block case-section">
              <span className="eyebrow">02 / OBJECTIVES</span>
              <h2>Project objectives</h2>
              <ul className="improvement-list case-list">
                {project.objectives.map((item) => (
                  <li key={item}>
                    <span>
                      <Check size={15} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section className="detail-block case-section">
              <span className="eyebrow">03 / KEY FEATURES</span>
              <h2>Key features</h2>
              <ul className="improvement-list case-list">
                {project.keyFeatures.map((item) => (
                  <li key={item}>
                    <span>
                      <Check size={15} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section className="detail-block case-section">
              <span className="eyebrow">04 / TECHNOLOGY STACK</span>
              <h2>Built with purpose</h2>
              <div className="case-stack-groups">
                {project.techStack.map((group) => (
                  <div className="case-stack-group" key={group.category}>
                    <h3>{group.category}</h3>
                    <div className="stack-list">
                      {group.items.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="detail-block case-section">
              <span className="eyebrow">05 / ARCHITECTURE</span>
              <h2>Implementation details</h2>
              <div className="case-architecture">
                {project.architecture.map((group) => (
                  <div className="case-arch-card" key={group.title}>
                    <div className="case-arch-head">
                      <Layers size={16} />
                      <h3>{group.title}</h3>
                    </div>
                    <ul className="case-arch-list">
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section className="detail-block case-section">
              <span className="eyebrow">06 / CHALLENGES &amp; SOLUTIONS</span>
              <h2>Technical challenges</h2>
              <div className="case-challenges">
                {project.challenges.map((item) => (
                  <div className="case-challenge" key={item.challenge}>
                    <div className="case-challenge-block">
                      <span className="case-challenge-label">Challenge</span>
                      <p>{item.challenge}</p>
                    </div>
                    <div className="case-challenge-block">
                      <span className="case-challenge-label solution">Solution</span>
                      <p>{item.solution}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="detail-block case-section">
              <span className="eyebrow">07 / WHAT'S NEXT</span>
              <h2>Future improvements</h2>
              <ul className="improvement-list case-list">
                {project.futureImprovements.map((item) => (
                  <li key={item}>
                    <span>
                      <Check size={15} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section className="detail-block case-section">
              <span className="eyebrow">08 / GALLERY</span>
              <h2>Screenshot gallery</h2>
              <div className="case-gallery">
                <figure className="case-gallery-main">
                  <img
                    src={selectedImage.src}
                    alt={selectedImage.alt}
                    loading="lazy"
                    decoding="async"
                  />
                  {selectedImage.caption && (
                    <figcaption>{selectedImage.caption}</figcaption>
                  )}
                </figure>
                {gallery.length > 1 && (
                  <div className="case-gallery-thumbs" role="listbox" aria-label={`${project.name} screenshots`}>
                    {gallery.map((img, idx) => (
                      <button
                        key={img.src}
                        type="button"
                        className={idx === activeImage ? "case-thumb active" : "case-thumb"}
                        onClick={() => setActiveImage(idx)}
                        aria-label={`View ${img.caption ?? `screenshot ${idx + 1}`}`}
                        aria-pressed={idx === activeImage}
                      >
                        <img
                          src={img.src}
                          alt=""
                          loading="lazy"
                          decoding="async"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </section>
          </article>

          <aside className="detail-sidebar case-sidebar">
            <div className="sidebar-panel">
              <span className="eyebrow">TECHNOLOGY</span>
              <h3>Stack overview</h3>
              <div className="case-sidebar-stack">
                {project.techStack.map((group) => (
                  <div key={group.category} className="case-sidebar-group">
                    <span className="case-sidebar-label">{group.category}</span>
                    <div className="stack-list">
                      {group.items.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="sidebar-panel">
              <span className="eyebrow">PROJECT LINKS</span>
              <h3>Explore it</h3>
              <a
                className="sidebar-link"
                href={project.liveDemo}
                target="_blank"
                rel="noreferrer"
              >
                Live Frontend Demo <MoveUpRight size={16} />
              </a>
              <a
                className="sidebar-link"
                href={project.repoFrontend}
                target="_blank"
                rel="noreferrer"
              >
                Frontend GitHub <Github size={16} />
              </a>
              {project.repoBackend && (
                <a
                  className="sidebar-link"
                  href={project.repoBackend}
                  target="_blank"
                  rel="noreferrer"
                >
                  Backend GitHub <Github size={16} />
                </a>
              )}
            </div>
          </aside>
        </div>

        <div className="next-project">
          <div>
            <span className="eyebrow">KEEP EXPLORING</span>
            <h2>More work, more learning.</h2>
          </div>
          <Link
            to={`/projects/${nextProject.slug}`}
            className="button button-secondary"
          >
            Next project: {nextProject.name} <ArrowRight size={16} />
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main section-shell">
        <Link to="/" className="brand">
          <span className="brand-mark">
            S<span>.</span>
          </span>
          <span className="brand-name">
            SABAB<span>DEV</span>
          </span>
        </Link>
        <p>Building, learning, and getting a little better every day.</p>
        <SocialLinks />
        <span className="footer-top">
          © {new Date().getFullYear()} Tausif Ahamed Sabab
        </span>
      </div>
    </footer>
  );
}

export default function App() {
  const location = useLocation();
  return (
    <>
      <ScrollManager />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
        <Route
          path="*"
          element={
            <main className="not-found section-shell">
              <span className="eyebrow">404 · PAGE NOT FOUND</span>
              <h1>Not all who wander...</h1>
              <Link className="button button-primary" to="/">
                Back home <ArrowRight size={16} />
              </Link>
            </main>
          }
        />
      </Routes>
      {location.pathname !== "/" && <div className="detail-bottom-space" />}
    </>
  );
}

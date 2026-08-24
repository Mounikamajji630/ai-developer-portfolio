import { useState } from "react";
import "./App.css";

const projects = [
  {
    name: "DocGuard AI",
    icon: "🛡️",
    category: "AI Risk & Document Intelligence",
    description:
      "AI-powered document and invoice verification platform with automated data extraction, verification, and risk detection.",
    details:
      "DocGuard AI analyzes business documents and invoices, extracts important information, verifies document data, and identifies potential risk indicators.",
    tech: ["Python", "FastAPI", "Machine Learning", "React"],
    liveDemo: null,
  },

  {
    name: "RankPilot AI",
    icon: "📊",
    category: "AI SEO Intelligence",
    description:
      "AI-powered SEO auditing platform that analyzes websites, identifies optimization opportunities, and generates actionable reports.",
    details:
      "RankPilot AI crawls websites and evaluates important SEO signals including titles, meta descriptions, headings, links, images, and other optimization factors.",
    tech: ["React", "FastAPI", "Python", "SEO"],
    liveDemo: null,
  },

  {
    name: "CustomerPulse AI",
    icon: "💬",
    category: "Customer Experience Intelligence",
    description:
      "AI customer experience intelligence layer for conversation analysis, intent detection, risk identification, and recommended actions.",
    details:
      "CustomerPulse AI analyzes customer conversations, identifies intent and sentiment signals, detects potential escalation risks, and recommends appropriate actions.",
    tech: ["AI", "FastAPI", "React", "NLP"],
    liveDemo: null,
  },

  {
    name: "ShadowCheck AI",
    icon: "🔐",
    category: "AI Code Safety",
    description:
      "AI change-safety platform designed to detect unexpected and potentially risky changes in AI-generated code.",
    details:
      "ShadowCheck AI focuses on analyzing changes in AI-generated code and highlighting potentially risky or unexpected modifications before they reach production.",
    tech: ["AI", "Code Analysis", "Risk Engine"],
    liveDemo: null,
  },

  {
    name: "PromptCraft AI",
    icon: "✨",
    category: "AI Productivity",
    description:
      "AI productivity platform designed to help users generate, improve, organize, and work with high-quality prompts.",
    details:
      "PromptCraft AI provides practical AI-powered tools for creating and improving prompts for different tasks and workflows.",
    tech: ["React", "AI", "SaaS"],
    liveDemo: "https://prompt-craft-ai-phi.vercel.app/",
  },

  {
    name: "CreatorFlow AI",
    icon: "🎬",
    category: "AI Content Automation",
    description:
      "AI toolkit for content creators with tools for scripts, video ideas, titles, descriptions, and thumbnail prompts.",
    details:
      "CreatorFlow AI helps creators move from an initial content idea to practical scripts, titles, descriptions, and thumbnail concepts.",
    tech: ["React", "AI", "Content Automation"],
    liveDemo: null,
  },
];

function App() {
  const [selectedProject, setSelectedProject] = useState(null);

  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const openProject = (project) => {
    setSelectedProject(project);
  };

  const closeProject = () => {
    setSelectedProject(null);
  };

  return (
    <div className="app">

      {/* ================= NAVBAR ================= */}

      <header className="navbar">

        <button
          className="logo"
          onClick={() => goTo("home")}
        >
          Mounika<span>.</span>
        </button>

        <nav>
          <button onClick={() => goTo("home")}>
            Home
          </button>

          <button onClick={() => goTo("projects")}>
            Projects
          </button>

          <button onClick={() => goTo("products")}>
            Products
          </button>

          <button onClick={() => goTo("services")}>
            Services
          </button>

          <button onClick={() => goTo("about")}>
            About
          </button>
        </nav>

        <button
          className="contact-small"
          onClick={() => goTo("contact")}
        >
          Let's Talk
        </button>

      </header>

      {/* ================= HERO ================= */}

      <section
        id="home"
        className="hero"
      >

        <div className="badge">
          <span></span>
          Available for opportunities
        </div>

        <h1>
          I Build <strong>AI Products</strong>
          <br />
          That Solve Real Problems.
        </h1>

        <p>
          AI Developer and SaaS Builder creating
          intelligent applications, automation systems,
          AI marketing solutions, and practical
          digital products.
        </p>

        <div className="hero-buttons">

          <button
            className="primary"
            onClick={() => goTo("projects")}
          >
            Explore Projects →
          </button>

          <button
            className="secondary"
            onClick={() => goTo("contact")}
          >
            Work With Me
          </button>

        </div>

        <div className="stats">

          <div>
            <b>6+</b>
            <span>AI Products</span>
          </div>

          <div>
            <b>React</b>
            <span>Frontend</span>
          </div>

          <div>
            <b>FastAPI</b>
            <span>Backend</span>
          </div>

          <div>
            <b>AI</b>
            <span>Automation</span>
          </div>

        </div>

      </section>

      {/* ================= PROJECTS ================= */}

      <section
        id="projects"
        className="section"
      >

        <div className="section-title">

          <small>
            SELECTED WORK
          </small>

          <h2>
            AI Products I've{" "}
            <strong>Built.</strong>
          </h2>

          <p>
            A selection of AI-powered products,
            automation systems, and SaaS applications
            designed to solve practical business problems.
          </p>

        </div>

        <div className="project-grid">

          {projects.map((project) => (

            <div
              className="project-card"
              key={project.name}
            >

              <div className="project-icon">
                {project.icon}
              </div>

              <small>
                {project.category}
              </small>

              <h3>
                {project.name}
              </h3>

              <p>
                {project.description}
              </p>

              <div className="tags">

                {project.tech.map((item) => (

                  <span key={item}>
                    {item}
                  </span>

                ))}

              </div>

              <div className="project-actions">

                <button
                  onClick={() =>
                    openProject(project)
                  }
                >
                  View Details →
                </button>

                <button
                  onClick={() =>
                    goTo("contact")
                  }
                >
                  Request Demo
                </button>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* ================= READY TO LICENSE ================= */}

      <section
        id="products"
        className="license-section"
      >

        <div className="license-container">

          <div className="license-content">

            <small>
              READY-TO-LICENSE AI PRODUCTS
            </small>

            <h2>
              Existing AI Products.
              <br />
              <strong>
                Ready for Business.
              </strong>
            </h2>

            <p>
              Instead of starting every project from
              scratch, businesses and agencies can
              explore existing AI products and acquire
              source code for customization, deployment,
              and further development.
            </p>

            <div className="license-buttons">

              <button
                className="primary"
                onClick={() =>
                  goTo("projects")
                }
              >
                Explore Products →
              </button>

              <button
                className="secondary"
                onClick={() =>
                  goTo("contact")
                }
              >
                Discuss Licensing
              </button>

            </div>

          </div>

          <div className="license-points">

            <div className="license-point">

              <span>
                01
              </span>

              <div>

                <h3>
                  Source Code
                </h3>

                <p>
                  Complete project source code can
                  be discussed based on the selected
                  product.
                </p>

              </div>

            </div>

            <div className="license-point">

              <span>
                02
              </span>

              <div>

                <h3>
                  Customization
                </h3>

                <p>
                  Existing products can be adapted
                  to specific business requirements.
                </p>

              </div>

            </div>

            <div className="license-point">

              <span>
                03
              </span>

              <div>

                <h3>
                  Agency Collaboration
                </h3>

                <p>
                  Agencies can explore suitable
                  products for their clients and
                  discuss commercial collaboration.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ================= SERVICES ================= */}

      <section
        id="services"
        className="section services"
      >

        <div className="section-title">

          <small>
            WHAT I DO
          </small>

          <h2>
            Turning Ideas Into{" "}
            <strong>
              AI Solutions.
            </strong>
          </h2>

          <p>
            Practical AI development, automation,
            web applications, SaaS products, and
            AI-powered marketing solutions.
          </p>

        </div>

        <div className="service-grid">

          {/* AI DEVELOPMENT */}

          <div className="service-card">

            <div className="service-icon">
              ✦
            </div>

            <h3>
              AI Development
            </h3>

            <p>
              Build AI-powered applications and
              intelligent features around real
              business workflows.
            </p>

          </div>

          {/* AUTOMATION */}

          <div className="service-card">

            <div className="service-icon">
              ⚙
            </div>

            <h3>
              Automation
            </h3>

            <p>
              Turn repetitive business processes
              into automated workflows and
              intelligent actions.
            </p>

          </div>

          {/* SAAS */}

          <div className="service-card">

            <div className="service-icon">
              ◈
            </div>

            <h3>
              SaaS Development
            </h3>

            <p>
              Develop practical SaaS products with
              modern frontend, backend, APIs,
              and database architecture.
            </p>

          </div>

          {/* WEB DEVELOPMENT */}

          <div className="service-card">

            <div className="service-icon">
              ⌘
            </div>

            <h3>
              Custom Web Applications
            </h3>

            <p>
              Create responsive professional web
              applications using modern development
              technologies.
            </p>

          </div>

          {/* AI VIDEO */}

          <div className="service-card">

            <div className="service-icon">
              🎬
            </div>

            <h3>
              AI Video & Ad Creation
            </h3>

            <p>
              Create AI-powered promotional videos,
              product advertisements, social media
              creatives, and short-form marketing
              content.
            </p>

            <a
              href="#video-sample"
              onClick={(event) => {
                event.preventDefault();
                goTo("video-sample");
              }}
              className="service-link"
            >
              View Sample →
            </a>

          </div>

        </div>

      </section>

      {/* ================= VIDEO SAMPLE ================= */}

      <section
        id="video-sample"
        className="video-section"
      >

        <div className="video-container">

          <div className="section-title">

            <small>
              CREATIVE WORK
            </small>

            <h2>
              AI Video &{" "}
              <strong>
                Ad Creation.
              </strong>
            </h2>

            <p>
              Custom promotional videos and advertising
              creatives can be created for products,
              businesses, social media campaigns,
              and marketing needs.
            </p>

          </div>

          <div className="video-card">

            <div className="video-placeholder">
              🎬
            </div>

            <div className="video-info">

              <h3>
                Video Sample
              </h3>

              <p>
                View a sample of our custom video
                creation work.
              </p>

              {/* 
                Replace the "#" below with your
                handmade/sample video URL.
              */}

              <a
  href="https://drive.google.com/file/d/1gFuOAoVxGdFX1xP7xmZXnfMNDEMkARzN/view"
  target="_blank"
  rel="noopener noreferrer"
  className="primary"
>
  Watch AI Ad Sample →
</a>

            </div>

          </div>

        </div>

      </section>


      {/* ================= AI SONG CREATION ================= */}

<section id="music" className="music-section">

  <div className="music-container">

    <div className="music-content">

      <small>AI SONG CREATION</small>

      <h2>
        Turn Stories Into
        <br />
        <strong>Original Music.</strong>
      </h2>

      <p>
        Create original AI-generated songs from personal stories,
        emotions, creative concepts, celebrations, brands, and campaigns.
      </p>

      <div className="music-buttons">

        <a
          href="https://drive.google.com/file/d/1MQIa0gSOHjDkhar8p15VG428-Ck2BPm_/view?usp=drive_link"
          target="_blank"
          rel="noopener noreferrer"
          className="primary"
        >
          🎧 Listen to Song →
        </a>

        <button
          className="secondary"
          onClick={() => goTo("contact")}
        >
          Create a Song
        </button>

      </div>

    </div>


    <div className="music-card">

      <div className="music-cover">
        🎵
      </div>

      <div className="music-info">

        <small>FEATURED SAMPLE</small>

        <h3>
          Brother & Sister
        </h3>

        <p>
          A heartfelt original song inspired by the
          emotional bond between a brother and sister.
        </p>

        <div className="music-tags">

          <span>AI Music</span>
          <span>Original Song</span>
          <span>Emotional</span>

        </div>

      </div>

    </div>

  </div>

</section>

      {/* ================= ABOUT ================= */}

      <section
        id="about"
        className="section about"
      >

        <div className="about-box">

          <div>

            <small>
              ABOUT ME
            </small>

            <h2>
              Building software with a focus on
              <strong>
                {" "}real problems.
              </strong>
            </h2>

          </div>

          <div>

            <p>
              I'm an AI-focused developer and SaaS
              builder interested in creating practical
              products that combine modern web
              development, automation, and
              artificial intelligence.
            </p>

            <p>
              My projects span AI productivity,
              SEO intelligence, document verification,
              customer experience, content automation,
              software safety, and AI-powered
              marketing solutions.
            </p>

          </div>

        </div>

      </section>

      {/* ================= CONTACT ================= */}

      <section
        id="contact"
        className="section contact"
      >

        <div className="contact-box">

          <small>
            LET'S WORK TOGETHER
          </small>

          <h2>
            Have an idea?
            <br />
            <strong>
              Let's build it.
            </strong>
          </h2>

          <p>
            Interested in an AI product, custom
            development, automation, AI video
            creation, or one of my existing
            source-code projects?
            Let's discuss it.
          </p>

          <div className="contact-buttons">

            <a
  href="mailto:natarajumajji219@gmail.com?subject=AI%20Project%20Enquiry"
  className="primary"
>
  Contact Me →
</a>

            <a
              href="https://github.com/Mounikamajji630"
              target="_blank"
              rel="noopener noreferrer"
              className="secondary"
            >
              GitHub →
            </a>

          </div>

        </div>

      </section>

      {/* ================= FOOTER ================= */}

      <footer>

        <span>
          © 2026 Mounika
        </span>

        <span>
          AI Products • Automation • SaaS
        </span>

      </footer>

      {/* ================= PROJECT MODAL ================= */}

      {selectedProject && (

        <div
          className="modal-background"
          onClick={closeProject}
        >

          <div
            className="modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            <button
              className="close"
              onClick={closeProject}
            >
              ×
            </button>

            <div className="modal-icon">
              {selectedProject.icon}
            </div>

            <small>
              {selectedProject.category}
            </small>

            <h2>
              {selectedProject.name}
            </h2>

            <p>
              {selectedProject.details}
            </p>

            <div className="tags">

              {selectedProject.tech.map((item) => (

                <span key={item}>
                  {item}
                </span>

              ))}

            </div>

            {selectedProject.liveDemo ? (

              <div className="modal-actions">

                <a
                  href={selectedProject.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="primary"
                >
                  View Live Demo →
                </a>

                <button
                  className="secondary"
                  onClick={() => {
                    closeProject();
                    goTo("contact");
                  }}
                >
                  Discuss Source Code
                </button>

              </div>

            ) : (

              <div className="modal-actions">

                <div className="demo-note">

                  <strong>
                    Private Demo Available
                  </strong>

                  <span>
                    This project is not currently
                    publicly deployed. Contact me
                    to request a private demonstration,
                    source-code details, or
                    customization options.
                  </span>

                </div>

                <button
                  className="primary"
                  onClick={() => {
                    closeProject();
                    goTo("contact");
                  }}
                >
                  Request Private Demo →
                </button>

              </div>

            )}

          </div>

        </div>

      )}

    </div>
  );
}

export default App;
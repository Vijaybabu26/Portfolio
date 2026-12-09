import React from "react";
import { createRoot } from "react-dom/client";
import {
  Github,
  Mail,
  Phone,
  ExternalLink,
  ArrowUpRight,
  Code2,
  BriefcaseBusiness,
  GraduationCap,
  Download,
  Linkedin,
  Menu,
} from "lucide-react";
import "./style.css";

const skills = {
  Backend: ["Java", "Spring Boot", "Hibernate", "Servlets", "JSP"],
  Frontend: ["React.js", "JavaScript", "jQuery", "HTML5", "CSS3", "Bootstrap"],
  Database: ["MySQL", "PL/SQL", "Supabase"],
  "Core strengths": [
    "Problem-solving",
    "Decision-making",
    "Time management",
    "Adaptability",
  ],
};
const projects = [
  {
    n: "01",
    title: "Loan Account Maintenance Application",
    type: "Full-stack web application",
    desc: "A responsive loan management platform for customer profiles, loan accounts, repayments, collections, outstanding balances, penalties and settlements. Includes dashboards, reports, authentication and real-time database operations.",
    tech: ["React.js", "Supabase", "Vercel"],
    link: "https://vdnloans.vercel.app/",
    action: "Live application",
  },
  {
    n: "02",
    title: "KPI 360",
    type: "Employee performance management",
    desc: "A KPI management platform where companies can register employees, assign roles, configure performance indicators and monitor employee performance through productivity dashboards.",
    tech: ["Spring Boot", "Hibernate", "React.js", "MySQL"],
  },
  {
    n: "03",
    title: "Payment Web Application",
    type: "Banking / payments",
    desc: "A web application to register users, add bank accounts, perform transactions between registered users and request mini statements.",
    tech: ["Java", "Servlets", "JSP", "Bootstrap", "MySQL"],
  },
];
function App() {
  return (
    <div className="site">
      <header className="nav">
        <a className="brand" href="#home">
          VB<span>.</span>
        </a>
        <nav>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="nav-cta" href="mailto:vijaybabuponnada1@gmail.com">
          Let's talk <ArrowUpRight size={15} />
        </a>
      </header>
      <main>
        <section className="hero wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="pulse" /> AVAILABLE FOR OPPORTUNITIES
            </div>
            <p className="overline">HELLO, I'M</p>
            <h1>
              Ponnada
              <br />
              <span>Vijay Babu.</span>
            </h1>
            <h2>
              Software Developer <b>·</b> Java Full Stack
            </h2>
            <p className="intro">
              I build reliable backend systems and clean, responsive web
              experiences. I enjoy turning practical problems into useful
              software.
            </p>
            <div className="actions">
              <a className="primary" href="#projects">
                Explore my work <ArrowUpRight size={17} />
              </a>
              <a
                className="secondary"
                href="mailto:vijaybabuponnada1@gmail.com"
              >
                Get in touch
              </a>
            </div>
            <div className="social">
              <a
                href="https://github.com/Vijaybabu26"
                target="_blank"
                rel="noreferrer"
              >
                <Github size={18} /> GitHub
              </a>
              <a
                href="https://vdnloans.vercel.app/"
                target="_blank"
                rel="noreferrer"
              >
                <ExternalLink size={17} /> Live project
              </a>
            </div>
          </div>
          <div className="hero-art">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="code-card">
              <div className="window">
                <i />
                <i />
                <i />
                <span>developer.java</span>
              </div>
              <div className="code">
                <p>
                  <em>public class</em> <strong>Vijay Babu</strong> {"{"}
                </p>
                <p className="indent">
                  <em>String</em> role = <b>"Full Stack Developer"</b>;
                </p>
                <p className="indent">
                  <em>String[]</em> stack = {"{"}
                </p>
                <p className="indent2">
                  <b>"Java"</b>, <b>"Spring Boot"</b>,
                </p>
                <p className="indent2">
                  <b>"React"</b>, <b>"MySQL"</b>
                </p>
                <p className="indent">{"}"};</p>
                <p className="indent">
                  <em>boolean</em> learning = <strong>true</strong>;
                </p>
                <p>{"}"}</p>
              </div>
              <div className="card-foot">
                <span>
                  <i /> Building something useful
                </span>
                <span>01 / 04</span>
              </div>
            </div>
            <div className="float-tag tag-a">☕ Java</div>
            <div className="float-tag tag-b">✦ React.js</div>
            <div className="hero-glow" />
          </div>
        </section>
        <div className="ticker">
          <span>JAVA</span>
          <b>✳</b>
          <span>SPRING BOOT</span>
          <b>✳</b>
          <span>REACT</span>
          <b>✳</b>
          <span>MYSQL</span>
          <b>✳</b>
          <span>FULL STACK</span>
        </div>
        <section className="section wrap" id="about">
          <div className="section-head">
            <p className="eyebrow">01 / ABOUT ME</p>
            <h2>
              Building with purpose.
              <br />
              <span>Growing with every project.</span>
            </h2>
          </div>
          <div className="about-grid">
            <p className="about-lead">
              I'm a software developer focused on Java-based application
              development and modern frontend technologies.
            </p>
            <div className="about-detail">
              <p>
                My experience includes working in software development teams and
                building applications across payments, employee performance
                management and loan operations. I enjoy learning new tools,
                solving problems and creating maintainable applications with
                thoughtful user experiences.
              </p>
              <div className="stats">
                <div>
                  <strong>2</strong>
                  <span>Professional roles</span>
                </div>
                <div>
                  <strong>3</strong>
                  <span>Featured projects</span>
                </div>
                <div>
                  <strong>Full Stack</strong>
                  <span>Development focus</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="section skills-section" id="skills">
          <div className="wrap">
            <div className="section-head">
              <p className="eyebrow">02 / TOOLKIT</p>
              <h2>
                Technologies I <span>work with.</span>
              </h2>
            </div>
            <div className="skill-grid">
              {Object.entries(skills).map(([group, items]) => (
                <div className="skill-card" key={group}>
                  <div className="skill-icon">
                    <Code2 size={19} />
                  </div>
                  <h3>{group}</h3>
                  <div className="chips">
                    {items.map((x) => (
                      <span key={x}>{x}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="section wrap" id="experience">
          <div className="section-head">
            <p className="eyebrow">03 / JOURNEY</p>
            <h2>
              Experience & <span>education.</span>
            </h2>
          </div>
          <div className="journey">
            <div>
              <h3 className="column-title">
                <BriefcaseBusiness size={18} /> Professional experience
              </h3>
              <div className="timeline">
                <article>
                  <span className="date">OCT 2025 — JUL 2026</span>
                  <h3>Java Developer</h3>
                  <p className="place">
                    Yalamanchili Software Exports Pvt. Ltd. · Visakhapatnam
                  </p>
                  <p>
                    Worked in a Java development role within the Payments and
                    Cards domain.
                  </p>
                </article>
                <article>
                  <span className="date">SEP 2024 — SEP 2025</span>
                  <h3>Associate Software Engineer</h3>
                  <p className="place">
                    Nimaisoft Systems Pvt. Ltd. · Visakhapatnam
                  </p>
                  <p>
                    Worked as an Associate Software Engineer in a professional
                    software development environment.
                  </p>
                </article>
              </div>
            </div>
            <div>
              <h3 className="column-title">
                <GraduationCap size={19} /> Education & certification
              </h3>
              <div className="timeline">
                <article>
                  <span className="date">JUN 2026 — PRESENT</span>
                  <h3>Master of Computer Applications</h3>
                  <p className="place">Andhra University</p>
                  <p>Currently pursuing MCA.</p>
                </article>
                <article>
                  <span className="date">FEB 2021 — JUN 2023</span>
                  <h3>B.Sc. — MCCS</h3>
                  <p className="place">Aditya Degree College · CGPA 7.44</p>
                </article>
                <article>
                  <span className="date">DEC 2023 — JUN 2024</span>
                  <h3>Full Stack Java Development</h3>
                  <p className="place">
                    Tech Mahindra SMART Academy for Digital Technologies
                  </p>
                  <p>
                    Completed professional training in full-stack Java
                    development.
                  </p>
                </article>
              </div>
            </div>
          </div>
        </section>
        <section className="section project-section" id="projects">
          <div className="wrap">
            <div className="section-head">
              <p className="eyebrow">04 / SELECTED WORK</p>
              <h2>
                Projects that turn ideas <span>into products.</span>
              </h2>
            </div>
            <div className="projects">
              {projects.map((p) => (
                <article className="project" key={p.n}>
                  <div className="project-top">
                    <span>{p.n} / FEATURED PROJECT</span>
                    <Code2 size={19} />
                  </div>
                  <p className="project-type">{p.type}</p>
                  <h3>{p.title}</h3>
                  <p className="project-desc">{p.desc}</p>
                  <div className="chips">
                    {p.tech.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                  {p.link && (
                    <a
                      className="project-link"
                      href={p.link}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {p.action} <ArrowUpRight size={16} />
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="contact wrap" id="contact">
          <p className="eyebrow">05 / GET IN TOUCH</p>
          <h2>
            Have a project in mind?
            <br />
            <span>Let's build something.</span>
          </h2>
          <p className="contact-sub">
            I'm open to software development opportunities and meaningful
            collaborations.
          </p>
          <a className="primary" href="mailto:vijaybabuponnada1@gmail.com">
            Say hello <ArrowUpRight size={17} />
          </a>
          <div className="contact-details">
            <a href="mailto:vijaybabuponnada1@gmail.com">
              <Mail size={17} /> vijaybabuponnada1@gmail.com
            </a>
            <a href="tel:+919154081160">
              <Phone size={17} /> +91 9154081160
            </a>
            <a
              href="https://github.com/Vijaybabu26"
              target="_blank"
              rel="noreferrer"
            >
              <Github size={17} /> github.com/Vijaybabu26
            </a>
          </div>
        </section>
      </main>
      <footer>
        <a className="brand" href="#home">
          VB<span>.</span>
        </a>
        <p>
          Designed & built with care · © {new Date().getFullYear()} Ponnada
          Vijay Babu
        </p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}
createRoot(document.getElementById("root")).render(<App />);

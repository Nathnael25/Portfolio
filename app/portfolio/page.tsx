import React from 'react';
import './portfolio.css';
import teampay1 from '../assets/Teampay 1.png';
import teampay2 from '../assets/Teampay 2.png';
import teampay3 from '../assets/Teampay 3.png';
import cnet1 from '../assets/CNET 1.png';
import cnet2 from '../assets/CNET 2.png';
import cnet3 from '../assets/CNET 3.png';
import cnet4 from '../assets/CNET 4.png';

const PortfolioPage = () => {
  return (
    <div className="portfolio-stage">
      <div id="top" className="portfolio-container">
      <div id="home" className="section-anchor" aria-hidden="true"></div>
      <div id="about" className="section-anchor" style={{ top: "960px" }} aria-hidden="true"></div>
      <div id="services" className="section-anchor" style={{ top: "1760px" }} aria-hidden="true"></div>
      <div id="resume" className="section-anchor" style={{ top: "2810px" }} aria-hidden="true"></div>
      <div id="skills" className="section-anchor" style={{ top: "4470px" }} aria-hidden="true"></div>
      <div id="projects" className="section-anchor" style={{ top: "5495px" }} aria-hidden="true"></div>
      <div id="contact" className="section-anchor" style={{ top: "8490px" }} aria-hidden="true"></div>

      <div className="grid-line grid-line-1"></div>
      <div className="grid-line grid-line-2"></div>
      <div className="grid-line grid-line-3"></div>
      <div className="grid-line grid-line-4"></div>
      <div className="grid-line grid-line-5"></div>
      <div className="grid-line grid-line-6"></div>

      <div className="talent-title">
        <span>My </span>
        <span className="highlight">Talent</span>
      </div>
      <div className="professional-skills-title">professional skills</div>
      <div className="icon-placeholder"></div>

      <a className="nav-item home" href="#home">Home</a>
      <a className="nav-item about" href="#about">About</a>
      <a className="nav-item services" href="#services">Services</a>
      <a className="nav-item resume" href="#resume">Resume</a>
      <a className="nav-item skills" href="#skills">Skills</a>
      <a className="nav-item projects" href="#projects">Projects</a>
      <a className="nav-item contact" href="#contact">Contact</a>



      <div className="hire-me-button"></div>
      <div className="hire-me-text">Hire Me</div>

      <section className="hero-block" aria-labelledby="hero-title">
        <p className="hero-greeting">HELLO, MY NAME IS</p>
        <h1 id="hero-title" className="hero-title">
          <span className="hero-title-highlight">Nathnael</span> Kebede
        </h1>
        <p className="hero-role">Full Stack Developer</p>
        <p className="hero-copy">
          From a smart meter thesis in Addis Ababa to shipping payroll infrastructure for the UK hospitality industry — I've spent years building products that solve real problems. Next.js. FastAPI. Payment systems. AI workflows. Whatever it takes.
        </p>
      </section>

      <div className="hero-image-wrap" aria-hidden="true">
        <div className="hero-image-glow"></div>
        <div className="hero-image-frame"></div>
        <img className="hero-image" src="/nathnael-profile.jpg" alt="Nathnael Kebede profile" />
      </div>

      <section className="about-block" aria-labelledby="about-title">
        <p className="about-kicker">About Me</p>
        <h2 id="about-title" className="about-title">
          Career Highlights
        </h2>
        <ul className="about-list">
          <li>
            Building TeamPay, a UK hospitality payroll platform with Next.js,
            FastAPI, and PostgreSQL (Aug 2025 - Apr 2026).
          </li>
          <li>
            Delivered StringBay marketplace with real-time chat, OAuth/JWT auth,
            and payment integrations (May 2025 - Nov 2025).
          </li>
          <li>
            Built and reviewed production-level Python/JS solutions as Software
            Engineer (AI Optimization) at DataAnnotation (Jan 2024 - Jul 2025).
          </li>
          <li>
            Shipped multi-vertical booking systems serving 10,000+ users at CNET
            Technologies (Oct 2023 - Jan 2024).
          </li>
        </ul>
      </section>

      <section className="services-block" aria-labelledby="services-title">
        <p className="services-kicker">What I Do</p>
        <h2 id="services-title" className="services-title-main">Services From My Career</h2>
        <div className="services-grid">
          <article className="service-card">
            <h3>Full Stack Product Development</h3>
            <p>Next.js, React, FastAPI and PostgreSQL systems for real business workflows.</p>
          </article>
          <article className="service-card">
            <h3>API and Third-Party Integrations</h3>
            <p>Secure API design and integrations such as Xero, Rotaready, and OAuth providers.</p>
          </article>
          <article className="service-card">
            <h3>Payments and Transaction Flows</h3>
            <p>Implementation of Chapa, SantimPay, Telebirr, and ET Switch with webhook verification.</p>
          </article>
          <article className="service-card">
            <h3>Realtime and AI Experiences</h3>
            <p>WebSocket chat systems and AI assistants for support, validation, and workflow automation.</p>
          </article>
        </div>
      </section>

      <div className="divider-1"></div>

      <div className="resume-title">
        <span>My </span>
        <span className="highlight">Resume</span>
      </div>
      <div className="latest-works-title">Latest Works</div>

      <div className="problem-solutions-title">
        <span>Career </span>
        <span className="highlight">Journey</span>
        <span><br/>Education & Experience</span>
      </div>
      <div className="explore-projects-title">
        <span>Explore My Popular </span>
        <span className="highlight">Projects</span>
      </div>

      <div className="icon-placeholder-2"></div>

      <section className="resume-modern" aria-labelledby="resume-modern-title">
        <h3 id="resume-modern-title">My Resume</h3>
        <div className="resume-modern-columns">
          <div className="resume-modern-column">
            <h4>Education</h4>
            <article className="resume-card">
              <p className="resume-date">Sep 2018 - Jun 2023</p>
              <h5>Addis Ababa University (AAiT)</h5>
              <p className="resume-role">BSc Electrical and Computer Engineering</p>
              <p>
                Relevant courses: digital logic design, computer architecture,
                communication systems, operating systems, microprocessors, and
                digital signal processing.
              </p>
            </article>
          </div>

          <div className="resume-modern-column">
            <h4>Experience</h4>
            <article className="resume-card">
              <p className="resume-date">Aug 2025 - Apr 2026</p>
              <h5>TeamPay (UK Hospitality Payroll Platform)</h5>
              <p className="resume-role">Full Stack Developer</p>
              <p>
                Built payroll workflow systems using Next.js, Tailwind, FastAPI,
                and PostgreSQL, including integrations with Xero and Rotaready.
              </p>
            </article>
            <article className="resume-card">
              <p className="resume-date">May 2025 - Nov 2025</p>
              <h5>StringBay Music Marketplace</h5>
              <p className="resume-role">Full Stack Developer</p>
              <p>
                Delivered real-time marketplace features with WebSocket chat,
                OAuth/JWT auth, and Chapa/SantimPay payment pipelines.
              </p>
            </article>
            <article className="resume-card">
              <p className="resume-date">Jan 2024 - Jul 2025</p>
              <h5>DataAnnotation (Remote)</h5>
              <p className="resume-role">Software Engineer (AI Optimization)</p>
              <p>
                Authored and validated Python/JS challenges, improving quality,
                correctness, and hidden-test pass rates of generated solutions.
              </p>
            </article>
            <article className="resume-card">
              <p className="resume-date">Oct 2023 - Jan 2024</p>
              <h5>CNET Technologies</h5>
              <p className="resume-role">Frontend Engineer</p>
              <p>
                Built booking and payment systems used by 10,000+ users with
                real-time availability, dynamic pricing, and i18n support.
              </p>
            </article>
          </div>
        </div>
      </section>

      <div className="divider-2"></div>
      <div className="divider-3"></div>
      <div className="divider-4"></div>
      <div className="divider-5"></div>
      <div className="divider-6"></div>
      <div className="divider-7"></div>
      <div className="divider-8"></div>
      <div className="divider-9"></div>
      <div className="divider-10"></div>
      <div className="divider-11"></div>

      <div className="vertical-divider-1"></div>
      <div className="vertical-divider-2"></div>
      <div className="vertical-divider-3"></div>
      <div className="vertical-divider-4"></div>
      <div className="vertical-divider-5"></div>
      <div className="vertical-divider-6"></div>
      <div className="vertical-divider-7"></div>
      <div className="vertical-divider-8"></div>
      <div className="vertical-divider-9"></div>

      <div className="section-title education">Education</div>
      <div className="section-title experience">Experience</div>

      <div className="education-item">Addis Ababa University</div>
      <div className="experience-item">TeamPay (UK, Remote)</div>
      <div className="education-item-2">Electrical and Computer Engineering<br/>(AAiT)</div>
      <div className="experience-item-2">StringBay Music Marketplace</div>
      <div className="experience-item-3">DataAnnotation (USA Remote)</div>
      <div className="experience-item-4">CNET Technologies</div>
      <div className="experience-item-5">Smart Electric Meter Thesis</div>
      <div className="experience-item-6">Next.js + FastAPI Systems</div>
      <div className="experience-item-7">Payments and AI Integrations</div>

      <div className="education-subtitle">BSc Electrical and Computer Engineering</div>
      <div className="experience-subtitle">Full Stack Developer</div>
      <div className="date-1">Sep 2018 - Jun 2023</div>
      <div className="date-2">
        <span>Aug 2025 - Apr 2026</span>
      </div>

      <div className="education-description">Relevant study areas included digital logic design, computer architecture,<br/>operating systems, communication systems, microprocessors,<br/>and digital signal processing.</div>
      <div className="experience-description">Built payroll, marketplace, and booking systems with real business impact;<br/>implemented role-based access, real-time features, payment pipelines,<br/>and third-party integrations across multiple products.</div>

      <div className="circle-1"></div>
      <div className="circle-2"></div>
      <div className="circle-3"></div>
      <div className="circle-4"></div>
      <div className="circle-5"></div>
      <div className="circle-6"></div>
      <div className="circle-7"></div>
      <div className="circle-8"></div>
      <div className="circle-9"></div>

      <div className="line-1"></div>
      <div className="line-2"></div>
      <div className="line-3"></div>
      <div className="line-4"></div>
      <div className="line-5"></div>
      <div className="line-6"></div>
      <div className="line-7"></div>

      <div className="line-vertical-1"></div>
      <div className="line-vertical-2"></div>
      <div className="line-vertical-3"></div>
      <div className="line-vertical-4"></div>
      <div className="line-vertical-5"></div>
      <div className="line-vertical-6"></div>
      <div className="line-vertical-7"></div>

      <div className="line-8"></div>
      <div className="line-9"></div>

      <section className="skills-modern" aria-label="Professional skills">
        <article className="skill-tile"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt="JavaScript" /><span>JavaScript</span></article>
        <article className="skill-tile"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" alt="TypeScript" /><span>TypeScript</span></article>
        <article className="skill-tile"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" alt="Python" /><span>Python</span></article>
        <article className="skill-tile"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" alt="C++" /><span>C++</span></article>

        <article className="skill-tile"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="ReactJS" /><span>ReactJS</span></article>
        <article className="skill-tile"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" alt="Next.js" /><span>Next.js</span></article>
        <article className="skill-tile"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg" alt="FastAPI" /><span>FastAPI</span></article>
        <article className="skill-tile"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" alt="Node.js" /><span>Node.js</span></article>

        <article className="skill-tile"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" alt="PostgreSQL" /><span>PostgreSQL</span></article>
        <article className="skill-tile"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" alt="MySQL" /><span>MySQL</span></article>
        <article className="skill-tile"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" alt="NoSQL" /><span>NoSQL</span></article>
        <article className="skill-tile"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" alt="Git" /><span>Git</span></article>

        <article className="skill-tile"><span className="skill-badge">RR</span><span>Rotaready</span></article>
        <article className="skill-tile"><span className="skill-badge">CH</span><span>Chapa</span></article>
        <article className="skill-tile"><span className="skill-badge">SP</span><span>SantimPay</span></article>
        <article className="skill-tile"><span className="skill-badge">TB</span><span>Telebirr</span></article>
        <article className="skill-tile"><span className="skill-badge">ET</span><span>ET Switch</span></article>
      </section>

      <section className="projects-modern" aria-label="Latest projects">
        <article className="project-featured">
          <div className="project-copy">
            <p className="project-kind">Featured Project</p>
            <h3>TeamPay Payroll Platform</h3>
            <p>
              One project, multiple pages. Built end-to-end payroll workflows for UK
              hospitality with Next.js, FastAPI, PostgreSQL, Xero, and Rotaready integrations.
            </p>
            <a
              className="project-cta"
              href="https://www.team-pay.co.uk/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit TeamPay Site
            </a>
          </div>
          <div className="project-gallery">
            <img src={teampay1.src} alt="TeamPay dashboard page" />
            <img src={teampay2.src} alt="TeamPay landing page" />
            <img src={teampay3.src} alt="TeamPay working hours page" />
          </div>
        </article>

        <article className="project-featured project-featured-alt">
          <div className="project-copy">
            <p className="project-kind">Featured Project</p>
            <h3>CNET Multi-Vertical Booking Platform</h3>
            <p>
              One project, multiple service pages. Booking ecosystem for hotels,
              cinema, bus, events, spa, and stadium services with real-time availability.
            </p>
            <a
              className="project-cta"
              href="https://et.hulubeje.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit CNET Site
            </a>
          </div>
          <div className="project-gallery project-gallery-grid">
            <img src={cnet1.src} alt="CNET page 1" />
            <img src={cnet2.src} alt="CNET page 2" />
            <img src={cnet3.src} alt="CNET page 3" />
            <img src={cnet4.src} alt="CNET page 4" />
          </div>
        </article>

        <div className="project-grid-small">
          <article className="project-small">
            <p className="project-kind">Marketplace Platform</p>
            <h4>StringBay Music Marketplace</h4>
            <p>
              Full marketplace with role-based access, real-time chat, and verified
              payment flows using Chapa and SantimPay.
            </p>
          </article>
          <article className="project-small">
            <p className="project-kind">IoT + Web Platform</p>
            <h4>Smart Electric Meter System</h4>
            <p>
              IoT-based smart meter with cloud API, billing backend, and dashboard
              for real-time energy tracking and payments.
            </p>
          </article>
        </div>
      </section>

      <div className="view-more-button"></div>
      <div className="view-more-text">View More Projects</div>
      <div className="view-more-icon">
        <div className="icon-arrow"></div>
      </div>

      <div className="footer"></div>
      <div className="footer-text">
        <span>Copyright @2026, </span>
        <span className="footer-highlight">Nathnael Kebede.</span>
        <span> All Rights Reserved</span>
      </div>
      <div className="footer-nav-about">About</div>
      <div className="footer-nav-services">Services</div>
      <div className="footer-nav-resume">Resume</div>
      <div className="footer-nav-skills">Skills</div>
      <div className="footer-nav-projects">Projects</div>

      <div className="footer-icon-box"></div>
      <div className="footer-icon">
        <div className="footer-icon-part-1"></div>
        <div className="footer-icon-part-2"></div>
      </div>

      <a className="back-to-top" href="#top" aria-label="Back to top">
        Top
      </a>
      </div>
    </div>
  );
};

export default PortfolioPage;

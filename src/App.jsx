import "./App.css";

/* =====================================================
   EXPERIENCE
===================================================== */

const experience = [
  {
    date: "Jan 2025 — Present",
    role: "SAP Engineer",
    company: "Verka Plant · Chandigarh",
    text: "Working with SAP across production, procurement, inventory and business operations. Handling BOMs, recipes, material, customer and vendor masters, purchase orders, sales orders and promotion orders. Also preparing MIS reports using Excel, VLOOKUP and Pivot Tables while coordinating with Production, Stores, Purchase and Quality teams.",
  },

  {
    date: "Part Time",
    role: "Software Developer",
    company: "Part-Time Development",
    text: "Working on software development alongside my professional role, building practical applications and backend solutions using Java, Spring Boot, REST APIs, databases and modern development tools.",
  },

  {
    date: "Freelance",
    role: "Freelance Developer & Designer",
    company: "Independent",
    text: "Working independently on freelance projects involving websites, software solutions, graphic design, social media creatives and digital content, combining development skills with creative design.",
  },

  {
    date: "Nov 2024 — Nov 2025",
    role: "Software Developer",
    company: "Minquake Technologies Pvt. Ltd.",
    text: "Worked on backend development using Java and Spring Boot. Built REST APIs and worked with Spring Security, JWT, RBAC, JPA, Hibernate, MySQL and Redis. Also used Git, Maven, Postman and Docker while developing authentication, registration, login and role-based access features.",
  },
];


/* =====================================================
   PROJECTS
===================================================== */

const projects = [
  {
    title: "SAKHI",
    type: "Full Stack • E-Commerce Platform",
    tech: "Java · Spring Boot · MySQL · JavaScript · REST API",
    emoji: "🪡",
  },

  {
    title: "SecureAccess",
    type: "Backend • Security",
    tech: "Java · Spring Boot · JWT · MySQL",
    emoji: "🔐",
  },

  {
    title: "Payment Integration",
    type: "Backend • Microservices",
    tech: "Spring Boot · Redis · JWT",
    emoji: "💳",
  },

  {
    title: "Masala Magic",
    type: "Frontend • Responsive Web",
    tech: "HTML · CSS · JavaScript",
    emoji: "🌶️",
  },

  {
    title: "Expense Tracker",
    type: "Full Stack • Finance",
    tech: "Java · Spring Boot · MySQL · REST API",
    emoji: "💰",
  },
];


/* =====================================================
   SKILLS
===================================================== */

const skills = [
  // ☕ Programming
  "Java",
  "Core Java",
  "Python",
  "SQL",
  "JavaScript",

  // ⚙️ Backend
  "Spring Boot",
  "Spring MVC",
  "Spring Security",
  "JPA",
  "Hibernate",
  "REST APIs",
  "Microservices",
  "JWT",
  "RBAC",

  // 🗄️ Database & Caching
  "MySQL",
  "Redis",

  // 🛠️ Development Tools
  "Git",
  "GitHub",
  "Postman",
  "Maven",
  "Docker",
  "Jenkins",

  // 💻 Frontend
  "HTML",
  "CSS",
  "React",
  "Responsive Design",

  // 📊 SAP & Business
  "SAP",
  "SAP MM",
  "BOM",
  "Recipes",
  "Material Master",
  "Vendor Master",
  "Customer Master",
  "Purchase Orders",
  "Sales Orders",
  "Promotion Orders",
  "MIS Reporting",
  "VLOOKUP",
  "Pivot Tables",
  "MS Excel",

  // 🧠 Architecture
  "System Design",
  "OOP",
  "Data Structures",
  "Problem Solving",

  // 🎨 Creative
  "Graphic Design",
  "UI Design",
  "Branding",
  "Social Media Design",
  "Embroidery",
];


/* =====================================================
   APP
===================================================== */

function App() {
  return (
    <div className="portfolio">

      {/* =================================================
          FLOATING DECORATIONS
      ================================================= */}

      <div className="sparkle s1">✦</div>
      <div className="sparkle s2">✧</div>
      <div className="arrow">↘</div>


      {/* =================================================
          SIDEBAR
      ================================================= */}

      <aside className="sidebar">

        <div className="profile">
          <div className="avatar">ND</div>
        </div>


        <nav>
          <a href="#home" className="active">
            ⌂ <span>Dashboard</span>
          </a>

          <a href="#about">
            ♡ <span>About Me</span>
          </a>

          <a href="#experience">
            ✦ <span>Experience</span>
          </a>

          <a href="#projects">
            ▣ <span>Projects</span>
          </a>

          <a href="#skills">
            ✎ <span>Skills</span>
          </a>

          <a href="#contact">
            ✉ <span>Contact</span>
          </a>
        </nav>


        <div className="resume-card">

          <div className="crown">♛</div>

          <h4>My Resume</h4>

          <p>
            Want to know more about me?
          </p>

          <button>
            Download CV ↗
          </button>

        </div>

      </aside>


      {/* =================================================
          MAIN
      ================================================= */}

      <main className="main">


        {/* =================================================
            HEADER
        ================================================= */}

        <header className="topbar">

          <div>
            <span className="tiny-label"></span>

            <h1>
              MY PORTFOLIO ✨
            </h1>
          </div>


          <div className="search">
            🔍
            <span>
              Search my work...
            </span>
          </div>


          <div className="top-icons">
            <span>♡</span>
            <span>☼</span>
          </div>

        </header>


        {/* =================================================
            HERO
        ================================================= */}

        <section id="home" className="hero">

          <div className="hero-text">

            <span className="hello">
              HELLO THERE! 👋
            </span>


            <h2>
              I'm <span>Nikita</span>
              <br />
              <strong>
                a Software Developer.
              </strong>
            </h2>


            <p>
              I build clean, scalable and practical software experiences
              with Java, Spring Boot and modern technologies.
            </p>


            <div className="hero-buttons">

              <a
                href="#projects"
                className="primary-btn"
              >
                View My Work →
              </a>


              <a
                href="#contact"
                className="secondary-btn"
              >
                Let's Talk
              </a>

            </div>

          </div>


          <div className="hero-art">

            <div className="blob"></div>


            <div className="photo-card">
              <img
                src="/nikita.jpg"
                alt="Nikita"
              />
            </div>


            <div className="sticker">
              ☕
              <br />
              code
              <br />
              repeat
            </div>

          </div>

        </section>


        {/* =================================================
            STATS
        ================================================= */}

        <section className="stats">


          <div className="stat stat-1">

            <div className="stat-icon">
              💻
            </div>

            <div>

              <small>
                ABOUT MY WORK
              </small>

              <h3>
                Software Developer
              </h3>

              <p>
                I build reliable applications and work on
                backend development and practical solutions.
              </p>

            </div>

          </div>


          <div className="stat stat-2">

            <div className="stat-icon">
              ⚙️
            </div>

            <div>

              <small>
                CORE DEVELOPMENT
              </small>

              <h3>
                Java · Spring Boot
              </h3>

              <p>
                Working with Java, Spring Boot, REST APIs,
                Spring Security, JPA and Hibernate.
              </p>

            </div>

          </div>


          <div className="stat stat-3">

            <div className="stat-icon">
              🧩
            </div>

            <div>

              <small>
                BACKEND & SYSTEMS
              </small>

              <h3>
                APIs · Microservices
              </h3>

              <p>
                Exploring scalable architectures, clean code,
                databases and maintainable backend systems.
              </p>

            </div>

          </div>


          <div className="stat stat-4">

            <div className="stat-icon">
              📊
            </div>

            <div>

              <small>
                BUSINESS TECHNOLOGY
              </small>

              <h3>
                SAP
              </h3>

              <p>
                Learning SAP concepts and understanding how
                enterprise software supports business processes.
              </p>

            </div>

          </div>


          <div className="stat stat-5">

            <div className="stat-icon">
              🎨
            </div>

            <div>

              <small>
                CREATIVE SIDE
              </small>

              <h3>
                Graphic Designer
              </h3>

              <p>
                Creating clean visuals, social media designs,
                layouts and creative digital content.
              </p>

            </div>

          </div>


          <div className="stat stat-6">

            <div className="stat-icon">
              🖌️
            </div>

            <div>

              <small>
                DESIGN & VISUALS
              </small>

              <h3>
                UI · Branding · Visuals
              </h3>

              <p>
                Exploring typography, color combinations,
                composition and visual storytelling.
              </p>

            </div>

          </div>


          <div className="stat stat-7">

            <div className="stat-icon">
              📱
            </div>

            <div>

              <small>
                DIGITAL CONTENT
              </small>

              <h3>
                Social Media Design
              </h3>

              <p>
                Designing posts, stories, promotional creatives
                and aesthetic digital content.
              </p>

            </div>

          </div>


          <div className="stat stat-8">

            <div className="stat-icon">
              📚
            </div>

            <div>

              <small>
                LEARNING JOURNEY
              </small>

              <h3>
                Always Learning
              </h3>

              <p>
                Currently expanding my skills across software
                development, SAP, design and new technologies.
              </p>

            </div>

          </div>


        </section>


        {/* =================================================
            ABOUT
        ================================================= */}

        <section
          id="about"
          className="section-grid"
        >

          <div className="section-title">

            <span>
              01
            </span>

            <h2>
              A <br />
              little<br />
              <b>about me</b> ✨
            </h2>

          </div>


          <div className="about-card">

            <div className="note-tape"></div>


            <div className="about-preview">

              <p>
                Hey! I'm <strong>Nikita Dhiman</strong> 👋 — a Software Developer
                with a creative side. I enjoy building things, solving problems
                and turning ideas into something that actually works.
              </p>


              <div className="mini-tags">

                <span>
                  💻 Software Developer
                </span>

                <span>
                  🎨 Graphic Designer
                </span>

                <span>
                  📊 SAP Learner
                </span>

                <span>
                  🧵 Embroidery
                </span>

              </div>

            </div>


            <div className="about-more">

              <p>
                On the development side, I work with
                <strong>
                  {" "}Java, Spring Boot, REST APIs, Spring Security,
                  JPA, Hibernate, MySQL and Redis
                </strong>.
                I'm also exploring microservices, system design and SAP
                to understand both the technical and business side of software.
              </p>


              <p>
                Outside coding, I'm very much into the creative world too 🎨.
                I work on <strong>
                  graphic designing, UI ideas, branding,
                  social media creatives and visual content
                </strong>.
              </p>


              <p>
                I also enjoy <strong>
                  embroidery and handmade creative work
                </strong> —
                experimenting with designs, colours and ideas and turning
                something simple into something unique.
              </p>


              <p>
                Basically, my interests are a mix of <strong>
                  code + creativity
                </strong>.
                One day I'm working on an API or learning SAP, the next I'm
                designing a creative, exploring a new visual idea or working
                on embroidery. ✨
              </p>


              <p>
                I'm always learning, experimenting and adding something new
                to my skill set. I believe the best work happens when
                technology, creativity and curiosity come together.
              </p>


              <div className="mini-tags expanded-tags">

                <span>
                  ☕ Java & Spring
                </span>

                <span>
                  ⚙️ Backend Development
                </span>

                <span>
                  📊 SAP
                </span>

                <span>
                  🎨 UI & Branding
                </span>

                <span>
                  📱 Social Media
                </span>

                <span>
                  🧵 Handmade Art
                </span>

                <span>
                  🧠 Problem Solver
                </span>

                <span>
                  ✨ Always Learning
                </span>

              </div>

            </div>


            <button
              className="about-toggle"
              onClick={(e) => {
                e.currentTarget
                  .closest(".about-card")
                  .classList.toggle("expanded");
              }}
            >

              <span className="read-text">
                Read more
              </span>

              <span className="read-icon">
                +
              </span>

            </button>

          </div>

        </section>


        {/* =================================================
            EXPERIENCE
        ================================================= */}

        <section
          id="experience"
          className="experience-section"
        >

          <div className="section-heading">

            <div>

              <span>
                02 — EXPERIENCE
              </span>

              <h2>
                Where I've been <span>→</span>
              </h2>

            </div>


            <div className="little-note">
              currently building things ✍️
            </div>

          </div>


          <div className="timeline">

            {experience.map((item, index) => (

              <div
                className="experience-card"
                key={index}
              >

                <div className="timeline-dot"></div>


                <div className="experience-date">
                  {item.date}
                </div>


                <div className="experience-content">

                  <span className="work-label">
                    EXPERIENCE
                  </span>

                  <h3>
                    {item.role}
                  </h3>

                  <h4>
                    {item.company}
                  </h4>

                  <p>
                    {item.text}
                  </p>

                </div>


                <div className="card-arrow">
                  ↗
                </div>

              </div>

            ))}

          </div>

        </section>


        {/* =================================================
            PROJECTS
        ================================================= */}

        <section
          id="projects"
          className="projects-section"
        >

          <div className="section-heading">

            <div>

              <span>
                03 — PROJECTS
              </span>

              <h2>
                Things I've <span>built.</span> ✨
              </h2>

            </div>


            <div className="little-note">
              code + creativity ✍️
            </div>

          </div>


          <div className="projects-grid">

            {projects.map((project, index) => (

              <div
                className={`project-card project-${index}`}
                key={project.title}
              >


                {/* PROJECT TOP */}

                <div className="project-top">

                  <span>
                    {index === 0
                      ? "IN PROGRESS"
                      : project.type.split(" • ")[0]}
                  </span>


                  <button
                    type="button"
                    aria-label="Project options"
                  >
                    •••
                  </button>

                </div>


                {/* PROJECT ICON */}

                <div className="project-icon">

                  {index === 0 ? (

                    <img
                      src="/sakhi.png"
                      alt="SAKHI embroidery logo"
                    />

                  ) : (

                    <span>
                      {project.emoji}
                    </span>

                  )}

                </div>


                {/* PROJECT TITLE */}

                <h3>
                  {project.title}
                </h3>


                {/* PROJECT TYPE */}

                <p>
                  {project.type}
                </p>


                {/* DIVIDER */}

                <div className="project-line"></div>


                {/* TECHNOLOGIES */}

                <p className="project-tech">
                  {project.tech}
                </p>


                {/* VIEW PROJECT */}

                <div className="view-project">

                  <span>
                    View Project
                  </span>

                  <span>
                    →
                  </span>

                </div>


              </div>

            ))}

          </div>

        </section>


        {/* =================================================
            SKILLS
        ================================================= */}

        <section
          id="skills"
          className="skills-section"
        >

          <div className="skills-header">

            <span>
              04 — TOOLBOX
            </span>

            <h2>
              Things I <span>know.</span> 🛠️
            </h2>

          </div>


          <div className="skills-card">

            {skills.map((skill, index) => (

              <span
                key={skill}
                className={`skill skill-${index % 5}`}
              >
                {skill}
              </span>

            ))}

          </div>

        </section>


{/* =================================================
    EDUCATION
===================================================== */}

<section className="education">

  <div className="education-heading">

    <span>
      05 — EDUCATION
    </span>

    <h2>
      My learning <span>journey.</span> 🎓
    </h2>

  </div>


  <div className="education-grid">


    {/* DTP DIPLOMA */}

    <div className="education-card">

      <span className="edu-year">
        2025 — 2026
      </span>

      <div className="edu-icon">
        💻
      </div>

      <h3>
        DDT Diploma
      </h3>

      <h4>
        Diploma in Dairy Technology
      </h4>

      <p>
        Dairy Products
      </p>

    </div>


    {/* POST GRADUATION */}

    <div className="education-card">

      <span className="edu-year">
        2022 — 2024
      </span>

      <div className="edu-icon">
        🎓
      </div>

      <h3>
        MCA
      </h3>

      <h4>
        Chaudhary Devi Lal University
      </h4>

      <p>
        Sirsa, Haryana
      </p>

      <strong>
        74%
      </strong>

    </div>


    {/* GRADUATION */}

    <div className="education-card">

      <span className="edu-year">
        2018 — 2021
      </span>

      <div className="edu-icon">
        🎓
      </div>

      <h3>
        B.A.
      </h3>

      <h4>
        Arya PG College
      </h4>

      <p>
        Panipat, Haryana
      </p>

      <strong>
        69%
      </strong>

    </div>


    {/* 12th */}

    <div className="education-card">

      <span className="edu-year">
        12th
      </span>

      <div className="edu-icon">
        📚
      </div>

      <h3>
        Senior Secondary
      </h3>

      <h4>
        Class 12th
      </h4>

      <p>
        Haryana
      </p>

    </div>


    {/* 10th */}

    <div className="education-card">

      <span className="edu-year">
        10th
      </span>

      <div className="edu-icon">
        📖
      </div>

      <h3>
        Secondary
      </h3>

      <h4>
        Class 10th
      </h4>

      <p>
        Haryana
      </p>

    </div>


  </div>

</section>
{/* =================================================
    CONTACT
===================================================== */}

<section
  id="contact"
  className="contact"
>

  <div className="contact-star">
    ✦
  </div>


  {/* ================= LEFT SIDE ================= */}

  <div className="contact-content">

    <span>
      06 — LET'S CONNECT
    </span>


    <h2>
      Have an idea?
      <br />
      <strong>
        Let's build it.
      </strong> 💌
    </h2>


    <p>
      I'm always open to interesting conversations,
      opportunities and cool projects.
    </p>


    {/* SOCIAL LINKS */}

    <div className="socials">

      <a
        href="https://github.com/YOUR-GITHUB-USERNAME"
        target="_blank"
        rel="noopener noreferrer"
      >
        GitHub ↗
      </a>


      <a
        href="https://www.linkedin.com/in/YOUR-LINKEDIN-USERNAME/"
        target="_blank"
        rel="noopener noreferrer"
      >
        LinkedIn ↗
      </a>


      <a
        href="mailto:yourmail@example.com"
      >
        Email ✉
      </a>

    </div>

  </div>


  {/* ================= RIGHT SIDE — MESSAGE BOX ================= */}

  <div className="contact-form">

    <div className="form-note">
      ✍️ drop me a message
    </div>


    <input
      type="text"
      id="contact-name"
      placeholder="Your name ✨"
    />


    <input
      type="email"
      id="contact-email"
      placeholder="Your email 💌"
    />


    <textarea
      id="contact-message"
      placeholder="Tell me what's on your mind..."
      rows="4"
    ></textarea>


    <button
      type="button"
      className="whatsapp-button"
      onClick={() => {

        const name =
          document.getElementById("contact-name").value.trim();

        const email =
          document.getElementById("contact-email").value.trim();

        const message =
          document.getElementById("contact-message").value.trim();


        if (!name || !message) {
          alert("Please enter your name and message 😊");
          return;
        }


        const whatsappMessage =
          `Hi Nikita! 👋\n\n` +
          `Name: ${name}\n` +
          `Email: ${email || "Not provided"}\n\n` +
          `Message:\n${message}`;


        const whatsappNumber = "91XXXXXXXXXX";


        window.open(
          `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`,
          "_blank"
        );

      }}
    >
      Send on WhatsApp 💚 ↗
    </button>

  </div>

</section>


{/* =================================================
    FOOTER
===================================================== */}

<footer>

  <span>
    Designed & built with ☕ by Nikita
  </span>

  <span>
    © 2026
  </span>

</footer>
      </main>

    </div>
  );
}


export default App;
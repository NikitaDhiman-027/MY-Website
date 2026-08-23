import "./Resume.css";

function Resume() {
    return (
        <div className="resume-page">

            {/* TOP BUTTONS */}
            <div className="resume-actions">
                <a href="/">← Back to my diary</a>
                <button onClick={() => window.print()}>
                    Download Resume
                </button>
            </div>

            <main className="resume">

                {/* ================= HEADER ================= */}

                <header className="resume-header">

                    <div className="header-decoration decoration-left">
                        ≋
                    </div>

                    <div className="profile-photo">
                        <div className="photo-circle">
                            ND
                        </div>
                    </div>

                    <div className="header-main">

                        <p className="hello">
                            HELLO, I'M
                        </p>

                        <h1>
                            Nikita Dhiman
                        </h1>

                        <h2>
                            Java Developer
                        </h2>

                        <div className="header-line">
                            ♥
                        </div>

                        <p className="intro">
                            Software developer with experience in Java,
                            Spring Boot, backend development and application
                            development. Experienced in building reliable
                            backend applications and REST APIs.
                        </p>

                    </div>

                    <div className="header-decoration decoration-right">
                        ✦ ✧
                    </div>

                </header>


                {/* ================= TWO COLUMN ================= */}

                <div className="resume-columns">

                    {/* ================= LEFT COLUMN ================= */}

                    <div className="resume-column">


                        {/* ABOUT ME */}

                        <section className="info-card about-card">

                            <div className="card-title">

                                <div className="card-icon">
                                    ✦
                                </div>

                                <h3>
                                    About Me
                                </h3>

                            </div>

                            <p>
                                Software developer with experience in Java,
                                Spring Boot, backend development and application
                                development.
                            </p>

                            <p>
                                Experienced in building REST APIs,
                                authentication systems and database-driven
                                applications using modern backend technologies.
                            </p>

                            <p>
                                Interested in building reliable software and
                                continuously expanding technical skills.
                            </p>

                        </section>


                        {/* LANGUAGES */}

                        <section className="info-card language-card">

                            <div className="card-title">

                                <div className="card-icon">
                                    Aa
                                </div>

                                <h3>
                                    Language
                                </h3>

                            </div>

                            <ul className="simple-list">

                                <li>Hindi — Native</li>

                                <li>English — Professional</li>

                            </ul>

                        </section>


                        {/* EXPERIENCE */}

                        <section className="info-card experience-card">

                            <div className="card-title">

                                <div className="card-icon">
                                    💼
                                </div>

                                <h3>
                                    Work Experience
                                </h3>

                            </div>


                            <div className="experience">

                                <div className="experience-head">

                                    <div>
                                        <h4>
                                            SAP Engineer
                                        </h4>

                                        <strong>
                                            Verka · Chandigarh
                                        </strong>
                                    </div>

                                    <span>
                    Jan 2026<br />
                    Present
                  </span>

                                </div>

                                <ul>
                                    <li>
                                        Supporting SAP operations and business
                                        process activities.
                                    </li>

                                    <li>
                                        Assisting with day-to-day SAP activities
                                        and business support.
                                    </li>

                                    <li>
                                        Coordinating with users and teams for
                                        operational requirements.
                                    </li>
                                </ul>

                            </div>


                            <div className="experience">

                                <div className="experience-head">

                                    <div>
                                        <h4>
                                            Software Developer
                                        </h4>

                                        <strong>
                                            Pisoft Informatics Pvt. Ltd.
                                        </strong>
                                    </div>

                                    <span>
                    Jun 2025<br />
                    Nov 2025
                  </span>

                                </div>

                                <ul>
                                    <li>
                                        Worked on software development and
                                        application features.
                                    </li>

                                    <li>
                                        Worked with backend development and
                                        programming concepts.
                                    </li>

                                    <li>
                                        Assisted in developing and maintaining
                                        application functionality.
                                    </li>
                                </ul>

                            </div>


                            <div className="experience">

                                <div className="experience-head">

                                    <div>
                                        <h4>
                                            Java Developer
                                        </h4>

                                        <strong>
                                            Minquake Technologies Pvt. Ltd.
                                        </strong>
                                    </div>

                                    <span>
                    Nov 2024<br />
                    Apr 2025
                  </span>

                                </div>

                                <ul>
                                    <li>
                                        Developed backend functionality using
                                        Java and Spring Boot.
                                    </li>

                                    <li>
                                        Worked with REST APIs, database operations
                                        and application development.
                                    </li>
                                </ul>

                            </div>

                        </section>


                        {/* TRAINING */}

                        <section className="info-card training-card">

                            <div className="card-title">

                                <div className="card-icon">
                                    ★
                                </div>

                                <h3>
                                    Training
                                </h3>

                            </div>

                            <h4>
                                Java Developer Trainee
                            </h4>

                            <strong>
                                HulkHire Tech
                            </strong>

                            <p>
                                Java · Spring Boot · Microservices ·
                                Spring Security · Redis · ActiveMQ ·
                                Git · Jenkins
                            </p>

                        </section>

                    </div>


                    {/* ================= RIGHT COLUMN ================= */}

                    <div className="resume-column">


                        {/* EDUCATION */}

                        <section className="info-card education-card">

                            <div className="card-title">

                                <div className="card-icon">
                                    🎓
                                </div>

                                <h3>
                                    Education
                                </h3>

                            </div>


                            <div className="education">

                                <div className="education-year">
                                    2022 — 2024
                                </div>

                                <h4>
                                    Master of Computer Applications
                                </h4>

                                <p>
                                    Chaudhary Devi Lal University,
                                    Sirsa, Haryana
                                </p>

                                <span className="percentage">
                  74%
                </span>

                            </div>


                            <div className="education">

                                <div className="education-year">
                                    2018 — 2021
                                </div>

                                <h4>
                                    Bachelor of Arts
                                </h4>

                                <p>
                                    Arya PG College,
                                    Panipat, Haryana
                                </p>

                                <span className="percentage">
                  69%
                </span>

                            </div>


                            <div className="education">

                                <div className="education-year">
                                    2018
                                </div>

                                <h4>
                                    XII
                                </h4>

                                <p>
                                    Government Senior Secondary School
                                </p>

                                <p>
                                    Affiliated to H.B.S.E. Board
                                </p>

                            </div>

                        </section>


                        {/* SKILLS */}

                        <section className="info-card skills-card">

                            <div className="card-title">

                                <div className="card-icon">
                                    ✎
                                </div>

                                <h3>
                                    Skills
                                </h3>

                            </div>

                            <div className="skills-list">

                                <span>Java</span>
                                <span>Core Java</span>
                                <span>Spring Boot</span>
                                <span>Spring MVC</span>
                                <span>Spring Security</span>
                                <span>Hibernate</span>
                                <span>JPA</span>
                                <span>REST APIs</span>
                                <span>Microservices</span>
                                <span>JWT</span>
                                <span>MySQL</span>
                                <span>Redis</span>
                                <span>Git</span>
                                <span>GitHub</span>
                                <span>Postman</span>
                                <span>Maven</span>
                                <span>Docker</span>
                                <span>Jenkins</span>

                            </div>

                        </section>


                        {/* PROJECTS */}

                        <section className="info-card projects-card">

                            <div className="card-title">

                                <div className="card-icon">
                                    ◈
                                </div>

                                <h3>
                                    Projects
                                </h3>

                            </div>


                            <div className="project">

                                <h4>
                                    SecureAccess
                                </h4>

                                <span>
                  Spring Boot · JWT · MySQL
                </span>

                                <p>
                                    User authentication and authorization
                                    system using JWT, BCrypt and role-based
                                    access control.
                                </p>

                            </div>


                            <div className="project">

                                <h4>
                                    Payment Integration System
                                </h4>

                                <span>
                  Microservices · Redis · ActiveMQ
                </span>

                                <p>
                                    Microservices-based payment system involving
                                    payment validation, processing and provider
                                    services.
                                </p>

                            </div>


                            <div className="project">

                                <h4>
                                    Masala Magic
                                </h4>

                                <span>
                  HTML · CSS · JavaScript
                </span>

                                <p>
                                    Food website and portfolio project.
                                </p>

                            </div>

                        </section>


                        {/* CONTACT */}

                        <section className="info-card contact-card">

                            <div className="card-title">

                                <div className="card-icon">
                                    ♡
                                </div>

                                <h3>
                                    Contact
                                </h3>

                            </div>

                            <div className="contact-info">

                                <p>📍 Chandigarh, India</p>

                                <p>✉ your@email.com</p>

                                <p>in LinkedIn</p>

                                <p>◉ GitHub</p>

                            </div>

                        </section>

                    </div>

                </div>


                <footer className="resume-footer">
                    ✦ Keep learning · Keep creating · Keep growing ✦
                </footer>

            </main>
        </div>
    );
}

export default Resume;
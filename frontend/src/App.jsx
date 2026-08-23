import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Resume from "./Resume";
function Home() {
    return (
        <div className="website">

            {/* ================= NAVBAR ================= */}

            <nav className="navbar">

                <div className="brand">
                    <div className="brand-name">Nikita's ♡</div>
                    <div className="brand-subtitle">
                        little diary
                    </div>
                </div>

                <div className="nav-links">
                    <a href="#home">home</a>
                    <a href="#about">about</a>
                    <a href="#favorites">favorites</a>
                    <a href="#people">people</a>
                    <a href="#memories">memories</a>
                    <a href="#travel">travel</a>
                    <a href="#games">games</a>
                    <a href="/resume">resume</a>
                </div>

                <button className="theme-button">
                    ☾
                </button>

            </nav>


            {/* ================= HOME ================= */}

            <section id="home" className="hero">

                <div className="hero-photo photo-left">

                    <div className="tape"></div>

                    <div className="photo-placeholder">
                        📷
                    </div>

                    <p>
                        collect moments,
                        <br />
                        not things ♡
                    </p>

                </div>


                <div className="hero-note">

                    <p className="hello">
                        hi, i'm ♡
                    </p>

                    <h1>
                        Nikita
                    </h1>

                    <div className="role">
                        dreamer · developer · explorer ♡
                    </div>

                    <p className="intro">
                        Welcome to my little corner of the internet.
                        This is where I share my journey, the things
                        I love, the people I cherish and the memories
                        that mean the most to me.
                    </p>

                    <button className="know-button">
                        know more about me →
                    </button>

                </div>


                <div className="right-side">

                    <div className="sticky-note">
                        grow
                        <br />
                        through
                        <br />
                        what you
                        <br />
                        go through ♡
                    </div>

                    <div className="small-photo">
                        📷
                    </div>

                </div>

            </section>


            {/* ================= QUOTE ================= */}

            <section className="quote">

                <span>
                    “
                </span>

                <p>
                    Romanticize your life,
                    because you're the main character. ♡
                </p>

            </section>


            {/* ================= MY LITTLE WORLD ================= */}

            <section className="world">

                <h2>
                    my little world ♡
                </h2>

                <div className="notes-grid">

                    <div className="category-note green">
                        <div className="note-icon">
                            ♥
                        </div>

                        <h3>
                            favorites
                        </h3>

                        <p>
                            All the things I love —
                            movies, books, songs,
                            food, quotes and more.
                        </p>

                        <a href="#favorites">
                            explore →
                        </a>
                    </div>


                    <div className="category-note cream">

                        <div className="note-icon">
                            📷
                        </div>

                        <h3>
                            memories
                        </h3>

                        <p>
                            Little moments that
                            turned into beautiful
                            memories I'll cherish
                            forever.
                        </p>

                        <a href="#memories">
                            explore →
                        </a>

                    </div>


                    <div className="category-note green">

                        <div className="note-icon">
                            👥
                        </div>

                        <h3>
                            my people
                        </h3>

                        <p>
                            The amazing people
                            who make my life
                            happier and better.
                        </p>

                        <a href="#people">
                            explore →
                        </a>

                    </div>


                    <div className="category-note cream">

                        <div className="note-icon">
                            ✈
                        </div>

                        <h3>
                            travel
                        </h3>

                        <p>
                            Places I've been to
                            and places I dream
                            to explore someday.
                        </p>

                        <a href="#travel">
                            explore →
                        </a>

                    </div>


                    <div className="category-note green">

                        <div className="note-icon">
                            ▤
                        </div>

                        <h3>
                            resume
                        </h3>

                        <p>
                            My education, skills,
                            experience and
                            projects.
                        </p>

                        <a href="#resume">
                            explore →
                        </a>

                    </div>

                </div>

            </section>


            {/* ================= LITTLE THINGS ================= */}

            <section id="notes" className="little-things">

                <div className="little-note">
                    little things
                    <br />
                    that make
                    <br />
                    life beautiful ♡
                </div>

                <div className="memory-box">
                    ☕
                </div>

                <div className="memory-box">
                    📖
                </div>

                <div className="little-note center-note">
                    be kind
                    <br />
                    to yourself ♡
                </div>

                <div className="memory-box">
                    🌷
                </div>

                <div className="memory-box">
                    🕯️
                </div>

            </section>


            {/* ================= ABOUT ================= */}

            <section id="about" className="about-section">

                <div className="about-title">

                    <p>
                        a little note about me ♡
                    </p>

                    <h2>
                        who is Nikita?
                    </h2>

                </div>


                <div className="about-container">

                    <div className="about-note main-note">

                        <div className="pin">
                            ●
                        </div>

                        <h3>
                            Dear stranger,
                        </h3>

                        <p>
                            Hi! I'm Nikita. Welcome to my little
                            corner of the internet. This website
                            is basically my digital diary — a place
                            where I can keep the things I love,
                            the people who matter to me, my memories
                            and my journey.
                        </p>

                        <p>
                            Apart from my professional life,
                            I love keeping little memories,
                            exploring new things and enjoying
                            the small moments of life.
                        </p>

                        <div className="signature">
                            — Nikita ♡
                        </div>

                    </div>


                    <div className="facts-column">

                        <div className="fact-note">

                            <span>
                                🎨
                            </span>

                            <div>
                                <small>
                                    favourite colour
                                </small>

                                <strong>
                                    Coming soon ♡
                                </strong>
                            </div>

                        </div>


                        <div className="fact-note">

                            <span>
                                ☕
                            </span>

                            <div>
                                <small>
                                    favourite drink
                                </small>

                                <strong>
                                    Coming soon ♡
                                </strong>
                            </div>

                        </div>


                        <div className="fact-note">

                            <span>
                                🎮
                            </span>

                            <div>
                                <small>
                                    favourite game
                                </small>

                                <strong>
                                    Coming soon ♡
                                </strong>
                            </div>

                        </div>


                        <div className="fact-note">

                            <span>
                                🌷
                            </span>

                            <div>
                                <small>
                                    something I love
                                </small>

                                <strong>
                                    Coming soon ♡
                                </strong>
                            </div>

                        </div>

                    </div>

                </div>

            </section>


            {/* ================= FAVORITES ================= */}

            <section id="favorites" className="favorites-section">

                <div className="section-heading">

                    <p>
                        a few of my favourite things ♡
                    </p>

                    <h2>
                        things I love
                    </h2>

                </div>


                <div className="favorites-board">

                    <div className="favorite-note pink-note">

                        <span>
                            🎨
                        </span>

                        <small>
                            colour
                        </small>

                        <h3>
                            Your Favourite Color
                        </h3>

                        <p>
                            the colour that feels
                            most like me ♡
                        </p>

                    </div>


                    <div className="favorite-note yellow-note">

                        <span>
                            ☕
                        </span>

                        <small>
                            drink
                        </small>

                        <h3>
                            Tea
                        </h3>

                        <p>
                            because some days
                            just need a cup of chai.
                        </p>

                    </div>


                    <div className="favorite-note blue-note">

                        <span>
                            🎵
                        </span>

                        <small>
                            music
                        </small>

                        <h3>
                            Favourite Song
                        </h3>

                        <p>
                            my current repeat song ♡
                        </p>

                    </div>


                    <div className="favorite-note green-note">

                        <span>
                            🎬
                        </span>

                        <small>
                            movie
                        </small>

                        <h3>
                            Favourite Movie
                        </h3>

                        <p>
                            the one I can watch
                            again and again.
                        </p>

                    </div>


                    <div className="favorite-note cream-note">

                        <span>
                            🎮
                        </span>

                        <small>
                            game
                        </small>

                        <h3>
                            Favourite Game
                        </h3>

                        <p>
                            my favourite way
                            to spend free time.
                        </p>

                    </div>


                    <div className="favorite-note lavender-note">

                        <span>
                            🌍
                        </span>

                        <small>
                            place
                        </small>

                        <h3>
                            Favourite Place
                        </h3>

                        <p>
                            a place that always
                            feels special.
                        </p>

                    </div>

                </div>

            </section>


            {/* ================= MY PEOPLE ================= */}

            <section id="people" className="people-section">

                <div className="section-heading">

                    <p>
                        the people who make life special ♡
                    </p>

                    <h2>
                        my people
                    </h2>

                </div>


                <div className="people-board">

                    {/* BEST FRIEND */}

                    <div className="person-card best-friend-card">

                        <div className="tape"></div>

                        <div className="person-photo">
                            📷
                        </div>

                        <div className="person-content">

                            <small>
                                my person ♡
                            </small>

                            <h3>
                                Best Friend
                            </h3>

                            <p>
                                Some people come into your life
                                and somehow become a part
                                of your heart.
                            </p>

                            <div className="person-note">
                                memories · laughter · secrets · chaos
                            </div>

                        </div>

                    </div>


                    {/* FRIENDS */}

                    <div className="person-card friends-card">

                        <div className="person-icon">
                            👯
                        </div>

                        <small>
                            my favourite humans
                        </small>

                        <h3>
                            Friends
                        </h3>

                        <p>
                            The people I can laugh with,
                            talk nonsense with and make
                            random memories with.
                        </p>

                        <button>
                            see my friends →
                        </button>

                    </div>


                    {/* FAMILY */}

                    <div className="person-card family-card">

                        <div className="person-icon">
                            🏠
                        </div>

                        <small>
                            my safe place
                        </small>

                        <h3>
                            Family
                        </h3>

                        <p>
                            The people who have been there
                            through every chapter of my life.
                        </p>

                        <button>
                            meet my family →
                        </button>

                    </div>

                </div>

            </section>


            {/* ================= MEMORIES ================= */}

            <section id="memories" className="memories-section">

                <div className="section-heading">

                    <p>
                        little moments, big memories ♡
                    </p>

                    <h2>
                        my memories
                    </h2>

                </div>


                <div className="memory-board">

                    <div className="memory-photo memory-large">

                        <div className="memory-image">
                            📷
                        </div>

                        <div className="memory-caption">

                            <span>
                                01
                            </span>

                            <p>
                                a beautiful day ♡
                            </p>

                        </div>

                    </div>


                    <div className="memory-note">

                        <span>
                            ✿
                        </span>

                        <h3>
                            little moments
                        </h3>

                        <p>
                            Sometimes the smallest moments
                            become the memories we remember
                            forever.
                        </p>

                        <div className="hand-line">
                            ♡ ♡ ♡
                        </div>

                    </div>


                    <div className="memory-photo">

                        <div className="memory-image">
                            🌷
                        </div>

                        <div className="memory-caption">

                            <span>
                                02
                            </span>

                            <p>
                                just another happy moment
                            </p>

                        </div>

                    </div>


                    <div className="memory-photo rotated">

                        <div className="memory-image">
                            ☕
                        </div>

                        <div className="memory-caption">

                            <span>
                                03
                            </span>

                            <p>
                                slow mornings & chai
                            </p>

                        </div>

                    </div>


                    <div className="memory-note green-memory">

                        <h3>
                            remember this ♡
                        </h3>

                        <p>
                            Take pictures. Save little notes.
                            Keep the silly conversations.
                            One day, these ordinary moments
                            will mean everything.
                        </p>

                        <small>
                            — from my little diary
                        </small>

                    </div>


                    <div className="memory-photo">

                        <div className="memory-image">
                            🌅
                        </div>

                        <div className="memory-caption">

                            <span>
                                04
                            </span>

                            <p>
                                somewhere worth remembering
                            </p>

                        </div>

                    </div>

                </div>


                <button className="memory-button">
                    see all memories →
                </button>

            </section>


            {/* ================= TRAVEL ================= */}

            <section id="travel" className="travel-section">

                <div className="section-heading">

                    <p>
                        places, roads & little adventures ♡
                    </p>

                    <h2>
                        my travel diary
                    </h2>

                </div>


                <div className="travel-board">

                    <div className="travel-note travel-main">

                        <span className="travel-pin">
                            ✦
                        </span>

                        <p className="travel-small">
                            currently dreaming about...
                        </p>

                        <h3>
                            new places,
                            <br />
                            new stories.
                        </h3>

                        <p className="travel-text">
                            I want to collect places the way
                            I collect memories — slowly,
                            freely and with lots of pictures.
                        </p>

                        <div className="travel-line">
                            ───────── ♡ ─────────
                        </div>

                    </div>


                    <div className="destination-card">

                        <div className="destination-photo">
                            🏔️
                        </div>

                        <div className="destination-info">

                            <small>
                                wishlist · 01
                            </small>

                            <h3>
                                Mountain Escape
                            </h3>

                            <p>
                                somewhere peaceful
                                & beautiful ♡
                            </p>

                        </div>

                    </div>


                    <div className="destination-card tilted">

                        <div className="destination-photo blue-photo">
                            🌊
                        </div>

                        <div className="destination-info">

                            <small>
                                wishlist · 02
                            </small>

                            <h3>
                                Beach Days
                            </h3>

                            <p>
                                sun, waves &
                                slow evenings.
                            </p>

                        </div>

                    </div>


                    <div className="travel-list">

                        <h3>
                            places on my list ✈
                        </h3>

                        <div className="place">

                            <span>
                                01
                            </span>

                            <p>
                                Paris
                            </p>

                            <b>
                                ♡
                            </b>

                        </div>


                        <div className="place">

                            <span>
                                02
                            </span>

                            <p>
                                Manali
                            </p>

                            <b>
                                ♡
                            </b>

                        </div>


                        <div className="place">

                            <span>
                                03
                            </span>

                            <p>
                                Goa
                            </p>

                            <b>
                                ♡
                            </b>

                        </div>


                        <div className="place">

                            <span>
                                04
                            </span>

                            <p>
                                Somewhere new...
                            </p>

                            <b>
                                ♡
                            </b>

                        </div>

                    </div>

                </div>

            </section>


            {/* ================= GAMES & HOBBIES ================= */}

            <section id="games" className="games-section">

                <div className="section-heading">

                    <p>
                        the things I do when I'm not working ♡
                    </p>

                    <h2>
                        games & little obsessions
                    </h2>

                </div>


                <div className="games-board">

                    <div className="game-note game-main">

                        <div className="game-tape"></div>

                        <span className="game-big-icon">
                            🎮
                        </span>

                        <small>
                            currently playing
                        </small>

                        <h3>
                            my favourite game
                        </h3>

                        <p>
                            A little space for the games I enjoy,
                            the characters I love and the things
                            I do when I just want to relax.
                        </p>

                        <div className="game-doodle">
                            ♡ ───── ✦ ───── ♡
                        </div>

                    </div>


                    <div className="hobby-card">

                        <span>
                            ☕
                        </span>

                        <h3>
                            Chai & Chill
                        </h3>

                        <p>
                            Good chai + music + some
                            quiet time = perfect.
                        </p>

                    </div>


                    <div className="hobby-card rotated-hobby">

                        <span>
                            🎧
                        </span>

                        <h3>
                            Music
                        </h3>

                        <p>
                            Songs that somehow match
                            every mood.
                        </p>

                    </div>


                    <div className="hobby-card green-hobby">

                        <span>
                            📸
                        </span>

                        <h3>
                            Photography
                        </h3>

                        <p>
                            Saving little moments
                            before they become memories.
                        </p>

                    </div>


                    <div className="hobby-card cream-hobby">

                        <span>
                            ✈️
                        </span>

                        <h3>
                            Exploring
                        </h3>

                        <p>
                            New places, random plans
                            and unexpected adventures.
                        </p>

                    </div>


                    <div className="currently-note">

                        <small>
                            my current mood
                        </small>

                        <h3>
                            probably thinking
                            about my next adventure...
                        </h3>

                        <span>
                            ☁️ ♡ ☕
                        </span>

                    </div>

                </div>

            </section>


            {/* ================= MY EDUCATION ================= */}

            <section id="education" className="education-section">

                <div className="section-heading">
                    <p>the chapters that shaped me ♡</p>
                    <h2>my education</h2>
                </div>

                <div className="education-board">

                    <div className="education-card">

                        <div className="education-year">
                            2022 — 2024
                        </div>

                        <div className="education-icon">
                            🎓
                        </div>

                        <small>master's degree</small>

                        <h3>
                            Master of Computer Applications
                        </h3>

                        <p className="college">
                            Chaudhary Devi Lal University
                        </p>

                        <p>
                            Sirsa, Haryana
                        </p>

                        <div className="percentage">
                            74%
                        </div>

                    </div>


                    <div className="education-card tilted-education">

                        <div className="education-year">
                            2018 — 2021
                        </div>

                        <div className="education-icon">
                            📚
                        </div>

                        <small>bachelor's degree</small>

                        <h3>
                            Bachelor of Arts
                        </h3>

                        <p className="college">
                            Arya PG College
                        </p>

                        <p>
                            Panipat, Haryana
                        </p>

                        <div className="percentage">
                            69%
                        </div>

                    </div>


                    <div className="education-note">

                        <span>✎</span>

                        <h3>
                            always learning ♡
                        </h3>

                        <p>
                            Education isn't just about degrees.
                            Every experience, project and challenge
                            has taught me something new.
                        </p>

                        <div className="education-doodle">
                            ✦ ───── ♡ ───── ✦
                        </div>

                    </div>

                </div>

            </section>
            {/* ================= EXPERIENCE ================= */}

            <section id="experience" className="experience-section">

                <div className="section-heading">
                    <p>the work chapters of my journey ♡</p>
                    <h2>my experience</h2>
                </div>

                <div className="experience-timeline">

                    {/* EXPERIENCE 1 */}

                    <div className="experience-item">

                        <div className="experience-date">
                            2026 — Present
                        </div>

                        <div className="experience-card">

                            <div className="experience-pin">
                                ✦
                            </div>

                            <div className="experience-icon">
                                💼
                            </div>

                            <small>
                                current chapter
                            </small>

                            <h3>
                                SAP Engineer
                            </h3>

                            <h4>
                                Verka · Chandigarh
                            </h4>

                            <p>
                                Working with SAP operations and supporting
                                business process activities while learning
                                and growing professionally.
                            </p>

                            <div className="experience-tags">
                                <span>SAP</span>
                                <span>Operations</span>
                                <span>Business Support</span>
                            </div>

                        </div>

                    </div>


                    {/* EXPERIENCE 2 */}

                    <div className="experience-item reverse">

                        <div className="experience-date">
                            2025 — 2025
                        </div>

                        <div className="experience-card beige-experience">

                            <div className="experience-icon">
                                💻
                            </div>

                            <small>
                                software development
                            </small>

                            <h3>
                                Software Developer
                            </h3>

                            <h4>
                                Pisoft Informatics Pvt. Ltd.
                            </h4>

                            <p>
                                Worked on software development tasks and
                                gained practical experience working with
                                development technologies and projects.
                            </p>

                            <div className="experience-tags">
                                <span>Java</span>
                                <span>Development</span>
                                <span>Projects</span>
                            </div>

                        </div>

                    </div>


                    {/* EXPERIENCE 3 */}

                    <div className="experience-item">

                        <div className="experience-date">
                            2024 — 2025
                        </div>

                        <div className="experience-card purple-experience">

                            <div className="experience-icon">
                                ☕
                            </div>

                            <small>
                                java development
                            </small>

                            <h3>
                                Java Developer
                            </h3>

                            <h4>
                                Minquake Technologies Pvt. Ltd.
                            </h4>

                            <p>
                                Worked with Java and backend development,
                                building and working with application
                                features and APIs.
                            </p>

                            <div className="experience-tags">
                                <span>Java</span>
                                <span>Spring Boot</span>
                                <span>REST API</span>
                            </div>

                        </div>

                    </div>


                    {/* SMALL NOTE */}

                    <div className="career-note">

            <span>
                ✎
            </span>

                        <h3>
                            still writing this chapter...
                        </h3>

                        <p>
                            Every job, project and challenge adds
                            another little page to my journey.
                        </p>

                        <div>
                            ♡ ───── ✦ ───── ♡
                        </div>

                    </div>

                </div>

            </section>

            {/* ================= MY SKILLS ================= */}

            <section id="skills" className="skills-section">

                <div className="section-heading">
                    <p>things I know & things I'm learning ♡</p>
                    <h2>my little toolbox</h2>
                </div>

                <div className="skills-board">

                    {/* MAIN SKILL NOTE */}

                    <div className="skills-main-note">

                        <div className="skill-tape"></div>

                        <span className="toolbox-icon">
                🧰
            </span>

                        <small>
                            my developer toolbox
                        </small>

                        <h3>
                            building things
                            <br />
                            one line at a time ♡
                        </h3>

                        <p>
                            These are some of the technologies,
                            tools and concepts I've worked with
                            throughout my journey.
                        </p>

                        <div className="skill-doodle">
                            ✦ ───── ♡ ───── ✦
                        </div>

                    </div>


                    {/* PROGRAMMING */}

                    <div className="skill-category programming-skill">

                        <div className="skill-category-icon">
                            ☕
                        </div>

                        <small>
                            programming
                        </small>

                        <h3>
                            Languages
                        </h3>

                        <div className="skill-tags">

                            <span>Java</span>
                            <span>Core Java</span>
                            <span>Python</span>
                            <span>SQL</span>
                            <span>JavaScript</span>

                        </div>

                    </div>


                    {/* SPRING */}

                    <div className="skill-category spring-skill">

                        <div className="skill-category-icon">
                            🌱
                        </div>

                        <small>
                            backend
                        </small>

                        <h3>
                            Frameworks
                        </h3>

                        <div className="skill-tags">

                            <span>Spring Boot</span>
                            <span>Spring MVC</span>
                            <span>Spring Security</span>
                            <span>JPA</span>
                            <span>Hibernate</span>

                        </div>

                    </div>


                    {/* DATABASE */}

                    <div className="skill-category database-skill">

                        <div className="skill-category-icon">
                            🗄️
                        </div>

                        <small>
                            data
                        </small>

                        <h3>
                            Database
                        </h3>

                        <div className="skill-tags">

                            <span>MySQL</span>
                            <span>Redis</span>

                        </div>

                    </div>


                    {/* TOOLS */}

                    <div className="skill-category tools-skill">

                        <div className="skill-category-icon">
                            🛠️
                        </div>

                        <small>
                            everyday tools
                        </small>

                        <h3>
                            Tools
                        </h3>

                        <div className="skill-tags">

                            <span>Git</span>
                            <span>GitHub</span>
                            <span>Postman</span>
                            <span>Maven</span>
                            <span>Docker</span>
                            <span>Jenkins</span>

                        </div>

                    </div>


                    {/* CURRENTLY LEARNING */}

                    <div className="learning-note">

            <span>
                📌
            </span>

                        <small>
                            currently learning
                        </small>

                        <h3>
                            always curious,
                            <br />
                            always learning ♡
                        </h3>

                        <div className="learning-list">

                            <p>
                                ✦ React
                            </p>

                            <p>
                                ✦ Microservices
                            </p>

                            <p>
                                ✦ System Design
                            </p>

                        </div>

                    </div>

                </div>

            </section>
            {/* ================= MY PROJECTS ================= */}

            <section id="projects" className="projects-section">

                <div className="section-heading">
                    <p>things I've built & worked on ♡</p>
                    <h2>my little projects</h2>
                </div>

                <div className="projects-board">

                    {/* PROJECT 1 */}

                    <div className="project-card project-green">

                        <div className="project-number">
                            01
                        </div>

                        <div className="project-icon">
                            🔐
                        </div>

                        <small>
                            backend · security
                        </small>

                        <h3>
                            SecureAccess
                        </h3>

                        <p>
                            A user authentication and authorization
                            system built with Spring Boot and
                            Spring Security.
                        </p>

                        <div className="project-tags">
                            <span>Java</span>
                            <span>Spring Boot</span>
                            <span>JWT</span>
                            <span>MySQL</span>
                        </div>

                        <button>
                            view project →
                        </button>

                    </div>


                    {/* PROJECT 2 */}

                    <div className="project-card project-beige">

                        <div className="project-number">
                            02
                        </div>

                        <div className="project-icon">
                            💳
                        </div>

                        <small>
                            microservices · payment
                        </small>

                        <h3>
                            Payment Integration System
                        </h3>

                        <p>
                            A microservices-based payment system
                            using secure payment validation,
                            JWT and Redis.
                        </p>

                        <div className="project-tags">
                            <span>Spring Boot</span>
                            <span>Microservices</span>
                            <span>Redis</span>
                            <span>JWT</span>
                        </div>

                        <button>
                            view project →
                        </button>

                    </div>


                    {/* PROJECT 3 */}

                    <div className="project-card project-purple">

                        <div className="project-number">
                            03
                        </div>

                        <div className="project-icon">
                            🍲
                        </div>

                        <small>
                            web · personal project
                        </small>

                        <h3>
                            Masala Magic
                        </h3>

                        <p>
                            A food website project created as
                            part of my personal portfolio and
                            web development practice.
                        </p>

                        <div className="project-tags">
                            <span>HTML</span>
                            <span>CSS</span>
                            <span>JavaScript</span>
                            <span>Web</span>
                        </div>

                        <button>
                            view project →
                        </button>

                    </div>


                    {/* PROJECT NOTE */}

                    <div className="project-note">

            <span>
                ✎
            </span>

                        <h3>
                            more projects coming soon...
                        </h3>

                        <p>
                            Every project teaches me something new.
                            This little collection will keep growing
                            as I build more things.
                        </p>

                        <div className="project-doodle">
                            ♡ ───── ✦ ───── ♡
                        </div>

                    </div>

                </div>

            </section>
            {/* ================= RESUME LINK ================= */}

            <section className="resume-link-section">

                <div className="resume-link-card">

                    <div className="resume-link-icon">
                        📄
                    </div>

                    <div>
                        <small>my professional side</small>

                        <h2>
                            Want to know more about me?
                        </h2>

                        <p>
                            Take a look at my complete professional resume.
                        </p>
                    </div>

                    <a href="/resume">
                        View My Resume →
                    </a>

                </div>

            </section>


            {/* ================= FOOTER ================= */}

            <footer id="contact">

                <p>
                    made with ♡ by Nikita
                </p>

                <div className="socials">

                    <span>
                        ◎
                    </span>

                    <span>
                        ◉
                    </span>

                    <span>
                        ◌
                    </span>

                    <span>
                        ✉
                    </span>

                </div>

            </footer>

        </div>
    );
}


function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/resume" element={<Resume />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;

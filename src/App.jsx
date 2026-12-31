
import { useState, useRef } from "react";
import "./App.css";
import emailjs from "@emailjs/browser";


const skills = [
  { name: "React.js", icon: "⚛️", category: "Frontend" },
  { name: "JavaScript", icon: "🟨", category: "Frontend" },
  { name: "HTML5", icon: "🌐", category: "Frontend" },
  { name: "CSS3", icon: "🎨", category: "Frontend" },
  { name: "Node.js", icon: "🟢", category: "Backend" },
  { name: "Express.js", icon: "🚀", category: "Backend" },
  { name: "Java", icon: "☕", category: "Programming" },
  { name: "Python", icon: "🐍", category: "Programming" },
  { name: "MongoDB", icon: "🍃", category: "Database" },
  { name: "SQL", icon: "🗄️", category: "Database" },
  { name: "Git", icon: "🔧", category: "Tools" },
  { name: "GitHub", icon: "🐙", category: "Tools" }
];


function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const contactForm = useRef();

const [sending, setSending] = useState(false);
const [formStatus, setFormStatus] = useState("");
const [statusType, setStatusType] = useState("");

const sendEmail = (e) => {
  e.preventDefault();

  setSending(true);
  setFormStatus("");

  emailjs
    .sendForm(
      "service_1e1stgm",
      "template_7apzgiu",
      contactForm.current,
      "IlUH8fRohiWE4RPE3"
    )
    .then(() => {
      setFormStatus("Message sent successfully! Thank you for contacting me.");
      setStatusType("success");
      contactForm.current.reset();
      setSending(false);
    })
    .catch((error) => {
      console.error("EmailJS Error:", error);
      setFormStatus("Something went wrong. Please try again.");
      setStatusType("error");
      setSending(false);
    });
};

  const navLinks = [
    ["Journey", "#journey"],
    ["Expertise", "#expertise"],
    ["Projects", "#projects"],
    ["Certifications", "#certifications"],
    ["Connect", "#connect"]
  ];

  const handleTilt = (e) => {
  const card = e.currentTarget;
  const rect = card.getBoundingClientRect();

  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  const centerX = rect.width / 2;
  const centerY = rect.height / 2;

  const rotateY = ((centerX - x) / centerX) * 5;
  const rotateX = ((y - centerY) / centerY) * 5;

  card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
};

const resetTilt = (e) => {
  e.currentTarget.style.transform = "rotateX(0deg) rotateY(0deg)";
};

useEffect(() => {
  const revealElements = document.querySelectorAll(
    ".skills-strip, .journey-section, .projects-section, .certifications-section, .contact-section"
  );

  revealElements.forEach((element) => {
    element.classList.add("reveal");
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
    }
  );

  revealElements.forEach((element) => observer.observe(element));

  return () => observer.disconnect();
}, []);

  return (
    <main>
      <div className="ambient ambient-one"></div>
      <div className="ambient ambient-two"></div>
      <div className="grid-bg"></div>

      
<header className="navbar">
  <a href="#home" className="logo">
    <img
      src="/ps-logo.png"
      alt="PS Logo"
      className="logo-image"
    />

    <span className="logo-text">
      <span className="logo-name">
        PRAKHAR<span className="logo-dot">.</span>
      </span>
      <span className="logo-role">FULL STACK DEVELOPER</span>
    </span>
  </a>

  <nav className={menuOpen ? "nav-links open" : "nav-links"}>
    {navLinks.map(([name, link]) => (
      <a
        key={name}
        href={link}
        onClick={() => setMenuOpen(false)}
      >
        {name}
      </a>
    ))}
  </nav>

  <a href="#connect" className="nav-contact">
    Let's Talk <span>↗</span>
  </a>

  <button
    className="menu-toggle"
    onClick={() => setMenuOpen(!menuOpen)}
    aria-label="Toggle navigation"
  >
    {menuOpen ? "✕" : "☰"}
  </button>
</header>


      <section className="hero" id="home">
        <div className="hero-content">
          <div className="availability">
            <span className="status-dot"></span>
            OPEN TO OPPORTUNITIES
          </div>

          <p className="hello">HELLO WORLD! I'M</p>

          <h1>
            PRAKHAR
            <br />
            <span>SETH</span>
            <span className="heading-dot">.</span>
          </h1>


          <h2>
            FULL STACK <span>DEVELOPER</span>
          </h2>

          <p className="hero-description">
            Building modern, responsive and user-friendly web
            applications using React.js, Node.js, Express.js
            and MongoDB. Passionate about learning new
            technologies and turning ideas into real-world
            digital experiences.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              Explore My Work <span>↗</span>
            </a>

            <a href="#connect" className="secondary-btn">
              Let's Connect <span>↗</span>
            </a>

            <a
  href="/Prakhar_Seth_Resume.pdf"
  download="Prakhar_Seth_Resume.pdf"
  className="secondary-btn"
>
  ↓ Download Resume
</a>
          </div>
        </div>


        <div className="hero-visual">
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>

          <div className="floating-tag tag-react">⚛ REACT.JS</div>
          <div className="floating-tag tag-node">NODE.JS</div>
          <div className="floating-tag tag-code">&lt;/&gt;</div>
          <div className="floating-tag tag-db">MONGODB</div>

          <div className="developer-card">
            <div className="card-top">
              <span className="window-dots">
                <i></i><i></i><i></i>
              </span>
              <span>developer.exe</span>
              <span>⌘</span>
            </div>

            
<div className="developer-avatar">
  <div className="avatar-glow"></div>

  <img
    src="/Mypic.jpeg"
    alt="Prakhar Seth"
    className="profile-photo"
  />
</div>


            <div className="card-caption">
              <span>BUILDING THE FUTURE</span>
              <h3>Code. Create. Innovate.</h3>
              <p>const developer = "Prakhar Seth";</p>
            </div>
          </div>

          <div className="floating-code code-left">
            <span>01</span> const skills = [<br />
            &nbsp;&nbsp;"React",<br />
            &nbsp;&nbsp;"Node.js"<br />
            ];
          </div>

          <div className="floating-code code-right">
            <span>02</span> function create() {"{"}
            <br />
            &nbsp;&nbsp;return success;<br />
            {"}"}
          </div>

          <div className="visual-caption">
            <span className="caption-line"></span>
            <span>CRAFTING DIGITAL EXPERIENCES</span>
          </div>
        </div>
      </section>

      
<section className="skills-strip" id="expertise">
  <div className="skills-heading">
    <span>MY TECH STACK</span>
    <span>12 TECHNOLOGIES</span>
  </div>

  <div className="skills-list">
    {skills.map((skill) => (
      <div className="skill-item" key={skill.name}>
        <div className="skill-icon">{skill.icon}</div>
        <div className="skill-info">
          <h3>{skill.name}</h3>
          <span>{skill.category}</span>
        </div>
        <span className="skill-indicator">✦</span>
      </div>
    ))}
  </div>
</section>



      <section className="journey-section" id="journey">
        <div className="journey-heading">
          <span>MY JOURNEY</span>
          <h2>Experience <span>&</span> Education</h2>
          <p>
            My journey of learning, building and growing
            as a developer.
          </p>
        </div>

        <div className="journey-container">


          <div className="journey-card">
            <span className="journey-label">EXPERIENCE</span>

            <h3>Freelance Full Stack Developer</h3>
            <h4>Self-Employed</h4>

            <ul>
              <li>
                Delivered client e-commerce websites, handling responsive
                frontend development, backend APIs, database integration,
                authentication, deployment, and client-driven requirements.
              </li>

              <li>
                Developed a responsive tattoo studio website featuring
                tattoo artist portfolios, design galleries, service
                information, and customer inquiry functionality.
              </li>

              <li>
                Built a Task Management Dashboard to create, organize,
                assign, and track tasks with priority levels and status
                updates, making workflow management easier.
              </li>

              <li>
                Developed secure REST APIs, authentication and
                authorization flows, database integrations, and
                real-time features across client projects.
              </li>

              <li>
                Handled end-to-end delivery including requirement
                analysis, frontend/backend implementation, testing,
                debugging, deployment, and ongoing client improvements.
              </li>
            </ul>
          </div>


          <div className="journey-card">
            <span className="journey-label">EXPERIENCE</span>

            <h3>Full Stack Developer Intern</h3>
            <h4>Yuva Intern</h4>

            <ul>
              <li>Completed a structured six-phase internship programme covering Java, JavaScript, SQL, Git and GitHub.</li>
              <li>Built a Library Management System using Core Java with features like adding books and members, issuing and returning books, automatic fine calculation, searching and backups.</li>
              <li>Followed a layered architecture to separate business logic, data storage and user interface.</li>
              <li>Wrote 57 automated tests, fixed bugs and improved data-saving performance by approximately 9 times.</li>
              <li>Added logging, backups and a GitHub Actions pipeline for automated build, testing and versioned releases.</li>
              <li>Developed a web version of the project with a REST API and web page without using external frameworks.</li>
            </ul>
          </div>



          <div className="journey-card">
            <span className="journey-label">EDUCATION</span>
            <h3>Bachelor of Technology</h3>
            <h4>Prabhat Engineering College, Kanpur</h4>
            
<ul>
  <li>Built a strong foundation in Full Stack Development, learning technologies like HTML, CSS, JavaScript, React.js, Node.js and MongoDB.</li>
  <li>Developed practical projects, including a Food Delivery Web App and a Barber Booking System.</li>
  <li>Improved problem-solving, logical thinking and teamwork skills through coding practice and academic projects.</li>
</ul>

          </div>

        </div>
      </section>


      
<section className="projects-section" id="projects">
  <div className="projects-heading">
    <span>MY WORK</span>
    <h2>
      Featured <span>Projects</span>
    </h2>
    <p>
      A collection of full-stack projects showcasing my
      development skills, problem-solving approach, and
      ability to build practical real-world applications.
    </p>
  </div>

  
<div className="projects-container">

  
<div
  className="project-card project-cravekart"
  onMouseMove={handleTilt}
  onMouseLeave={resetTilt}
>
     <span className="journey-label">01 / Food Deleivery Web Appplication</span>
  
<h3>CraveKart</h3>

<h4 className="project-subtitle">
  Food Delivery Full Stack Web Application
</h4>

<p className="project-description">
  CraveKart is a modern, full-stack food delivery web application
  designed to provide users with a smooth and convenient online
  food ordering experience. Users can create accounts, explore
  different food items, add their favourite dishes to the cart,
  apply discount coupons and place orders. The platform also
  includes order management, user authentication and an admin
  panel to manage food items and customer orders.
</p>

<div className="project-features">
  <div>
    <span>• Secure User Signup and Login</span>
    <span>• Browse Food Items and Categories</span>
    <span>• Add, Remove and Update Cart Items</span>
    <span>• Apply Discount Coupons</span>
  </div>

  <div>
    <span>• Place Orders with COD and Online Options</span>
    <span>• View Order History and Track Status</span>
    <span>• Admin Panel for Food and Order Management</span>
    <span>• User Reviews and Ratings</span>
  </div>
</div>

<h5 className="tech-heading">TECHNOLOGIES & TOOLS</h5>

<div className="tech-stack">
  <span>React.js</span>
  <span>JavaScript</span>
  <span>Node.js</span>
  <span>Express.js</span>
  <span>MongoDB</span>
  <span>HTML5</span>
  <span>CSS3</span>
  <span>REST APIs</span>
  <span>JWT Authentication</span>
  <span>Git & GitHub</span>
</div>


<div className="project-links">
  <a
    href="https://crave-kart-nine.vercel.app/"
    target="_blank"
    rel="noreferrer"
    className="project-btn"
  >
    ↗ View Project
  </a>

  <a
    href="https://github.com/prakharseth982004-eng/CraveKart"
    target="_blank"
    rel="noreferrer"
    className="project-btn source-btn"
  >
    <span>⌘</span> Source Code
  </a>
</div>



<div className="project-image">
  <img
    src="/projects/cravekart.png"
    alt="CraveKart Food Delivery Website Homepage"
  />
</div>



  
</div>

  

  <div
  className="project-card project-barber"
  onMouseMove={handleTilt}
  onMouseLeave={resetTilt}
>
    <span className="journey-label">02 / BOOKING SYSTEM</span>
    
<h3>Barber Booking System</h3>

<h4 className="project-subtitle">
  Full Stack Appointment Booking Web Application
</h4>

<p className="project-description">
  Barber Booking is a full-stack web application designed
  to make salon appointment scheduling simple and convenient.
  It allows customers to create accounts, explore barber
  services and book appointments online. Barbers can also
  create their accounts and manage their booking activities.
  The application provides a smooth booking experience
  through an organized and user-friendly interface.
</p>

<div className="project-features">
  <div>
    <span>• Customer Registration and Login</span>
    <span>• Barber Registration and Accounts</span>
    <span>• Explore Barber Services</span>
    <span>• Book Appointments Online</span>
    <span>• View Booking History</span>
  </div>

  <div>
    <span>• Manage Customer Bookings</span>
    <span>• User-Friendly Interface</span>
    <span>• Separate Customer and Barber Access</span>
    <span>• Responsive Web Design</span>
  </div>
</div>

<h5 className="tech-heading">TECHNOLOGIES & TOOLS</h5>

<div className="tech-stack">
  <span>React.js</span>
  <span>JavaScript</span>
  <span>Node.js</span>
  <span>Express.js</span>
  <span>MongoDB</span>
  <span>HTML5</span>
  <span>CSS3</span>
  <span>REST APIs</span>
  <span>Git & GitHub</span>
</div>

<div className="project-links">
  <a
    href="https://barber-booking-app-jade.vercel.app/"
    target="_blank"
    rel="noreferrer"
    className="project-btn"
  >
    ↗ View Project
  </a>

  <a
    href="https://github.com/prakharseth982004-eng/barber-booking-app"
    target="_blank"
    rel="noreferrer"
    className="project-btn source-btn"
  >
    <span>⌘</span> Source Code
  </a>
</div>

<div className="project-image">
  <img
    src="/projects/haircut.png"
    alt="Barber Booking Website Homepage"
  />
</div>




</div>

<div
  className="project-card project-taskflow"
  onMouseMove={handleTilt}
  onMouseLeave={resetTilt}
>
  <span className="journey-label">03 / TASK MANAGEMENT</span>

  <h3>TaskFlow</h3>

  <h4 className="project-subtitle">
    Full Stack Task Management Web Application
  </h4>

  <p className="project-description">
    TaskFlow is a full-stack task management web application
    that allows users to register, log in and manage their
    personal tasks efficiently. Users can create, update,
    delete and track tasks with different statuses, priorities
    and due dates. It also provides search, filtering, live
    task counts and overdue task highlighting. The application
    uses secure JWT authentication and ensures that each user
    can access only their own tasks. It features a fully
    responsive interface for desktop and mobile devices.
  </p>

  <div className="project-features">
    <div>
      <span>• User Signup and Login with JWT</span>
      <span>• Create, Update and Delete Tasks</span>
      <span>• Track To Do, In Progress and Done Tasks</span>
    </div>

    <div>
      <span>• Task Priority and Due Dates</span>
      <span>• Search and Status/Priority Filters</span>
      <span>• Live Task Counts and Overdue Highlighting</span>
    </div>
  </div>

  <h5 className="tech-heading">TECHNOLOGIES & TOOLS</h5>

  <div className="tech-stack">
    <span>HTML5</span>
    <span>CSS3</span>
    <span>JavaScript</span>
    <span>Node.js</span>
    <span>Express.js</span>
    <span>MongoDB Atlas</span>
    <span>Mongoose</span>
    <span>JWT</span>
    <span>bcryptjs</span>
    <span>REST APIs</span>
    <span>Render</span>
    <span>Git & GitHub</span>
  </div>

  <div className="project-links">
    <a
      href="https://task-manager-pcc4.onrender.com/"
      target="_blank"
      rel="noreferrer"
      className="project-btn"
    >
      ↗ View Project
    </a>

    <a
      href="https://github.com/prakharseth982004-eng/task-manager"
      target="_blank"
      rel="noreferrer"
      className="project-btn source-btn"
    >
      <span>⌘</span> Source Code
    </a>
  </div>

  <div className="project-image">
  <img
    src="/projects/taskmanager.png"
    alt="Taskmanager Website Homepage"
  />
</div>
</div>


<div
  className="project-card project-library"
  onMouseMove={handleTilt}
  onMouseLeave={resetTilt}
>
  <span className="journey-label">04 / JAVA PROJECT</span>

  <h3>Library Management System</h3>

  <h4 className="project-subtitle">
    Core Java Based Library Management Application
  </h4>

  <p className="project-description">
    A Library Management System developed using Core Java
    to simplify library operations. It allows librarians to
    manage books and members, issue and return books with
    automatic fine calculation, search records and create
    data backups. The project follows a layered architecture
    separating business logic, data storage and user interface.
    It also includes automated testing, error handling,
    logging and a web edition with a REST API.
  </p>

  <div className="project-features">
    <div>
      <span>• Add and Manage Books and Members</span>
      <span>• Issue and Return Books</span>
      <span>• Automatic Fine Calculation</span>
      <span>• Search Books and Create Backups</span>
    </div>

    <div>
      <span>• Layered Software Architecture</span>
      <span>• 57 Automated Tests</span>
      <span>• Logging and Error Handling</span>
      <span>• REST API Based Web Edition</span>
    </div>
  </div>

  <h5 className="tech-heading">TECHNOLOGIES & TOOLS</h5>

  <div className="tech-stack">
    <span>Java</span>
    <span>Core Java</span>
    <span>OOP</span>
    <span>SQL</span>
    <span>REST APIs</span>
    <span>Git</span>
    <span>GitHub</span>
    <span>GitHub Actions</span>
    <span>Automated Testing</span>
  </div>

  <div className="project-links">
    <a
      href="https://github.com/prakharseth982004-eng/library-management-system"
      target="_blank"
      rel="noreferrer"
      className="project-btn source-btn"
    >
      <span>⌘</span> Source Code
    </a>
  </div>

  <div className="project-image">
    <img
      src="/projects/library-homepage.png"
      alt="Library Management System Project"
    />
  </div>
</div>


</div>

<a
  href="https://github.com/prakharseth982004-eng"
  target="_blank"
  rel="noreferrer"
  className="github-more-btn"
>
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="currentColor"
      d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.06c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.51 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.28-2.62 5.23-5.11 5.5.4.35.75 1.03.75 2.08V22c0 .29.2.63.77.52A11.1 11.1 0 0 0 12 .9Z"
    />
  </svg>

  <span>View More on GitHub</span>
  <span className="github-arrow">↗</span>
</a>
</section>

<section className="certifications-section" id="certifications">

  <div className="certifications-heading">
    <span>MY ACHIEVEMENTS</span>

    <h2>
      Professional <span>Certifications</span>
    </h2>

    <p>
      A collection of certifications that reflect my learning,
      technical knowledge and continuous efforts to improve
      my skills in software development and technology.
    </p>
  </div>

  <div className="certifications-container">

    <a
      href="/certificates/introduction-to-ai.pdf"
      target="_blank"
      rel="noreferrer"
      className="certification-card"
      onMouseMove={handleTilt}
      onMouseLeave={resetTilt}
    >
      <div className="certification-info">

        <span className="journey-label">
          CERTIFICATION 01
        </span>

        <h3>Introduction to Artificial Intelligence</h3>

        <h4>Simplilearn</h4>

        <p>
          Successfully completed the Introduction to Artificial
          Intelligence course offered by Simplilearn. Gained
          foundational knowledge of AI concepts, machine learning,
          deep learning, neural networks and real-world applications
          of artificial intelligence.
        </p>

        <span className="view-certificate">
          ↗ View Certificate
        </span>

      </div>
    </a>


<a
  href="/certificates/Deloitte%20certificate.pdf"
  target="_blank"
  rel="noreferrer"
  className="certification-card deloitte-card"
  onMouseMove={handleTilt}
  onMouseLeave={resetTilt}
>
  <div className="certification-info">

    <span className="journey-label">
      CERTIFICATION 02
    </span>

    <h3>Technology Job Simulation</h3>

    <h4>Deloitte</h4>

    <p>
      Successfully completed the Deloitte Technology Job
      Simulation in October 2026. Gained practical exposure
      to coding and software development tasks, strengthening
      problem-solving abilities and understanding of
      real-world technology workflows.
    </p>

    <span className="view-certificate">
      ↗ View Certificate
    </span>

  </div>
</a>


<a
  href="/certificates/forage%20certificate.pdf"
  target="_blank"
  rel="noreferrer"
  className="certification-card hpe-card"
  onMouseMove={handleTilt}
  onMouseLeave={resetTilt}
>
  <div className="certification-info">

    <span className="journey-label">
      CERTIFICATION 03
    </span>

    <h3>Software Engineering Job Simulation</h3>

    <h4>Hewlett Packard Enterprise (HPE) – Forage</h4>

    <p>
      Successfully completed the HPE Software Engineering
      Job Simulation through Forage in October 2026.
      Gained practical experience in designing and building
      RESTful web services, implementing data upload
      functionality and writing unit tests. Developed a
      better understanding of backend development,
      API design and software testing practices.
    </p>

    <span className="view-certificate">
      ↗ View Certificate
    </span>

  </div>
</a>


<a
  href="/certificates/Full%20Stack%20Certificate.pdf"
  target="_blank"
  rel="noreferrer"
  className="certification-card simplilearn-fullstack-card"
  onMouseMove={handleTilt}
  onMouseLeave={resetTilt}
>
  <div className="certification-info">

    <span className="journey-label">
      CERTIFICATION 04
    </span>

    <h3>Full Stack Development</h3>

    <h4>Simplilearn</h4>

    <p>
      Successfully completed the Full Stack Development
      course offered by Simplilearn. Gained foundational
      knowledge of frontend and backend development,
      including HTML, CSS, JavaScript, web application
      development, server-side programming and database
      integration. Strengthened understanding of how
      different technologies work together to build
      complete and responsive web applications.
    </p>

    <span className="view-certificate">
      ↗ View Certificate
    </span>

  </div>
</a>




  </div>
  
  </section>


<section className="contact-section" id="connect">

  <div className="contact-heading">
    <span className="contact-eyebrow">GET IN TOUCH</span>

    <h2>
      LET'S <span>CONNECT</span>
    </h2>

    <p>
      Have a project in mind or an opportunity to discuss?
      I'd love to hear from you. Let's create something amazing together.
    </p>
  </div>

  <div className="contact-content">

    {/* LEFT SIDE */}
    <div className="contact-info">

      <div className="contact-intro">
        <span className="contact-small-label">CONTACT DETAILS</span>
        <h3>Let's start a conversation.</h3>
        <p>
          Feel free to reach out for collaborations,
          opportunities or just a friendly hello.
        </p>
      </div>

      {/* SOCIAL LINKS */}
      <div className="contact-social-links">

        <a
          href="https://github.com/prakharseth982004-eng"
          target="_blank"
          rel="noreferrer"
          className="social-circle"
          aria-label="GitHub"
          title="GitHub"
        >
          <svg viewBox="0 0 24 24">
            <path
              fill="currentColor"
              d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.06c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.51 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.28-2.62 5.23-5.11 5.5.4.35.75 1.03.75 2.08V22c0 .29.2.63.77.52A11.1 11.1 0 0 0 12 .9Z"
            />
          </svg>
        </a>

        <a
          href="tel:7880420449"
          className="social-circle"
          aria-label="Call Phone"
          title="Call 7880420449"
        >
          ☎
        </a>

        <a
          href="https://www.linkedin.com/in/prakhar-seth-om/"
          target="_blank"
          rel="noreferrer"
          className="social-circle linkedin-circle"
          aria-label="LinkedIn"
          title="LinkedIn"
        >
          in
        </a>

      </div>

      {/* EMAIL CARD */}
      <div className="contact-info-card">
        <div className="contact-icon email-icon">✉</div>

        <div className="contact-details">
          <span>DROP ME AN EMAIL</span>
          <h3>Email</h3>
          <p>prakharseth982004@gmail.com</p>
        </div>

        <span className="contact-card-arrow">↗</span>
      </div>

      {/* LOCATION CARD */}
      <div className="contact-info-card">
        <div className="contact-icon location-icon">⌖</div>

        <div className="contact-details">
          <span>BASED IN</span>
          <h3>Location</h3>
          <p>Jhansi, Uttar Pradesh, India</p>
        </div>

        <span className="contact-card-arrow">↗</span>
      </div>

      <div className="contact-availability">
        <span className="contact-live-dot"></span>
        Available for opportunities
      </div>

    </div>


    {/* RIGHT SIDE - CONTACT FORM */}
    <div className="contact-form-card">

      <div className="form-card-heading">
        <div>
          <span>HAVE A PROJECT?</span>
          <h3>Send Me a Message</h3>
        </div>

        <div className="form-heading-icon">✉</div>
      </div>

      <p className="form-description">
        Fill out the form below and I'll get back to you as soon as possible.
      </p>

      <form
        className="contact-form"
        ref={contactForm}
        onSubmit={sendEmail}
      >

        <div className="form-group">
          <label>Your Name</label>

          <input
            type="text"
            name="from_name"
            placeholder="Enter your name"
            required
            disabled={sending}
          />
        </div>

        <div className="form-group">
          <label>Your Email</label>

          <input
            type="email"
            name="from_email"
            placeholder="Enter your email address"
            required
            disabled={sending}
          />
        </div>

        <div className="form-group">
          <label>Your Message</label>

          <textarea
            name="message"
            rows="5"
            placeholder="Tell me about your project or opportunity..."
            required
            disabled={sending}
          ></textarea>
        </div>

        <button
          type="submit"
          className="send-message-btn"
          disabled={sending}
        >
          {sending ? "Sending..." : "Send Message"}
          {!sending && <span>↗</span>}
        </button>

        {formStatus && (
          <p className={`form-status ${statusType}`}>
            {formStatus}
          </p>
        )}

      </form>

      <div className="form-footer-note">
        <span>🔒</span>
        Your information stays private.
      </div>

    </div>

  </div>

</section>


      
<footer className="main-footer">
  <p>
    Built with <span className="footer-heart">♥</span> by{" "}
    <span className="footer-name">Prakhar Seth</span>
  </p>

  <span className="footer-copyright">
    © 2026 Prakhar Seth. All rights reserved.
  </span>

  <span className="footer-tagline">
    DESIGNED & DEVELOPED WITH PASSION ✦
  </span>
</footer>

    </main>
  );
}

export default App;

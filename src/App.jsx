import React, { useEffect, useRef } from 'react';

const Portfolio = () => {
  const observerRef = useRef(null);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'all 0.6s ease-out';
      observerRef.current.observe(el);
    });

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  const handleScroll = (e, targetId) => {
    e.preventDefault();
    const target = document.querySelector(targetId);
    if (target) {
      const offset = 80;
      const targetPosition = target.offsetTop - offset;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  };

  const skills = [
    {
      title: 'Backend Development',
      tags: ['C#', '.NET Core', 'ASP.NET Core', 'Python', 'Django', 'REST API']
    },
    {
      title: 'Frontend Development',
      tags: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Responsive Design']
    },
    {
      title: 'Database & ORM',
      tags: ['SQL Server', 'MySQL', 'Entity Framework', 'Database Design', 'Query Optimization']
    },
    {
      title: 'DevOps & Tools',
      tags: ['Git', 'Docker', 'CI/CD', 'Postman', 'Jira', 'Agile']
    }
  ];

  const projects = [
    {
      type: 'Personal Project',
      title: 'Task Management Web API',
      tech: ['ASP.NET Core', 'C#', 'EF Core', 'SQL Server', 'JWT'],
      description: 'Enterprise-grade RESTful API built with ASP.NET Core 6.0, featuring comprehensive CRUD operations, JWT authentication, and clean architecture principles.',
      highlights: [
        'Implemented Repository Pattern and Dependency Injection',
        'Achieved 80% code coverage with xUnit testing framework',
        'Documented with Swagger/OpenAPI specification',
        'Async/await patterns for optimal performance'
      ],
      icon: '🔧'
    },
    {
      type: 'Academic Project',
      title: 'Full-Stack E-Commerce Platform',
      tech: ['Django', 'React', 'MySQL', 'Docker', 'REST API'],
      description: 'Complete e-commerce solution with Django backend and React frontend, featuring user authentication, product management, and containerized deployment.',
      highlights: [
        'Developed 15+ RESTful API endpoints with Django REST Framework',
        'Implemented JWT authentication with token refresh mechanism',
        'Built reusable React components with modern hooks',
        'Containerized with Docker for streamlined deployment'
      ],
      icon: '🛒'
    },
    {
      type: 'Capstone Project',
      title: 'Smart Contract Insurance Platform',
      tech: ['Python', 'JavaScript', 'REST API', 'Weather API'],
      description: 'Automated crop insurance system leveraging smart contract logic to eliminate manual processing and provide instant payouts based on weather conditions.',
      highlights: [
        'Integrated third-party weather APIs for real-time data',
        'Reduced manual processing time by 85% through automation',
        'Implemented complex business rules engine for calculations',
        'Comprehensive API testing with Postman automation'
      ],
      icon: '⛈️'
    }
  ];

  const timeline = [
    {
      date: '2024 - 2026',
      title: 'IT Technical Support Specialist',
      company: 'IT Support Department',
      points: [
        'Provided Level 2 technical support for enterprise IT systems achieving 95% first-call resolution rate',
        'Troubleshot complex backend systems, API integrations, and database connectivity issues in production environments',
        'Collaborated with cross-functional development teams using Jira for efficient bug tracking and issue resolution',
        'Performed comprehensive API testing and validation using Postman to verify system integrations',
        'Documented technical procedures and created knowledge base articles reducing support ticket volume',
        'Assisted in deployment processes and monitored application performance metrics in real-time'
      ]
    },
    {
      date: '2020 - 2024',
      title: 'Bachelor of Engineering in Computer Science',
      company: 'Thanthai Periyar Government Institute of Technology • GPA: 7.9',
      coursework: 'Data Structures and Algorithms, Database Management Systems, Web Technologies, Software Engineering, Object-Oriented Programming, Operating Systems, Computer Networks'
    }
  ];

  const contacts = [
    { icon: '📧', title: 'Email', value: 's7643081@gmail.com', href: 'mailto:s7643081@gmail.com' },
    { icon: '📱', title: 'Phone', value: '+91-9940628990', href: 'tel:+919940628990' },
    { icon: '💼', title: 'LinkedIn', value: 'linkedin.com/in/srinath-rks', href: 'https://www.linkedin.com/in/srinath-rks/' },
    { icon: '💻', title: 'GitHub', value: 'github.com/srinathr143', href: 'https://github.com/srinathr143' }
  ];

  return (
    <div className="portfolio">
      <style>{`
        :root {
          --primary: #1a1a2e;
          --secondary: #16213e;
          --accent: #0f3460;
          --highlight: #e94560;
          --text: #333333;
          --text-light: #666666;
          --bg: #ffffff;
          --bg-alt: #f8f9fa;
        }

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          line-height: 1.6;
          color: var(--text);
          background: var(--bg);
        }

        .container {
          max-width: 1140px;
          margin: 0 auto;
          padding: 0 24px;
        }

        nav {
          background: var(--bg);
          border-bottom: 1px solid #e5e5e5;
          position: fixed;
          width: 100%;
          top: 0;
          z-index: 1000;
          box-shadow: 0 1px 3px rgba(0,0,0,0.05);
        }

        .nav-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem 24px;
          max-width: 1140px;
          margin: 0 auto;
        }

        .nav-brand {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--primary);
          letter-spacing: -0.5px;
        }

        .nav-links {
          display: flex;
          list-style: none;
          gap: 2rem;
        }

        .nav-links a {
          color: var(--text);
          text-decoration: none;
          font-weight: 500;
          font-size: 0.95rem;
          transition: color 0.3s;
          cursor: pointer;
        }

        .nav-links a:hover {
          color: var(--highlight);
        }

        .hero {
          padding: 160px 0 120px;
          margin-top: 60px;
          background: var(--bg);
        }

        .hero-content {
          max-width: 800px;
        }

        .hero-label {
          display: inline-block;
          padding: 6px 16px;
          background: #f0f0f0;
          border-radius: 20px;
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--text);
          margin-bottom: 1.5rem;
          letter-spacing: 0.5px;
        }

        .hero h1 {
          font-size: 3.5rem;
          font-weight: 700;
          color: var(--primary);
          margin-bottom: 1.5rem;
          line-height: 1.2;
          letter-spacing: -1.5px;
        }

        .hero p {
          font-size: 1.25rem;
          color: var(--text-light);
          margin-bottom: 2.5rem;
          line-height: 1.7;
        }

        .hero-buttons {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .btn {
          padding: 14px 32px;
          border: none;
          border-radius: 6px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
          text-decoration: none;
          display: inline-block;
        }

        .btn-primary {
          background: var(--primary);
          color: white;
        }

        .btn-primary:hover {
          background: var(--secondary);
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(26, 26, 46, 0.2);
        }

        .btn-outline {
          background: transparent;
          color: var(--primary);
          border: 2px solid var(--primary);
        }

        .btn-outline:hover {
          background: var(--primary);
          color: white;
        }

        section {
          padding: 100px 0;
        }

        section:nth-child(even) {
          background: var(--bg-alt);
        }

        .section-header {
          margin-bottom: 4rem;
        }

        .section-label {
          font-size: 0.875rem;
          font-weight: 700;
          color: var(--highlight);
          text-transform: uppercase;
          letter-spacing: 1.5px;
          margin-bottom: 0.5rem;
        }

        h2 {
          font-size: 2.5rem;
          font-weight: 700;
          color: var(--primary);
          margin-bottom: 1rem;
          letter-spacing: -1px;
        }

        .section-description {
          font-size: 1.125rem;
          color: var(--text-light);
          max-width: 700px;
        }

        .skills-container {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
        }

        .skill-card {
          background: var(--bg);
          padding: 2rem;
          border-radius: 8px;
          border: 1px solid #e5e5e5;
          transition: all 0.3s;
        }

        .skill-card:hover {
          border-color: var(--primary);
          box-shadow: 0 4px 20px rgba(0,0,0,0.08);
        }

        .skill-card h3 {
          font-size: 1.125rem;
          font-weight: 700;
          color: var(--primary);
          margin-bottom: 1.25rem;
        }

        .skill-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .skill-tag {
          padding: 6px 14px;
          background: #f5f5f5;
          border-radius: 4px;
          font-size: 0.875rem;
          color: var(--text);
          font-weight: 500;
        }

        .projects-grid {
          display: grid;
          gap: 3rem;
        }

        .project {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
          background: var(--bg);
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid #e5e5e5;
          transition: all 0.3s;
        }

        .project:hover {
          box-shadow: 0 8px 30px rgba(0,0,0,0.1);
        }

        .project-image {
          background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 3rem;
          min-height: 400px;
        }

        .project-placeholder {
          font-size: 4rem;
          color: rgba(255,255,255,0.3);
        }

        .project-content {
          padding: 3rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .project-type {
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--highlight);
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 0.5rem;
        }

        .project h3 {
          font-size: 1.75rem;
          font-weight: 700;
          color: var(--primary);
          margin-bottom: 1rem;
        }

        .project-tech {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 1.5rem;
        }

        .tech-badge {
          padding: 4px 12px;
          background: #f0f0f0;
          border-radius: 3px;
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text);
        }

        .project-description {
          color: var(--text-light);
          margin-bottom: 1.5rem;
          line-height: 1.7;
        }

        .project-highlights {
          list-style: none;
          padding: 0;
        }

        .project-highlights li {
          padding: 0.5rem 0;
          color: var(--text);
          position: relative;
          padding-left: 1.5rem;
        }

        .project-highlights li:before {
          content: "→";
          position: absolute;
          left: 0;
          color: var(--highlight);
          font-weight: bold;
        }

        .timeline {
          position: relative;
          padding-left: 3rem;
        }

        .timeline:before {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 2px;
          background: #e5e5e5;
        }

        .timeline-item {
          position: relative;
          margin-bottom: 3rem;
          padding-bottom: 3rem;
          border-bottom: 1px solid #e5e5e5;
        }

        .timeline-item:last-child {
          border-bottom: none;
        }

        .timeline-marker {
          position: absolute;
          left: -3rem;
          width: 16px;
          height: 16px;
          background: var(--highlight);
          border-radius: 50%;
          border: 3px solid var(--bg);
        }

        .timeline-date {
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--highlight);
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 0.5rem;
        }

        .timeline-item h3 {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--primary);
          margin-bottom: 0.25rem;
        }

        .timeline-company {
          font-size: 1rem;
          color: var(--text-light);
          margin-bottom: 1rem;
        }

        .timeline-item ul {
          list-style: none;
          padding: 0;
        }

        .timeline-item li {
          padding: 0.5rem 0;
          color: var(--text);
          position: relative;
          padding-left: 1.5rem;
          line-height: 1.6;
        }

        .timeline-item li:before {
          content: "•";
          position: absolute;
          left: 0;
          color: var(--primary);
          font-weight: bold;
        }

        .coursework {
          color: var(--text);
          margin-top: 1rem;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
          margin-top: 3rem;
        }

        .contact-card {
          background: var(--bg);
          padding: 2rem;
          border-radius: 8px;
          border: 1px solid #e5e5e5;
          text-align: center;
          transition: all 0.3s;
        }

        .contact-card:hover {
          border-color: var(--primary);
          box-shadow: 0 4px 20px rgba(0,0,0,0.08);
        }

        .contact-icon {
          width: 60px;
          height: 60px;
          background: var(--bg-alt);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1rem;
          font-size: 1.5rem;
        }

        .contact-card h3 {
          font-size: 1rem;
          font-weight: 700;
          color: var(--primary);
          margin-bottom: 0.5rem;
        }

        .contact-card a {
          color: var(--text-light);
          text-decoration: none;
          font-size: 0.95rem;
        }

        .contact-card a:hover {
          color: var(--highlight);
        }

        footer {
          background: var(--primary);
          color: white;
          padding: 3rem 0;
          text-align: center;
        }

        footer p {
          color: rgba(255,255,255,0.8);
          font-size: 0.95rem;
        }

        @media (max-width: 968px) {
          .hero h1 {
            font-size: 2.5rem;
          }

          .project {
            grid-template-columns: 1fr;
          }

          .project-image {
            min-height: 300px;
          }

          .nav-links {
            gap: 1.5rem;
          }
        }

        @media (max-width: 640px) {
          .hero h1 {
            font-size: 2rem;
          }

          .hero p {
            font-size: 1.1rem;
          }

          h2 {
            font-size: 2rem;
          }

          .nav-links {
            display: none;
          }

          .timeline {
            padding-left: 2rem;
          }

          .timeline-marker {
            left: -2rem;
          }
        }
      `}</style>

      <nav>
        <div className="nav-container">
          <div className="nav-brand">SRINATH R</div>
          <ul className="nav-links">
            <li><a onClick={(e) => handleScroll(e, '#home')}>Home</a></li>
            <li><a onClick={(e) => handleScroll(e, '#skills')}>Skills</a></li>
            <li><a onClick={(e) => handleScroll(e, '#projects')}>Work</a></li>
            <li><a onClick={(e) => handleScroll(e, '#experience')}>Experience</a></li>
            <li><a onClick={(e) => handleScroll(e, '#contact')}>Contact</a></li>
          </ul>
        </div>
      </nav>

      <section id="home" className="hero">
        <div className="container">
          <div className="hero-content">
            <span className="hero-label">SOFTWARE DEVELOPER</span>
            <h1>Building scalable web applications with modern technologies</h1>
            <p>Full-stack developer specializing in C#, .NET Core, Python, and React. Experienced in designing RESTful APIs, implementing secure authentication systems, and delivering enterprise-grade solutions.</p>
            <div className="hero-buttons">
              <a onClick={(e) => handleScroll(e, '#projects')} className="btn btn-primary">View Projects</a>
              <a onClick={(e) => handleScroll(e, '#contact')} className="btn btn-outline">Get in Touch</a>
            </div>
          </div>
        </div>
      </section>

      <section id="skills">
        <div className="container">
          <div className="section-header">
            <div className="section-label">Expertise</div>
            <h2>Technical Skills</h2>
            <p className="section-description">Proficient in modern web development technologies and best practices, with a focus on building robust, scalable applications.</p>
          </div>
          <div className="skills-container">
            {skills.map((skill, index) => (
              <div key={index} className="skill-card animate-on-scroll">
                <h3>{skill.title}</h3>
                <div className="skill-tags">
                  {skill.tags.map((tag, idx) => (
                    <span key={idx} className="skill-tag">{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects">
        <div className="container">
          <div className="section-header">
            <div className="section-label">Portfolio</div>
            <h2>Featured Projects</h2>
            <p className="section-description">A selection of recent work demonstrating expertise in full-stack development, API design, and modern architectural patterns.</p>
          </div>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <div key={index} className="project animate-on-scroll">
                <div className="project-image">
                  <div className="project-placeholder">{project.icon}</div>
                </div>
                <div className="project-content">
                  <div className="project-type">{project.type}</div>
                  <h3>{project.title}</h3>
                  <div className="project-tech">
                    {project.tech.map((tech, idx) => (
                      <span key={idx} className="tech-badge">{tech}</span>
                    ))}
                  </div>
                  <p className="project-description">{project.description}</p>
                  <ul className="project-highlights">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="experience">
        <div className="container">
          <div className="section-header">
            <div className="section-label">Background</div>
            <h2>Professional Experience</h2>
          </div>
          <div className="timeline">
            {timeline.map((item, index) => (
              <div key={index} className="timeline-item animate-on-scroll">
                <div className="timeline-marker"></div>
                <div className="timeline-date">{item.date}</div>
                <h3>{item.title}</h3>
                <div className="timeline-company">{item.company}</div>
                {item.points && (
                  <ul>
                    {item.points.map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>
                )}
                {item.coursework && (
                  <p className="coursework"><strong>Relevant Coursework:</strong> {item.coursework}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact">
        <div className="container">
          <div className="section-header">
            <div className="section-label">Get in Touch</div>
            <h2>Let's Work Together</h2>
            <p className="section-description">Currently open to new opportunities and collaborations. Feel free to reach out through any of the following channels.</p>
          </div>
          <div className="contact-grid">
            {contacts.map((contact, index) => (
              <div key={index} className="contact-card animate-on-scroll">
                <div className="contact-icon">{contact.icon}</div>
                <h3>{contact.title}</h3>
                <a href={contact.href} target={contact.title === 'LinkedIn' || contact.title === 'GitHub' ? '_blank' : undefined} rel={contact.title === 'LinkedIn' || contact.title === 'GitHub' ? 'noopener noreferrer' : undefined}>
                  {contact.value}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer>
        <div className="container">
          <p>&copy; 2026 Srinath R. All Rights Reserved.</p>
          <p style={{ marginTop: '0.5rem' }}>Designed & Developed with attention to detail</p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;
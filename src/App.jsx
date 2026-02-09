import React from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "/about" },
  { label: "Team", href: "/team" },
  { label: "Events", href: "/events" },
  { label: "Gallery", href: "/gallery" },
  { label: "Hall of Fame", href: "/hall-of-fame" },
  { label: "Alumni", href: "/alumni" },
  { label: "CodeLab", href: "/codelab" },
  { label: "Contact", href: "/contact" },
];

const quickAccess = [
  {
    title: "Past Events",
    description:
      "Have a look at the past events workshops, hackathons, and technical sessions.",
    href: "/events",
    accent: "primary",
    icon: "calendar",
  },
  {
    title: "CodeLab",
    description:
      "Access online compilers and development tools for various programming languages.",
    href: "/codelab",
    accent: "secondary",
    icon: "code",
  },
  {
    title: "Hall of Fame",
    description:
      "Celebrate the achievements of our top performers and innovators.",
    href: "/hall-of-fame",
    accent: "accent",
    icon: "trophy",
  },
];

const iconPaths = {
  calendar: (
    <>
      <path d="M8 2v4" />
      <path d="M16 2v4" />
      <rect width="18" height="18" x="3" y="4" rx="2" />
      <path d="M3 10h18" />
    </>
  ),
  code: (
    <>
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </>
  ),
  trophy: (
    <>
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
      <path d="M4 22h16" />
      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
    </>
  ),
};

export default function App() {
  return (
    <div className="page">
      <header className="nav">
        <div className="container nav-inner">
          <a className="brand" href="https://ltce.in/" aria-label="LTCE">
            <img
              src="https://res.cloudinary.com/dut5mb3ot/image/upload/v1756188750/1_jozdrp.png"
              alt="LTCE Logo"
            />
          </a>
          <span className="wordmark">CSESA</span>
          <a className="brand" href="#home" aria-label="CSESA Home">
            <img
              src="https://res.cloudinary.com/dut5mb3ot/image/upload/v1756238601/Untitled_design_1_ptzqbu.png"
              alt="CSESA Logo"
            />
          </a>
          <nav className="nav-links" aria-label="Primary">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
          <button className="menu-btn" type="button" aria-label="Open menu">
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="container hero-inner">
            <div className="hero-text">
              <div className="hero-logo">
                <img
                  src="https://res.cloudinary.com/dut5mb3ot/image/upload/v1756238601/Untitled_design_1_ptzqbu.png"
                  alt="CSESA Logo"
                />
              </div>
              <span className="badge">
                Computer Science Engineering Students Association
              </span>
              <h1>
                Learn Beyond <span>Academics</span>
              </h1>
              <p>
                Empowering students in IoT and CSBT departments through
                innovation, collaboration, and hands-on learning experiences
                that prepare you for the future of technology.
              </p>
              <div className="cta-row">
                <a className="btn primary" href="/events">
                  Explore Events
                </a>
                <a className="btn ghost" href="/team">
                  Meet the Team
                </a>
              </div>
            </div>
            <div className="hero-media">
              <img
                src="https://res.cloudinary.com/dut5mb3ot/image/upload/v1756834302/heropic_csesa2526_1_mcfe7d.png"
                alt="CSESA students working with IoT and technology"
              />
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-title">
              <h2>Quick Access</h2>
              <p>Jump to the sections you need most</p>
            </div>
            <div className="card-grid">
              {quickAccess.map((card) => (
                <a
                  key={card.title}
                  className={`card card-${card.accent}`}
                  href={card.href}
                >
                  <div className="card-header">
                    <div className="icon">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        {iconPaths[card.icon]}
                      </svg>
                    </div>
                    <div className="chip">Open</div>
                  </div>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <div className="footer-logo">
              <img
                src="https://res.cloudinary.com/dut5mb3ot/image/upload/v1756886374/Csesa_ryyvdm.png"
                alt="CSESA Logo"
              />
            </div>
            <div>
              <h3>CSESA</h3>
              <p>Computer Science Engineering Students Association - Learn Beyond Academics.</p>
            </div>
          </div>
          <div className="footer-links">
            <h4>Quick Links</h4>
            <a href="/about">About Us</a>
            <a href="/team">Team</a>
            <a href="/events">Events</a>
            <a href="/contact">Contact</a>
          </div>
          <div className="footer-links">
            <h4>Connect With Us</h4>
            <a href="https://www.linkedin.com/in/csesaiotcsbt//" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href="https://www.instagram.com/csesa__ltce/" target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a href="mailto:csesaiotcsbt@gmail.com">Email</a>
          </div>
        </div>
        <div className="footer-bottom">© 2025 CSESA. All rights reserved.</div>
      </footer>
    </div>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nur Fasya Febriarti — Product Manager" },
      { name: "description", content: "Product Manager  with 5+ years of experience connecting teams, improving processes, and delivering measurable impact across e-commerce and finance." },
      { property: "og:title", content: "Nur Fasya Febriarti — Product Management" },
      { property: "og:description", content: "Selected work in program delivery, product management, investment, and applied AI." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const experience = [
  { id: "W-04", year: "2025—NOW", company: "Bank Indonesia", context: "Representative Office · New York", role: "Trade & Investment Analyst", outcome: "Advanced a proposed USD 2B solar investment to the non-binding MOI stage. Applied GenAI to partnership workflows." },
  { id: "W-03", year: "2024—2025", company: "Big Red Ventures", context: "New York", role: "Investment Associate", outcome: "Evaluated 20+ early-stage startups. Completed due diligence on 3 pre-seed companies that received investment decisions." },
  { id: "W-02", year: "2022—2024", company: "Tokopedia", context: "GoTo / ByteDance · Jakarta", role: "Product Manager", outcome: "Delivered a 6-month gifting program across 15 teams / ~200 stakeholders. +15% multiple-address orders; −50% integration time." },
  { id: "W-01", year: "2020—2022", company: "Tokopedia", context: "GoTo / ByteDance · Jakarta", role: "Associate Product Manager", outcome: "Reduced storage costs by ~IDR 300M/month. Launched Product Bundling: IDR 10B+ monthly transaction value, 100K+ users." },
];

function Index() {
  const [active, setActive] = useState("index");
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) setActive(entry.target.id);
      }
    }, { rootMargin: "-5% 0px -55% 0px", threshold: 0 });
    for (const id of ["index", "work", "contact"]) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div className="site-sheet">
      <a className="skip-link" href="#index">Skip to content</a>
      <header className="site-header">
        <div className="name-mark">NUR FASYA FEBRIARTI</div>
        <div className="status-line"><span className="signal-dot" aria-hidden="true" /><span>PROGRAM MANAGER</span><span className="location">NEW YORK / INDONESIA</span></div>
        <nav aria-label="Main navigation">
          {[["index", "01:INDEX"], ["work", "02:WORK"], ["contact", "03:CONTACT"]].map(([id, label]) => (
            <a key={id} href={`#${id}`} className={active === id ? "active" : ""} aria-current={active === id ? "location" : undefined} onClick={() => setActive(id ?? "index")}>{label}</a>
          ))}
        </nav>
      </header>

      <main>
        <section id="index" className="section-row manifest" aria-labelledby="manifest-heading">
          <div className="section-label">§00 / PROFILE</div>
          <div className="section-content">
            <h1 id="manifest-heading">Product Manager. 5+ years connecting teams, simplifying complexity, and turning plans into measurable impact.</h1>
            <p className="muted intro">Cross-functional programs across e-commerce and finance. Experience aligning 15 teams and ~200 stakeholders, driving data-informed decisions, and improving processes with GenAI.</p>
          </div>
        </section>

        <section id="work" aria-labelledby="work-heading">
          <div className="work-heading"><h2 id="work-heading">§01 / SELECTED EXPERIENCE</h2><span>2020—PRESENT</span></div>
          <table className="experience-table">
            <caption className="sr-only">Professional experience and selected outcomes</caption>
            <thead><tr><th scope="col">ID</th><th scope="col">YEAR</th><th scope="col">ORGANIZATION</th><th scope="col">ROLE</th><th scope="col">SELECTED IMPACT</th></tr></thead>
            <tbody>{experience.map((job) => <tr key={job.id}>
              <td className="row-id">{job.id}</td><td className="year">{job.year}</td>
              <th scope="row"><span>{job.company}</span><span className="job-context muted">{job.context}</span></th>
              <td className="role">{job.role}</td><td className="impact muted">{job.outcome}</td>
            </tr>)}</tbody>
          </table>
        </section>

        <section className="section-row project" aria-labelledby="project-heading">
          <div className="section-label">§02 / KEY PROJECT</div>
          <div className="section-content project-content">
            <div><h2 id="project-heading">AI-Driven VC Analysis Platform</h2><p className="muted project-description">Led end-to-end development of an AI-powered platform for pitch deck analysis, financial data extraction, and investment screening. NLP + predictive machine learning.</p></div>
            <div className="project-result"><strong>−20%</strong><span className="muted">early-stage due<br />diligence time</span></div>
          </div>
        </section>

        <div className="credentials">
          <section aria-labelledby="education-heading"><h2 id="education-heading" className="section-label">§03 / EDUCATION</h2>
            <div className="education-item"><strong>MBA</strong><span>Cornell University<span className="muted credential-detail">SC Johnson College of Business | Tech </span></span></div>
            <div className="education-item"><strong>B.Eng </strong><span>Institut Teknologi Bandung<span className="muted credential-detail">Engineering</span></span></div>
          </section>
          <section aria-labelledby="skills-heading"><h2 id="skills-heading" className="section-label">§04 / CORE SKILLS</h2>
            <p>End-to-end program delivery · Stakeholder alignment · Scope & milestone planning · Risk & issue escalation · Agile / Scrum</p>
            <p className="muted technology">SQL · Advanced Excel · Jira · Confluence · Python (basic) · Generative AI</p>
          </section>
        </div>
      </main>

      <footer id="contact" aria-label="Contact">
        <span className="footer-label">§05 / CONTACT</span>
        <a className="email-link" href="mailto:hello@ffebriarti.site">hello@ffebriarti.site <span aria-hidden="true">↗</span></a>
        <a className="back-top" href="#index">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}

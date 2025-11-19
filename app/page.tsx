import Link from 'next/link';
import { cv } from '@/data/cv';

export default function HomePage() {
  return (
    <main className="container">
      <section className="hero">
        <h1 className="name">{cv.header.fullName}</h1>
        <p className="contact">
          {cv.header.phone} ? {cv.header.email} ? {cv.header.address}
          {cv.header.linkedin ? (
            <>
              {' '}
              ? <a href={cv.header.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            </>
          ) : null}
          {cv.header.website ? (
            <>
              {' '}
              ? <a href={cv.header.website} target="_blank" rel="noreferrer">Website</a>
            </>
          ) : null}
        </p>
        <div className="actions">
          <Link prefetch={false} href="/cv.pdf?download=1" className="button primary">Download PDF</Link>
          <Link prefetch={false} href="/cv.pdf" className="button">Open PDF</Link>
        </div>
      </section>

      <hr className="divider" />

      <section>
        <h2>Profile Summary</h2>
        <p className="summary">{cv.summary}</p>
      </section>

      <section>
        <h2>Education</h2>
        <ul className="list two-col">
          {cv.education.map((e) => (
            <li key={`${e.institution}-${e.years}`}> 
              <div className="row">
                <span className="bold">{e.degree}</span>
                <span className="muted">{e.years}</span>
              </div>
              <div className="muted">{e.institution}</div>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Work / Internship Experience</h2>
        <ul className="list">
          {cv.experience.map((job) => (
            <li key={`${job.company}-${job.years}`} className="card">
              <div className="row">
                <span className="bold">{job.position}</span>
                <span className="muted">{job.years}</span>
              </div>
              <div className="muted">{job.company}</div>
              <ul className="bullets">
                {job.points.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Skills</h2>
        <ul className="chips">
          {cv.skills.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Certificates & Training</h2>
        <ul className="list">
          {cv.certificates.map((c) => (
            <li key={`${c.name}-${c.year}`} className="row">
              <span>{c.name}</span>
              <span className="muted">{c.institution} ? {c.year}</span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Portfolio</h2>
        <ul className="list">
          {cv.portfolio.map((p) => (
            <li key={p.title} className="card">
              <div className="row">
                <span className="bold">{p.title}</span>
                {p.link ? (
                  <a href={p.link} className="muted" target="_blank" rel="noreferrer">Link</a>
                ) : <span />}
              </div>
              <p className="muted">{p.description}</p>
              <div className="row small">
                <span>Role: <span className="bold">{p.role}</span></span>
                <span>Tools: {p.tools.join(', ')}</span>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { projects } from '../data/projects'

export default function ProjectDetail() {
  const { slug } = useParams()
  const i = projects.findIndex(p => p.slug === slug)
  const p = projects[i]

  if (!p) {
    return (
      <main className="container" style={{ padding: '120px 28px' }}>
        <p>Project not found.</p>
        <Link to="/">← Back to portfolio</Link>
      </main>
    )
  }

  const next = projects[(i + 1) % projects.length]

  return (
    <main className="container" style={{ padding: '120px 28px', maxWidth: 800 }}>
      <Link to="/">← Back to projects</Link>
      <h1 className="section-title">{p.title}</h1>
      <p>{p.summary}</p>

      <h2>Question</h2><p>{p.question}</p>
      <h2>Data</h2><p>{p.data}</p>
      <h2>Tools</h2>
      <p>{p.tools.map(t => <span key={t} className="proj-tag">{t}</span>)}</p>
      <h2>Approach</h2>
      <ul>{p.approach.map(a => <li key={a}>{a}</li>)}</ul>
      <h2>Findings</h2>
      <ul>{p.findings.map(f => <li key={f}>{f}</li>)}</ul>
      <h2>Recommendation</h2><p>{p.recommendation}</p>

      <p>
        {p.links.repo && <a href={p.links.repo} target="_blank" rel="noopener noreferrer">View repository</a>}{' '}
        {p.links.live && <a href={p.links.live} target="_blank" rel="noopener noreferrer">View live</a>}
      </p>
      <Link to={`/projects/${next.slug}`}>Next project: {next.title} →</Link>
    </main>
  )
}
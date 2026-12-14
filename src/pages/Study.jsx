import React, { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { studies } from '../data/work'

const Study = () => {
  const { slug } = useParams()
  const study = studies.find((item) => item.slug === slug)

  useEffect(() => {
    document.title = study ? `${study.title} — Mahelet Kassa` : 'Mahelet Kassa'
    return () => {
      document.title = 'Mahelet Kassa'
    }
  }, [study])

  if (!study) {
    return (
      <article className="page">
        <h1>That study is not on this site.</h1>
        <p>
          <Link to="/work">Back to selected work</Link>
        </p>
      </article>
    )
  }

  return (
    <article className="page study">
      <p className="kicker">{study.kicker}</p>
      <h1>{study.title}</h1>
      <p className="status">{study.status}</p>
      <p className="lede">{study.summary}</p>
      {study.links.length > 0 && (
        <p className="row-links">
          {study.links.map((link) => (
            <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
              {link.label}
            </a>
          ))}
        </p>
      )}
      {study.sections.map((section) => (
        <section key={section.heading}>
          <h2>{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>
      ))}
      <p className="back">
        <Link to="/work">All work</Link>
      </p>
    </article>
  )
}

export default Study

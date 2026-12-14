import React from 'react'
import { Link } from 'react-router-dom'
import { earlier, studies } from '../data/work'

const WorkIndex = () => {
  return (
    <article className="page">
      <p className="kicker">Work</p>
      <h1>Selected systems</h1>
      <p className="lede">
        CareerOS, AgentForge, Zoma, and Tillred, then the earlier applications. A study
        is useful when it says what is running and what is still ahead.
      </p>

      <div className="study-index">
        {studies.map((study) => (
          <Link key={study.slug} to={`/work/${study.slug}`} className="study-row">
            <span className="kicker">{study.kicker}</span>
            <h2>{study.title}</h2>
            <p>{study.status}</p>
          </Link>
        ))}
      </div>

      <h2 className="section-break">Earlier applications</h2>
      <div className="earlier-grid">
        {earlier.map((item) => (
          <article key={item.title} className="earlier-card">
            <img src={item.image} alt="" />
            <h3>{item.title}</h3>
            <p>{item.summary}</p>
            <p className="row-links">
              {item.live && (
                <a href={item.live} target="_blank" rel="noopener noreferrer">
                  Live
                </a>
              )}
              {item.code && (
                <a href={item.code} target="_blank" rel="noopener noreferrer">
                  Code
                </a>
              )}
            </p>
          </article>
        ))}
      </div>
    </article>
  )
}

export default WorkIndex

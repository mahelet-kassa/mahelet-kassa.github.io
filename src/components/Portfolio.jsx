import React from 'react'
import { portfolioItems } from '../data/portfolioData'

const Portfolio = () => {
  return (
    <section id="portfolio" className="portfolio-section">
      <div className="section-header">
        <span className="section-label">Work</span>
        <h2 className="section-title">Selected systems</h2>
        <p className="section-subtitle">Shipped applications, from the storefront to the reservation desk.</p>
      </div>

      <div className="portfolio-grid">
        {portfolioItems.map((item) => (
          <article key={item.id} className="portfolio-card">
            <img src={`/${item.image}`} alt={item.alt} loading="lazy" />
            <div className="card-content">
              <h3 className="card-title">{item.title}</h3>
              <p className="card-description">{item.summary}</p>
              <ul className="stack-list">
                {item.stack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
              <div className="card-links">
                {item.liveUrl && (
                  <a href={item.liveUrl} target="_blank" rel="noopener noreferrer" className="card-link">
                    <i className="fa-solid fa-external-link-alt"></i> Live
                  </a>
                )}
                {item.githubUrl && (
                  <a href={item.githubUrl} target="_blank" rel="noopener noreferrer" className="card-link">
                    <i className="fa-brands fa-github"></i> Code
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Portfolio

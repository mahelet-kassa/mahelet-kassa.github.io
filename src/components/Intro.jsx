import React from 'react'
import { smoothScroll } from '../utils/smoothScroll'

const Intro = () => {
  return (
    <section id="intro" className="hero-section">
      <div className="hero-content">
        <p className="eyebrow">Boston · Full-stack · Applied AI</p>
        <h1 className="hero-name">Mahelet Kassa</h1>
        <p className="hero-description">
          I build web systems with React, Java, and AWS, and I am taking that work toward applied machine learning.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#portfolio" onClick={(e) => { e.preventDefault(); smoothScroll('#portfolio') }}>
            Selected work
          </a>
          <a className="btn btn-outline" href="/MAHELET KASSA.pdf" target="_blank" rel="noopener noreferrer">
            Resume
          </a>
          <div className="hero-social">
            <a href="https://github.com/mahelet-kassa" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <i className="fa-brands fa-github"></i>
            </a>
            <a href="https://www.linkedin.com/in/mahelet-kassa/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <i className="fa-brands fa-linkedin"></i>
            </a>
            <a href="mailto:maheletkassa1@gmail.com" aria-label="Email">
              <i className="fa-solid fa-envelope"></i>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Intro

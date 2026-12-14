import React from 'react'
import { Link } from 'react-router-dom'
import { studies } from '../data/work'

const Home = () => {
  return (
    <>
      <section className="hero">
        <p className="kicker">Software engineer · Boston</p>
        <h1>The system around the problem.</h1>
        <p className="statement">Code, a company, and applied AI still in the open.</p>
        <p className="lede">
          Boston. Enterprise software, a company I handed on, and applied AI with the
          unfinished parts labeled.
        </p>
        <div className="actions">
          <Link className="button" to="/work">
            Selected work
          </Link>
          <Link className="button quiet" to="/about">
            About
          </Link>
        </div>
      </section>

      <section className="band">
        <div className="band-head">
          <h2>Selected work</h2>
          <Link to="/work">All work</Link>
        </div>
        <div className="study-index">
          {studies.slice(0, 3).map((study) => (
            <Link key={study.slug} to={`/work/${study.slug}`} className="study-row">
              <span className="kicker">{study.kicker}</span>
              <h3>{study.title}</h3>
              <p>{study.status}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="band records">
        <h2>Three records</h2>
        <div className="tool-row">
          <span>2020–2025</span>
          <p>Software engineer, Blue Cross Blue Shield of Massachusetts</p>
        </div>
        <div className="tool-row">
          <span>Zoma</span>
          <p>Specialty coffee, now run by my parents</p>
        </div>
        <div className="tool-row">
          <span>Applied AI</span>
          <p>CareerOS docs are published. AgentForge is still an audit.</p>
        </div>
      </section>
    </>
  )
}

export default Home

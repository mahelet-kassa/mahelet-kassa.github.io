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
          From 2020 to 2025 I was a software engineer at Blue Cross Blue Shield of
          Massachusetts, in a regulated platform that had to keep working while it changed.
          I have shipped my own applications. I started Zoma Coffee Roaster and handed the
          company to my parents. Applied AI is the next system, and the studies say exactly
          how far it is.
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
              <p>{study.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="band split">
        <div>
          <h2>One practice, three records</h2>
          <p>
            At Blue Cross the work was an enterprise application: a legacy Angular platform
            moving to React, Java and Spring Boot, and the care a regulated system requires.
            Zoma was the same kind of problem outside of software: suppliers, packaging, a
            brand, and a way to sell, then a clean handoff to the people who run it.
            CareerOS and AgentForge are the intelligent systems. They are early, and they
            already have a rule. A generated line has to trace to a real fact. A clinical
            answer has to stop when the chart does not support it.
          </p>
        </div>
        <ul className="plain-list">
          <li>Enterprise software in a regulated environment</li>
          <li>A specialty coffee business, handed to my parents</li>
          <li>Applied AI, with the unfinished work labeled</li>
        </ul>
      </section>
    </>
  )
}

export default Home

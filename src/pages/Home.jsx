import React from 'react'
import { Link } from 'react-router-dom'
import { studies } from '../data/work'

const Home = () => {
  return (
    <>
      <section className="hero">
        <p className="kicker">Software engineer · AI and intelligent systems · Boston</p>
        <h1>Engineering intelligent systems.</h1>
        <p className="statement">Solving real-world problems.</p>
        <p className="lede">
          I design a system around a problem, connect the parts that have to work together,
          and ship something a person can use. That has meant product code, and it has meant
          a coffee business I built and then handed to my parents.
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
          <h2>How the work fits together</h2>
          <p>
            Software projects show that I can design and build a product. Zoma shows that I
            can stand up an operation when the pieces are suppliers, packaging, a brand, and
            a sales path. The AI work is the same habit pointed at software that has to
            retrieve, decide, and stop.
          </p>
        </div>
        <ul className="plain-list">
          <li>Application and API design</li>
          <li>Integrations with a hard boundary</li>
          <li>Cloud deployment when the app needs it</li>
          <li>A business built and handed over, not a café</li>
        </ul>
      </section>
    </>
  )
}

export default Home

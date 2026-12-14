import React from 'react'
import { Link } from 'react-router-dom'

const toolGroups = [
  {
    label: 'Interfaces',
    tools: [
      ['devicon-react-original colored', 'React'],
      ['devicon-typescript-plain colored', 'TypeScript'],
      ['devicon-javascript-plain colored', 'JavaScript'],
      ['devicon-angularjs-plain colored', 'Angular'],
    ],
  },
  {
    label: 'Services',
    tools: [
      ['devicon-java-plain colored', 'Java'],
      ['devicon-spring-plain colored', 'Spring Boot'],
      ['devicon-nodejs-plain colored', 'Node.js'],
      ['devicon-express-original', 'Express'],
    ],
  },
  {
    label: 'Data and delivery',
    tools: [
      ['devicon-postgresql-plain colored', 'PostgreSQL'],
      ['devicon-mongodb-plain colored', 'MongoDB'],
      ['devicon-amazonwebservices-plain colored', 'AWS'],
      ['devicon-docker-plain colored', 'Docker'],
    ],
  },
]

const AboutPage = () => {
  return (
    <article className="page about-page">
      <p className="kicker">About</p>
      <h1>Engineer, learning the model side.</h1>

      <div className="about-grid">
        <div className="image-wrapper">
          <img src="/images/Mahi-profile.jpg" alt="Mahelet Kassa" />
        </div>
        <div>
          <h2>Full-stack engineer in Boston</h2>
          <p>
            I have a B.S. in Computer Science and Business Administration from
            Messiah University. At Blue Cross Blue Shield of Massachusetts I worked
            on React, Angular, Java, and cloud systems in a regulated environment.
          </p>
          <p>
            I am studying applied machine learning so the systems I build can do more
            than move data around.
          </p>
          <dl className="facts">
            <div>
              <dt>Location</dt>
              <dd>Boston, MA</dd>
            </div>
            <div>
              <dt>Recent role</dt>
              <dd>Software Engineer, BCBS Massachusetts</dd>
            </div>
            <div>
              <dt>Education</dt>
              <dd>B.S. Computer Science & Business</dd>
            </div>
            <div>
              <dt>Also</dt>
              <dd>Zoma Coffee, now run by my parents</dd>
            </div>
          </dl>
          <div className="actions">
            <a className="button" href="/MAHELET KASSA.pdf" target="_blank" rel="noopener noreferrer">
              Resume
            </a>
            <Link className="button quiet" to="/contact">
              Contact
            </Link>
          </div>
        </div>
      </div>

      <section className="tool-board">
        <h2>Tools</h2>
        {toolGroups.map((group) => (
          <div key={group.label} className="tool-row">
            <span>{group.label}</span>
            <ul>
              {group.tools.map(([icon, name]) => (
                <li key={name}>
                  <i className={icon} aria-hidden="true"></i>
                  {name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </article>
  )
}

export default AboutPage

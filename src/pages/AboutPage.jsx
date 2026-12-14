import React from 'react'
import { Link } from 'react-router-dom'

const AboutPage = () => {
  return (
    <article className="page">
      <p className="kicker">About</p>
      <h1>Engineer, then operator, then back to the system.</h1>
      <div className="about-layout">
        <img
          src="/images/Mahi-profile.jpg"
          alt="Mahelet Kassa"
          width="165"
          height="181"
        />
        <div className="prose">
          <p>
            I am a software engineer in Boston. I build products and the connections
            between them. The through-line is a problem with more than one part: an
            application and its data, a chart and the sentence a physician can trust,
            or a coffee business that has to source, pack, and sell before it is a brand.
          </p>
          <p>
            From April 2020 to December 2025 I was a software engineer at Blue Cross Blue
            Shield of Massachusetts. The work included an enterprise move from a legacy
            Angular application to React, cloud designs for older systems using Spring Boot
            and TAS, and applications in React, Angular, Node.js, and Java. I also mentored
            interns and contributed to API monitoring. Before that I worked at Messiah
            College and as a data analytics intern at HOPE International.
          </p>
          <p>
            I have a B.S. in Computer Science and Business Administration from Messiah
            University, 2018, and a Scrum Master certification. I started Zoma Coffee
            Roaster and handed the operation to my parents. I do not run it now.
          </p>
          <p>
            The intelligent-systems work is in progress and labeled that way. CareerOS has
            a foundation and empty product screens. AgentForge is still an audit of
            OpenEMR, not a clinical product. <Link to="/work">The studies say which is which.</Link>
          </p>
          <p>
            <a href="/MAHELET KASSA.pdf" target="_blank" rel="noopener noreferrer">
              Resume PDF
            </a>
          </p>
        </div>
      </div>
    </article>
  )
}

export default AboutPage

import React from 'react'
import { Link } from 'react-router-dom'

const AboutPage = () => {
  return (
    <article className="page">
      <p className="kicker">About</p>
      <h1>I build software. I have also had to run the business.</h1>
      <div className="about-layout">
        <img
          src="/images/Mahi-profile.jpg"
          alt="Mahelet Kassa"
          width="165"
          height="181"
        />
        <div className="prose">
          <p>
            I am a software engineer in Boston. The work I trust is a problem with more
            than one part, and the job is to make those parts hold together. Sometimes
            that is an application and its API. Sometimes it is a company that has to
            source, pack, and sell before the brand means anything.
          </p>
          <p>
            From April 2020 to December 2025 I was a software engineer at Blue Cross Blue
            Shield of Massachusetts. I contributed to an enterprise move from a legacy
            Angular application to React, worked on cloud designs for older systems with
            Spring Boot and TAS, and built with React, Angular, Node.js, and Java. I
            mentored interns and contributed to API monitoring. Before that I kept web
            platforms at Messiah College and worked as a data analytics intern at HOPE
            International.
          </p>
          <p>
            I have a B.S. in Computer Science and Business Administration from Messiah
            University, 2018, and a Scrum Master certification. I started Zoma Coffee
            Roaster, an Ethiopian specialty coffee business, and handed it to my parents.
            They operate it. There is no café, and I am not the operator.
          </p>
          <p>
            Applied AI is the direction, and it is labeled at the depth the code supports.
            CareerOS has a real foundation and empty product screens. AgentForge is an
            OpenEMR audit, before any clinical agent. <Link to="/work">The studies are the record.</Link>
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

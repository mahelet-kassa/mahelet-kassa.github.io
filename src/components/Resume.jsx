import React from 'react'

const roles = [
  {
    title: 'Software Engineer',
    org: 'Blue Cross Blue Shield of Massachusetts',
    period: 'April 2020 – December 2025',
    points: [
      'Contributed to an enterprise migration from a legacy Angular application to React, refactoring components with the UX team.',
      'Designed cloud architectures for modernizing legacy systems with Spring Boot and TAS.',
      'Built and deployed applications with React, Angular, Node.js, and Java, and mentored interns through interviews and onboarding.',
      'Contributed to monitoring tools and dashboards for API performance and data integrity.',
    ],
    skills: ['React', 'Angular', 'Java', 'Spring Boot', 'AWS'],
  },
  {
    title: 'Website and Assessment Coordinator',
    org: 'Messiah College · Mechanicsburg, PA',
    period: 'August 2017 – May 2018',
    points: [
      'Maintained databases and web platforms, improving data integrity, accessibility, and the user experience.',
      'Kept data collection and reporting accurate and on time.',
    ],
  },
  {
    title: 'Data Analytics Intern',
    org: 'HOPE International · Lancaster, PA',
    period: 'May 2017 – August 2017',
    points: [
      'Collected and interpreted data to find trends and correlations.',
      'Turned that analysis into strategies for decisions and engagement.',
    ],
  },
  {
    title: 'Information Technology Assistant',
    org: 'Messiah College · Mechanicsburg, PA',
    period: 'January 2017 – August 2017',
    points: [
      'Diagnosed system errors and kept the IT infrastructure reliable.',
      'Ran backups and maintained documentation for data integrity and compliance.',
    ],
  },
]

const Resume = () => {
  return (
    <section id="resume" className="resume-section">
      <div className="section-header">
        <span className="section-label">Experience</span>
        <h2 className="section-title">Where the work has been</h2>
      </div>

      <div className="role-list">
        {roles.map((role) => (
          <article key={role.title + role.period} className="role">
            <div className="role-head">
              <h3 className="role-title">{role.title}</h3>
              <span className="role-period">{role.period}</span>
            </div>
            <p className="role-org">{role.org}</p>
            <ul className="role-points">
              {role.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            {role.skills && (
              <ul className="stack-list">
                {role.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>

      <div className="study-grid">
        <article className="study-card">
          <h3 className="column-title">
            <i className="fa-solid fa-graduation-cap"></i> Education
          </h3>
          <p className="role-title">B.S. Computer Science and Business Administration</p>
          <p className="role-org">Messiah University · Mechanicsburg, PA · 2018</p>
        </article>
        <article className="study-card">
          <h3 className="column-title">
            <i className="fa-solid fa-certificate"></i> Training
          </h3>
          <p className="role-title">Scrum Master Certified</p>
          <p className="role-org">Studying applied machine learning alongside the full-stack work.</p>
        </article>
      </div>

      <div className="resume-download">
        <a href="/MAHELET KASSA.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-large">
          <i className="fa-solid fa-download"></i> Download Full Resume
        </a>
      </div>
    </section>
  )
}

export default Resume

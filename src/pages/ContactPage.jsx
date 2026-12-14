import React from 'react'

const ContactPage = () => {
  return (
    <article className="page">
      <p className="kicker">Contact</p>
      <h1>Start with the problem.</h1>
      <p className="lede">
        Roles, collaborations, and a straight conversation about a system you need built
        or untangled. Email opens your mail client. There is no form on this site.
      </p>
      <ul className="contact-list">
        <li>
          <span>Email</span>
          <a href="mailto:maheletkassa1@gmail.com">maheletkassa1@gmail.com</a>
        </li>
        <li>
          <span>LinkedIn</span>
          <a href="https://www.linkedin.com/in/mahelet-kassa/" target="_blank" rel="noopener noreferrer">
            linkedin.com/in/mahelet-kassa
          </a>
        </li>
        <li>
          <span>GitHub</span>
          <a href="https://github.com/mahelet-kassa" target="_blank" rel="noopener noreferrer">
            github.com/mahelet-kassa
          </a>
        </li>
        <li>
          <span>Location</span>
          <span>Boston, MA</span>
        </li>
      </ul>
    </article>
  )
}

export default ContactPage

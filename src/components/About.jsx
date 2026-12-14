import React from 'react'

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <div className="section-header">
          <span className="section-label">About</span>
          <h2 className="section-title">Engineer, learning the model side.</h2>
        </div>

        <div className="about-grid">
          <div className="about-image">
            <div className="image-wrapper">
              <img src="images/Mahi-profile.jpg" alt="Mahelet Kassa - Full Stack Software Engineer" loading="lazy" />
            </div>
          </div>

          <div className="about-text">
            <h3>Full-stack engineer in Boston</h3>
            <p>
              I'm a full-stack engineer in Boston with a B.S. in Computer Science and
              Business Administration from Messiah University. At Blue Cross Blue Shield
              of Massachusetts I worked on React, Angular, Java, and cloud systems in a
              regulated environment.
            </p>
            <p>
              I'm studying applied machine learning so the systems I build can do more
              than move data around.
            </p>
            
            <div className="about-details">
              <div className="detail-item">
                <span className="detail-label">Location</span>
                <span className="detail-value">Boston, MA</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Recent role</span>
                <span className="detail-value">Software Engineer, BCBS Massachusetts</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Education</span>
                <span className="detail-value">B.S. Computer Science & Business</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Interests</span>
                <span className="detail-value">AI/ML, Cloud, Startups</span>
              </div>
            </div>

            <div className="about-buttons">
              <a href="/MAHELET KASSA.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <i className="fa-solid fa-download"></i> Download Resume
              </a>
              <a href="mailto:maheletkassa1@gmail.com" className="btn btn-outline">
                <i className="fa-solid fa-envelope"></i> Contact Me
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

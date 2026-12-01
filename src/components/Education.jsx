import React from 'react'
import './Education.css'

function Education() {
  return (
    <>
     <section className="education-section" id="education">

      <h2 className="section-title">
        My <span>Education</span>
      </h2>

      <div className="education-container">

        <div className="education-card">
          <div className="edu-year">B.Tech</div>

          <h3>Computer Science and Engineering</h3>

          <h4>IIITDM Kurnool</h4>

          <p>
            Graduated with a degree in Computer Science
            and Engineering. Developed knowledge in
            programming, software development, and
            modern technologies.
          </p>

          <span className="edu-status">Graduated</span>
        </div>

        <div className="education-card">
          <div className="edu-year">Intermediate</div>

          <h3>Intermediate Education</h3>

          <h4>Krishna Chaitanya Jr College, Nellore</h4>

          <p>
            Completed intermediate education with
            a foundation in mathematics and science <br/>  <br />
            <b>Percentage:</b> 95 
          </p>
        </div>

        <div className="education-card">
          <div className="edu-year">SSC</div>

          <h3>Secondary School Education</h3>

          <h4>ZPP High School, Muthukur</h4>

          <p>
            Completed secondary school education
            and developed a strong academic foundation. <br /> <br />
            <b>Percentage:</b> 94
          </p>
        </div>

      </div>

    </section>

    </>
  );
}

export default Education

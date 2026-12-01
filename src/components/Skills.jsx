import React from 'react'
import './Skills.css'

function Skills() {
  
    const skills = [
        { name: "Python", icon: "devicon-python-plain colored" },
         { name: "C++", icon: "devicon-cplusplus-plain colored" },
        { name: "JavaScript", icon: "devicon-javascript-plain colored" },
        { name: "HTML5", icon: "devicon-html5-plain colored" },
        { name: "CSS3", icon: "devicon-css3-plain colored" },
        { name: "React", icon: "devicon-react-original colored" },
        { name: "Bootstrap", icon: "devicon-bootstrap-plain colored" },
        { name: "MySQL", icon: "devicon-mysql-plain colored" },
        { name: "GitHub", icon: "devicon-github-original" },
        { name: "VS Code", icon: "devicon-vscode-plain colored" }
    ];

    return (
        <section className="skills-section" id="skills">

            <h2 className="section-title">
                My <span>Skills</span>
            </h2>

            <p className="skills-subtitle">
                Technologies and tools I use to build applications
            </p>

            <div className="skills-container">

                {skills.map((skill, index) => (
                    <div className="skill-card" key={index}>

                        <i className={skill.icon}></i>

                        <h3>{skill.name}</h3>

                    </div>
                ))}

            </div>

        </section>
  );
}

export default Skills;

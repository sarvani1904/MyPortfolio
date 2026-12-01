
import './Projects.css';

import deepfake from '../assets/deepfake.png'
import speech from '../assets/speech.png';
import findit from '../assets/findit.png';

function Projects() {

    const projects = [
        {
            id: 1,
            title: "Deepfake Detection System",
            image: deepfake,
            description: "An AI-based system that detects manipulated videos using Diffusion Residual Fingerprinting and deep learning.",
            technologies: ["Python", "PyTorch", "OpenCV", "Deep Learning"],
            github: "#",
            category: "AI / ML"
        },
        {
            id: 2,
            title: "Cross-Lingual Speech Translator",
            image: speech,
            description: "A speech-to-speech translation application that converts spoken language into another language using speech recognition, machine translation and text-to-speech.",
            technologies: ["Python", "Flask", "Whisper", "MarianMT", "gTTS"],
            github: "#",
            category: "AI / NLP"
        },
        {
            id: 3,
            title: "FindIt - Lost & Found Portal",
            image: findit,
            description: "A web platform where users can report lost items and browse found items to reconnect people with their belongings.",
            technologies: ["React", "HTML", "CSS", "JavaScript"],
            github: "#",
            category: "Web Development"
        }
    ];

    return (
        <section className="projects-section" id="projects">

            <h2 className="section-title">
                My <span>Projects</span>
            </h2>

            <p className="projects-subtitle">
                Some of the projects I have worked on
            </p>

            <div className="projects-container">

                {projects.map((project) => (
                    <div className="project-card" key={project.id}>

                        <img
                            src={project.image}
                            alt={project.title}
                            className="project-image"
                        />

                        <span className="project-category">
                            {project.category}
                        </span>

                        <h3>{project.title}</h3>

                        <p>{project.description}</p>

                        <div className="tech-stack">
                            {project.technologies.map((tech, index) => (
                                <span key={index}>{tech}</span>
                            ))}
                        </div>

                        <a
                            href={project.github}
                            className="project-btn"
                            target="_blank"
                            rel="noreferrer"
                        >
                            View GitHub ↗
                        </a>

                    </div>
                ))}

            </div>
        </section>
    );
}

export default Projects;

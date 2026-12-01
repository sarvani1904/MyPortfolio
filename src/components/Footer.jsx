
import './Footer.css';

function Footer() {
    return (
        <footer className="footer" id="contact">

            <div className="footer-container">

                {/* Brand */}
                <div className="footer-brand">
                    <h2>Sarvani<span>.</span></h2>

                    <p>
                        Building meaningful digital experiences
                        with code and creativity.
                    </p>
                </div>

                {/* Quick Links */}
                <div className="footer-links">
                    <h3>Quick Links</h3>

                    <a href="#home">Home</a>
                    <a href="#education">Education</a>
                    <a href="#skills">Skills</a>
                    <a href="#projects">Projects</a>
                </div>

                {/* Contact */}
                <div className="footer-contact">
                    <h3>Get In Touch</h3>

                    <a href="mailto:yourmail@gmail.com">
                        <i className="bi bi-envelope-fill"></i>
                        Email Me
                    </a>

                    <a href="https://github.com/yourusername"
                       target="_blank" rel="noreferrer">
                        <i className="bi bi-github"></i>
                        GitHub
                    </a>

                    <a href="https://linkedin.com/in/yourusername"
                       target="_blank" rel="noreferrer">
                        <i className="bi bi-linkedin"></i>
                        LinkedIn
                    </a>
                </div>

            </div>

            <div className="footer-bottom">
                <p>
                    © {new Date().getFullYear()} Sarvani Rayala.
                    All Rights Reserved.
                </p>

                <a href="#home">Back to Top ↑</a>
            </div>

        </footer>
    );
}

export default Footer;

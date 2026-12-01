
import './Navbar.css';
import React from 'react';
import '../bootstrap/bootstrap.min.css';
import image from '../assets/photo.jpeg';

function Navbar() {
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark">
        <div className="container-fluid">

          <a className="navbar-brand" href="#">
            Sarvani.
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a className="nav-link" href="#home">Home</a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#education">Education</a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#skills">Skills</a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#projects">Projects</a>
              </li>
            </ul>
          </div>

        </div>
      </nav>

      {/* Home section */}
      <main>
        <section className="main" id="home">

          <div className="img">
            <img src={image} alt="Sarvani Rayala" />
          </div>

          <div className="about">

            <h1>Hi, I'm <span>Sarvani Rayala!</span></h1>

            <h3 className="text-animation">
              I'm a <span></span>
            </h3>

            <p>
              A passionate Computer Science graduate who loves
              building creative and user-friendly web applications.
              I'm enthusiastic about learning new technologies,
              solving problems, and turning ideas into real-world
              applications.
            </p>

            <a href="#education" className="hero-btn">
              Explore More
            </a>

          </div>
        </section>
      </main>
    </>
  );
}

export default Navbar;

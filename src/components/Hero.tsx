import React from 'react'
import profileImg from '../assets/profile.png'
import './Hero.css'

const Hero: React.FC = () => {
  return (
    <section className="hero">
      {/* Navbar */}
      <nav className="hero__nav">
        <span className="hero__nav-logo">Divyank Prajapati</span>
        <ul className="hero__nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <a href="/Divyank_Prajapati_Resume.pdf" download className="hero__nav-resume">
          ⬇ Resume
        </a>
      </nav>

      {/* Top left label */}
      <div className="hero__top-left">
        <span className="hero__role">Fullstack Developer</span>
        <span className="hero__role-line" />
      </div>

      {/* Top right label */}
      <div className="hero__top-right">
        <span>Let's build something great together.</span>
      </div>

      {/* Center photo */}
      <div className="hero__photo-wrap">
        <img src={profileImg} alt="Divyank Prajapati" className="hero__photo" />
      </div>

      {/* Left contact info */}
      <div className="hero__contact">
        <span className="hero__contact-star">✦</span>
        <p>Mehsana, Gujarat</p>
        <p>India</p>
        <p>+91 9016747804</p>
        <p>prajapatidivyank251@gmail.com</p>
      </div>

      {/* Bottom center content */}
      <div className="hero__content">
        <h1 className="hero__name">Divyank Prajapati</h1>
        <p className="hero__desc">
          I'm a MERN Stack Developer at Limbani Software, building modern web applications<br />
          using React.js, Node.js, Express.js and MongoDB. Experienced in REST APIs,<br />
          AI Agents, Prompt Engineering, testing and performance optimization.
        </p>
        <div className="hero__actions">
          <a href="#projects" className="hero__btn-primary">Explore My Work →</a>
          <a href="#contact" className="hero__btn-secondary">✉ Contact Me</a>
        </div>
      </div>

      {/* Scroll down */}
      <div className="hero__scroll">
        <div className="hero__scroll-icon">
          <div className="hero__scroll-dot" />
        </div>
        <span>Scroll Down</span>
      </div>

      {/* Bottom bar */}
      <div className="hero__bottom-bar">
        <div className="hero__skills">
          <span className="hero__skills-line" />
          <span>React.js | Node.js | Express.js | MongoDB | REST APIs | AI Agents</span>
        </div>
        <span className="hero__copyright">© 2025 Divyank Prajapati. All rights reserved.</span>
      </div>
    </section>
  )
}

export default Hero

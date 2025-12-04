import React from "react";
import "./Styles/Hero.css";
import profilePic from "../assets/pic3.jpeg";
import { FaGithub, FaLinkedin } from 'react-icons/fa'

const Hero = () => {
    return (
        <section className="hero" id="hero">
            <div className="hero-container">
                <div className="hero-text">
                    <h1>Hi, I am <span>Shanmuga Priya</span></h1>
                    <h3>MERN Stack Developer (Fresher)</h3>
                    <p>
                        I am currently learning MERN stack and building modern web projects.
                        Passionate about full stack development and creating clean, responsive UI.
                    </p>

                    <div className="hero-buttons">
                        <a href="#portfolio" className="btn-primary">See My Work</a>
                        <a href="#contact" className="btn-outline">Contact Me</a>
                    </div>
                </div>
                <div className="d-flex flex-column">
                    <div className="hero-img">
                        <img src={profilePic} alt="Shanmuga Priya" />
                    </div>

                    <div className="hero-socials">
                        <a href="https://github.com/priya-6655" target="_blank" rel="noreferrer">
                            <FaGithub size={28} />
                        </a>
                        <a href="https://www.linkedin.com/in/shanmuga-priya-p-387849248/" target="_blank" rel="noreferrer">
                            <FaLinkedin size={28} />
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;

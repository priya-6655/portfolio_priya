import React from "react";
import "./Styles/About.css";
import profilePic from "../assets/pic1.jpeg"; // put your image in assets

function About() {
    return (
        <section className="about section" id="about">
            <div className="container about-container">
                <div className="about-img">
                    <img src={profilePic} alt="Profile" />
                </div>

                <div className="about-content">
                    <h2 className="section-title">About Me</h2>
                    <p className="about-text">
                        Hi, I'm <span className="highlight">Shanmugapriya</span>,an aspiring MERN Stack Developer with
                        a strong passion for building modern, responsive, and user-friendly web applications. Currently,
                        I am enhancing my skills through real-time projects, focusing on both frontend and backend development.
                    </p>


                    <p className="about-text">
                        I’m passionate about building modern web applications, focusing on clean code, responsive design,
                        and meaningful user experiences.
                    </p>

                    <a href="/resume/Shanmuga_Priya_Resume_MERN_Stack_Developer_2025.pdf" download className="btn btn-primary">
                        Download CV
                    </a>
                </div>
            </div>
        </section>
    );
}

export default About;

// src/components/Portfolio.jsx
import React from "react";
import "./Styles/Portfolio.css";

function Portfolio() {
    const projects = [
        {
            img: "https://image.thum.io/get/https://online-dress-shop.vercel.app/",
            title: "Front-End Project",
            desc: 'Developed a responsive online dress shop using HTML, CSS, Bootstrap, and JavaScript.',
            link: "https://online-dress-shop.vercel.app/"
        },
        {
            img: "https://image.thum.io/get/https://json-server-three-ruby.vercel.app/",
            title: "Backend Project",
            desc: 'Built a CRUD application with React for the frontend and JSON Server as a backend API.',
            link: "https://json-server-three-ruby.vercel.app/"
        },
        {
            img: "https://image.thum.io/get/https://evs-psi.vercel.app/",
            title: "Capstone Project",
            desc: 'Created a full-stack event management system using React, Node.js, Express.js, and MySQL for database storage.',
            link: "https://evs-psi.vercel.app/"
        },
    ];

    return (
        <section id="portfolio" className="portfolio">
            <h2 className="section-title">Projects</h2>
            <div className="portfolio-grid">
                {projects.map((p, i) => (
                    <div key={i} className="portfolio-card">
                        <img src={p.img} alt={p.title} />
                        <h4>{p.title}</h4>
                        <p style={{ fontSize: "12px", color: "#4dfe", fontWeight: "bold" }}>{p.desc}</p>
                        <a
                            href={p.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn"
                        >
                            View Project
                        </a>
                    </div>
                ))}
            </div>
        </section>
    );
}
export default Portfolio;

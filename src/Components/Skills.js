// src/components/Skills.jsx
import React from "react";
import "./Styles/Skills.css";
import { AiFillCheckCircle } from "react-icons/ai";


function Skills() {
    const frontendSkills = [
        { name: "HTML", level: "Experienced" },
        { name: "CSS", level: "Experienced" },
        { name: "Bootstrap", level: "Experienced" },
        { name: "JavaScript", level: "Experienced" },
        { name: "React", level: "Intermediate" },
    ];

    const backendSkills = [
        { name: "Node JS", level: "Intermediate" },
        { name: "Express JS", level: "Intermediate" }
    ];

    const database = [
        { name: "MySQL", level: "Intermediate" },
        { name: "MongoDB", level: "Intermediate" }
    ]

    return (
        <section id="skills" className="skills-section">
            <h2 className="section-title">Skills</h2>
            <div className="skills-container">

                <div className="skills-box">
                    <h3>Frontend Development</h3>

                    {frontendSkills.map((skill, i) => (
                        <div key={i} className="skill-item">

                            <div style={{ display: 'flex', gap: "15px" }}>
                                <AiFillCheckCircle size={18} color="#4dfe" />
                                <span>{skill.name}</span>
                            </div>
                            <span style={{ color: "#4dfe" }}>{skill.level}</span>
                        </div>
                    ))}

                </div>


                <div className="skills-box">
                    <h3>Backend Development</h3>

                    {backendSkills.map((skill, i) => (
                        <div key={i} className="skill-item">

                            <div style={{ display: 'flex', gap: "15px" }}>
                                <AiFillCheckCircle size={18} color="#4dfe" />
                                <span>{skill.name}</span>
                            </div>
                            <span style={{ color: "#4dfe" }}>{skill.level}</span>
                        </div>
                    ))}

                </div>


                <div className="skills-box">
                    <h3>Backend Development</h3>

                    {database.map((skill, i) => (
                        <div key={i} className="skill-item">

                            <div style={{ display: 'flex', gap: "15px" }}>
                                <AiFillCheckCircle size={18} color="#4dfe" />
                                <span>{skill.name}</span>
                            </div>
                            <span style={{ color: "#4dfe" }}>{skill.level}</span>
                        </div>
                    ))}

                </div>

            </div>
        </section>
    );
}

export default Skills;

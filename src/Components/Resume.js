// src/components/Resume.jsx
import React, { useEffect, useState, useRef } from "react";
import "./Styles/Resume.css";

function Resume() {
    const education = [
        {
            title: "B.Sc. Information Technology",
            year: "2015 - 2018",
            University: "Bharathiyar University",
            college: "Vellalar College For Women",
            Place: "Erode",
            highlights: [
                "Built a strong foundation in programming, databases, and web technologies",
                "Completed academic projects in web application development",
                "Participated in technical workshops and seminars",
            ],
        },
    ];

    const [visibleItems, setVisibleItems] = useState([]);
    const [currentText, setCurrentText] = useState("");
    const [isTyping, setIsTyping] = useState(false);

    const itemIndexRef = useRef(0);
    const charIndexRef = useRef(0);

    useEffect(() => {
        const highlights = education[0].highlights;

        function typeNextChar() {
            const itemIndex = itemIndexRef.current;
            const charIndex = charIndexRef.current;

            if (itemIndex < highlights.length) {
                if (charIndex < highlights[itemIndex].length) {
                    setIsTyping(true);
                    setCurrentText((prev) => prev + highlights[itemIndex][charIndex]);
                    charIndexRef.current++;
                    setTimeout(typeNextChar, 50);
                } else {
                    setVisibleItems((prev) => [...prev, highlights[itemIndex]]);
                    setCurrentText("");
                    setIsTyping(false);

                    itemIndexRef.current++;
                    charIndexRef.current = 0;

                    setTimeout(typeNextChar, 800);
                }
            } else {

                setTimeout(() => {
                    setVisibleItems([]);
                    setCurrentText("");
                    itemIndexRef.current = 0;
                    charIndexRef.current = 0;
                    typeNextChar();
                }, 2000);
            }
        }

        typeNextChar();
    }, []);

    return (
        <section id="resume" className="resume">
            <h2 className="section-title">Resume</h2>
            <div className="resume-grid">
                <div>
                    <h3>Education</h3>
                    {education.map((edu, i) => (
                        <div key={i} className="resume-item">
                            <div className="resume-left">
                                <h4>{edu.title}</h4>
                                <span>{edu.year}</span>
                                <p>{edu.college}</p>
                                <p>{edu.University}</p>
                                <p>{edu.Place}</p>
                            </div>

                            <div className="resume-right">
                                <ul>
                                    {visibleItems.map((point, index) => (
                                        <li key={index}>{point}</li>
                                    ))}
                                    {isTyping && (
                                        <li>
                                            {currentText}
                                            <span className="cursor">|</span>
                                        </li>
                                    )}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
export default Resume;

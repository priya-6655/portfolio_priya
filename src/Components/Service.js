// src/components/Services.jsx
import React from "react";
import "./Styles/Service.css";

function Services() {
    const services = [
        { title: "Web Development", desc: "Modern websites with React, JS, and APIs." },
        { title: "UI/UX Design", desc: "Beautiful, user-friendly interface designs." },
        { title: "Responsive Design", desc: "Websites that work on all devices." },
    ];

    return (
        <section id="services" className="services">
            <h2 className="section-title">Services</h2>
            <div className="services-grid">
                {services.map((srv, idx) => (
                    <div className="service-card" key={idx}>
                        <h3>{srv.title}</h3>
                        <p>{srv.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
export default Services;

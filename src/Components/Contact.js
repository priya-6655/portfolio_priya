import React, { useRef } from "react";
import "./Styles/Contact.css";
import emailjs from 'emailjs-com'

const Contact = () => {
    const form = useRef()

    const sendMail = (e) => {
        e.preventDefault()

        emailjs.sendForm(
            'service_djb5wsr',
            "template_cklml4g",
            form.current,
            "tWNHZDu0vKHzjLpyp"
        )
            .then((result) => {
                alert("Message Sent Successfully!");
                form.current.reset();
            })
            .catch((err) => {
                alert("Failed to send message. Try again later.");
            })
    }
    return (
        <section id="contact" className="contact">
            <div className="container">
                <h2 className="section-title">Contact Me</h2>
                <p className="section-subtitle">
                    Feel free to reach out for collaborations or just a friendly hello 👋
                </p>

                <div className="contact-content">
                    {/* Contact Details */}
                    <div className="contact-info">
                        <h3>Get in Touch</h3>
                        <p><strong>Email:</strong> shanmugapriya6655@gmail.com</p>
                        <p><strong>Phone:</strong> 9360975769</p>
                        <p><strong>Location:</strong> Chennai, India</p>
                    </div>

                    {/* Contact Form */}
                    <form className="contact-form" onSubmit={sendMail} ref={form}>
                        <input type="text" name="user_name" placeholder="Enter Your Name" required />
                        <input type="email" name="user_email" placeholder="Enter Your Email" required />
                        <textarea name="message" placeholder="Enter Your Message" rows="5" required></textarea>
                        <button type="submit" className="btn">Send Message</button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;

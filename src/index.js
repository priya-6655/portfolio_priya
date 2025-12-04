import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';
import '@fontsource/outfit'
import '@fontsource/roboto'

import './index.css'
import Hero from './Components/Hero';
import About from './Components/About';
import Navbar from './Components/Navbar';
import Services from './Components/Service';
import Skills from './Components/Skills';
import Resume from './Components/Resume';
import Portfolio from './Components/Portfolio';
import Contact from './Components/Contact';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Hero />
    <About />
    <Skills />
    <Services />
    <Portfolio />
    <Resume />
    <Contact />
    <Navbar />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();

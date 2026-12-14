import React, { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./sections/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Projects from "./sections/Projects";
import Clients from "./sections/Clients";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";
import Experience from "./sections/Experience";
import Skills from "./sections/Skills";

import FloatingAIChat from "./components/FloatingAIChat";

const ScrollToHash = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace("#", ""));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);

  return null;
};

const Home = () => (
  <>
    <Navbar />
    <main>
      <div className="max-w-7xl mx-auto">
        <Hero />
      </div>
      <About />
      <Projects />
      <Experience />
      <Skills />
      <Clients />
      <Contact />
    </main>
    <Footer />
  </>
);

const App = () => {
  return (
    <>
      <ScrollToHash />
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
      <FloatingAIChat />
    </>
  );
};

export default App;

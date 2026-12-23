import React, { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Navbar from '../Component/Navbar'
import Hero from '../Component/Hero'

import Project from './Project'

import Contact from '../Component/Contact'
import Footer from '../Component/Footer'
import SkillsCarousel from '../Component/SkillsCarousel'

const MainPage = () => {
  const location = useLocation();

  useEffect(() => {
    const target = location.state?.scrollTarget;
    if (!target) return;

    
    const timer = setTimeout(() => {
      if (target === "top") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (target === "about-section") {
        const wrapper = document.getElementById("about-section");
        if (wrapper) {
          const revealDistance = (wrapper.offsetHeight - window.innerHeight) * 0.9;
          window.scrollTo({ top: wrapper.offsetTop + revealDistance, behavior: "smooth" });
        }
      } else {
        const el = document.getElementById(target);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [location.state]);

  return (
    <div>
      <Navbar/>
      <Hero/>
    
      <Project/>
      <SkillsCarousel/>
      <Contact/>
      <Footer/>
    </div>
  )
}

export default MainPage

import React from 'react'
import AboutHero from '../../components/About/AboutHero'
import Header from '../../Layouts/Header'
import Footer from '../../Layouts/Footer'
import WhoWeAre from '../../components/About/WhoWeAre'
import MissionVision from '../../components/About/MissionVision'
import WhyRescholRabbit from '../../components/About/WhyRescholRabbit'
import HowWeWork from '../../components/About/HowWeWork'


const About = () => {
  return (
    <>
    <Header/>
    <AboutHero/>
    <WhoWeAre/>
    <MissionVision/>
    <WhyRescholRabbit/>
    <HowWeWork/>
   
    <Footer/>
    </>
  )
}

export default About
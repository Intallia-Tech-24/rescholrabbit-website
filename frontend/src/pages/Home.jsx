import CallToAction from "../components/Home/CallToAction";
import FaqSection from "../components/Home/FaqSection";
import HeroSection from "../components/Home/HeroSection";
import LatestResearchBlogs from "../components/Home/LatestResearchBlogs";
import ResearchIntegrity from "../components/Home/ResearchIntegrity";
import ResearchWorkspace from "../components/Home/ResearchWorkspace";
import UniversityIndustryCollaboration from "../components/Home/UniversityIndustryCollaboration";
import WhoWeServe from "../components/Home/WhoWeServe";
import Footer from "../Layouts/Footer";
import Header from "../Layouts/Header";


const Home = () => {
  return (
    <>
      <Header/>
      <HeroSection/>
      <WhoWeServe/>
      <ResearchWorkspace/>
      <ResearchIntegrity/>
      <UniversityIndustryCollaboration/>
      <LatestResearchBlogs/>
      <CallToAction/>
      <FaqSection/>
      <Footer/>

     
    </>
  );
};

export default Home;
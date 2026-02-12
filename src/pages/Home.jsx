import { useEffect, useRef } from 'react';
import Banner from '../components/Banner';
import MissionSection from '../components/MissionSection';
import AboutSection from '../components/AboutSection';
import SecondRowSection from '../components/SecondRowSection';
import ThirdRowSection from '../components/ThirdRowSection';
import ValueEducationSection from '../components/ValueEducationSection';
import FourthRowSection from '../components/FourthRowSection';
import CloudAboveSection from '../components/CloudAboveSection';
import FamilyInvolvementSection from '../components/FamilyInvolvementSection';
import GallerySection from '../components/GallerySection';
import TestimonialsSection from '../components/TestimonialsSection';
import './Home.css';

const Home = () => {
  const sectionRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -80px 0px',
      }
    );

    sectionRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      sectionRefs.current.forEach((ref) => {
        if (ref) observer.unobserve(ref);
      });
    };
  }, []);

  return (
    <div className="home-page">
      <Banner />
      {/* <div className="scroll-reveal-section fade-in-up" ref={(el) => (sectionRefs.current[0] = el)}>
        <MissionSection />
      </div> */}
      <br /><br />
      <div className="scroll-reveal-section fade-in-up" ref={(el) => (sectionRefs.current[1] = el)}>
        <AboutSection />
      </div>
      <div className="scroll-reveal-section fade-in-up" ref={(el) => (sectionRefs.current[2] = el)}>
        <SecondRowSection />
      </div>
      <div className="scroll-reveal-section fade-in-up" ref={(el) => (sectionRefs.current[3] = el)}>
        <ThirdRowSection />
      </div>
      <div className="scroll-reveal-section fade-in-up" ref={(el) => (sectionRefs.current[4] = el)}>
        <FourthRowSection />
      </div>
      <div className="scroll-reveal-section fade-in-up" ref={(el) => (sectionRefs.current[5] = el)}>
        <CloudAboveSection />
      </div>
      <div className="scroll-reveal-section fade-in-up" ref={(el) => (sectionRefs.current[6] = el)}>
        <FamilyInvolvementSection />
      </div>
      <div className="scroll-reveal-section fade-in-scale" ref={(el) => (sectionRefs.current[7] = el)}>
        <GallerySection />
      </div>
      <div className="scroll-reveal-section fade-in-up" ref={(el) => (sectionRefs.current[8] = el)}>
        <TestimonialsSection />
      </div>
      {/* <div className="scroll-reveal-section fade-in-up" ref={(el) => (sectionRefs.current[9] = el)}>
        <ValueEducationSection />
      </div> */}
    </div>
  );
};

export default Home;


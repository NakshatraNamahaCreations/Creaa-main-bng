import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import PhilosophyPage from './pages/PhilosophyPage';
import ManagementSpeaks from './pages/ManagementSpeaks';
import WhyCreaaSectionPage from './pages/WhyCreaaSectionPage';
import PrePrimaryPage from './pages/PrePrimaryPage';
import ElementaryPage from './pages/ElementaryPage';
import CBSCurriculum from './pages/CBSCurriculum';
import Friyay from './pages/Friyay';
import RulesAndRegulation from './pages/RulesAndRegulation';
import Facilities from './pages/Facilities';
import ActivitiesPage from './pages/ActivitiesPage';
import Gallery from './pages/Gallery';
import MandatoryDisclosure from './pages/MandatoryDisclosure';
// import Contact from './pages/Contact';
import './App.css';
import MissionPage from './pages/MissionPage';
import AdmissionPage from './pages/AdmissionPage';
import ContactSection from './pages/ContactSection';
import ScrollToTop from './pages/ScrollToTop';

function App() {
  return (
    <Router>
      <div className="App">
          <ScrollToTop />
        <Navbar />
        <Routes>

          <Route path="/" element={<Home />} />
          <Route path="/philosophy" element={<PhilosophyPage />} />
          <Route path="/mission-and-vision" element={<MissionPage />} />
          <Route path="/management-speaks" element={<ManagementSpeaks />} />
          <Route path="/why-creaa" element={<WhyCreaaSectionPage />} />
          <Route path="/pre-primary-montessori" element={<PrePrimaryPage />} />
          <Route path="/elementary-montessori" element={<ElementaryPage />} />
          <Route path="/cbse-curriculum" element={<CBSCurriculum />} />
          <Route path="/friyay" element={<Friyay />} />
          <Route path="/admission-process" element={<AdmissionPage />} />
          <Route path="/rules-and-regulations" element={<RulesAndRegulation />} />
          <Route path="/facilities" element={<Facilities />} />
          <Route path="/activities" element={<ActivitiesPage />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/mandatory-disclosure" element={<MandatoryDisclosure />} />
          <Route path="/contact-us" element={<ContactSection />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;

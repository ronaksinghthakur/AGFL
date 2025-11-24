// import {Browserrouter as Router, Routes, Route, Navigate} from "react-router-dom";
import "./App.css";
import "./input.css";
import "./output.css";
import Navbar from "./components/Navbar";
import Section from "./components/Section";
import CardsSection from "./components/CardsSection";
import About from "./components/About";
import Fields from "./components/Fields";
import Links from "./components/Links";
import Clients from "./components/Clients";
import Footer from "./components/Footer";
import AboutSection from "./components/AboutSection";

export default function App() {
  return (
    <div className="font-sans">
      <Navbar />
      <Section />
      <CardsSection />
      <About />
      <Fields />
      <Links />
      <Clients />
      <Footer />
      <AboutSection />
      {/* <Router>
      <Routes>
        <Route path="./AboutSection.js" element= {<Navigate to="./AboutSection.js" />}/>
      </Routes>
    </Router> */}
    </div>
    
  );
}

import Navbar from "./components/Navbar.jsx";
import BackgroundMusic from "./components/BackgroundMusic.jsx";
import HeroSection from "./components/HeroSection.jsx";
import CountdownTimer from "./components/CountdownTimer.jsx";
import CoupleSection from "./components/CoupleSection.jsx";
import EventDetails from "./components/EventDetails.jsx";
import AturCaraMajlis from "./components/AturCaraMajlis.jsx";
import MomentSection from "./components/MomentSection.jsx";
import Footer from "./components/Footer.jsx";
import { Element } from 'react-scroll';

function App() {
  return (
    <>
      <Navbar />
      <BackgroundMusic />
      <Element name="hero"><HeroSection /></Element>
      <Element name="countdown"><CountdownTimer /></Element>
      <Element name="couple"><CoupleSection /></Element>
      <Element name="events"><EventDetails /></Element>
      <Element name="aturcara"><AturCaraMajlis /></Element>
      <Element name="moments"><MomentSection /></Element>
      <Footer />
    </>
  );
}

export default App;

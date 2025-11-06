import NavBar from "./components/navbar/NavBar.jsx";
import Hero from "./components/hero/Hero.jsx";
import About from "./components/about/About.jsx";
import Skills from "./components/skills/Skills.jsx";
import Services from "./components/services/Services.jsx";
import Footer from "./components/footer/Footer.jsx";

function App() {
  return (
    <>
      <NavBar />
      <Hero/>
      <About/>
      <Skills/>
      <Services/>
      <Footer/>
    </>
  );
}

export default App;

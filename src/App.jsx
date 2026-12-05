import Home from "./Components/Home/Home.jsx";
import "./Components/Home/home.css";
import About from "./Components/About/About.jsx";
import "./Components/About/about.css";
import Projects from "./Components/Projects/Projects.jsx";
import "./Components/Projects/projects.css";
import Contact from "./Components/Contact/Contact.jsx";
import "./Components/Contact/contact.css";
import Service from "./Components/Service/Service.jsx";
import "./Components/Service/service.css";
import Footer from "./Components/Footer/Footer.jsx";
import "./Components/Footer/footer.css";

function App() {
  return (
    <>
      <Home />
      <About />
      <Projects />
      <Service />
      <Contact />
      <Footer />
    </>
  );
}

export default App;

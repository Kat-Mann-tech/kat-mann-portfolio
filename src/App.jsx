import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import CV from "./pages/CV";
import Contact from "./pages/Contact";
import Privacy from "./pages/Privacy";
import EnergyChampions from "./pages/case-studies/EnergyChampions";
import KiddleCarpentry from "./pages/case-studies/KiddleCarpentry";
import MYSBeauty from "./pages/case-studies/MYSBeauty";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route
          path="/projects/energy-champions"
          element={<EnergyChampions />}
        />
        <Route
          path="/projects/kiddle-carpentry"
          element={<KiddleCarpentry />}
        />
        <Route 
          path="/projects/mys-beauty" 
          element={<MYSBeauty />} 
        />
        <Route path="/cv" element={<CV />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy" element={<Privacy />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;

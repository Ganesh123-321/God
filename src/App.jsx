import { Routes, Route } from "react-router-dom";
import Navbar from "./componenets/Navbar";


import About from "./pages/About";
import Gallery from "./pages/Gallery";
import News from "./pages/News";
import Social from "./pages/Social";
import Event from "./pages/Event";

import Contact from "./pages/Contact";
import Hero from "./pages/Hero";

function App() {
  return (
    <>
      <Navbar /> 


      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/about" element={<About />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/news" element={<News />} />
        <Route path="/social" element={<Social />} />
        <Route path="/events" element={<Event />} />
      
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  );
}

export default App;

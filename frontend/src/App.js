import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Ecosystems from "./pages/Ecosystems";
import PowervedaSolar from "./pages/PowervedaSolar";
import PowervedaSoftware from "./pages/PowervedaSoftware";
import Contact from "./pages/Contact";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/ecosystems" element={<Ecosystems />} />
          <Route path="/powerveda-solar" element={<PowervedaSolar />} />
          <Route path="/powerveda-software" element={<PowervedaSoftware />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;

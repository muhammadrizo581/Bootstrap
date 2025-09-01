import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Layouts/Header/Header";
import Footer from "./components/Layouts/Footer/Footer";

import Home from "./components/Home/Home";
import About from "./components/About-us/AboutUs";
import Pricing from "./components/Pricing/Pricing";
import Work from "./components/Work/Work";
import Blog from "./components/Blog/Blog";
import Contact from "./components/Contact/Contact";

const App = () => {
  return (
    <>
      <Header />
      <div className="min-h-screen">
        <Routes>          
          <Route path="/" element={<Home />} />
          <Route path="/about-us" element={<About />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/work" element={<Work />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
      <Footer />
    </>
  );
};

export default App;

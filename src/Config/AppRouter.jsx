import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer"
import Home from "../Pages/Home";
import Contact from "../Pages/Contact";
import About from "../Pages/About";
import Training from "../Pages/Training";
import GenrativeAI from "../Pages/GenrativeAI";
import AIChatbots from "../Pages/AIChatbots";
import CustomAI from "../Pages/CustomAI";
function AppRouter() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <div className="">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/training" element={<Training />} />
            <Route path="/services/generativeai" element={<GenrativeAI />} />
            <Route path="/services/aichatbot" element={<AIChatbots />} />
            <Route path="/services/customai" element={<CustomAI />} />
          </Routes>
        </div>
        <Footer />
      </BrowserRouter>
    </>
  );
}

export default AppRouter;

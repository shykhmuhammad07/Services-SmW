import { Link } from "react-router-dom";
import React from "react";
import { useState } from "react";
import video1 from "../assets/Gen AI Pg 5.mp4";
import video2 from "../assets/City Scape 5 sec.mp4";

const slides = [
  {
    video: video2,
    title: "Welcome to AI World",
    subtitle: "Learn, Build, and Deploy AI agents with ease.",
  },
  {
    video: video1,
    title: "Scale Your AI Projects",
    subtitle: "Fast, reliable, and interactive AI solutions for everyone.",
  },
];

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative text-white h-screen overflow-hidden">
      {/* VIDEO BACKGROUND */}
      <div className="absolute inset-0 z-0">
        <video
          key={currentSlide}
          src={slides[currentSlide].video}
          autoPlay
          loop
          muted
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* HERO CONTENT - Lower z-index than navbar */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
            {slides[currentSlide].title}
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-2xl mx-auto">
            {slides[currentSlide].subtitle}
          </p>

          {/* Slider Controls */}
          <div className="flex justify-center items-center gap-8 mb-10">
            <button
              onClick={prevSlide}
              className="w-12 h-12 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-all"
              aria-label="Previous slide"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            {/* Slide Indicators */}
            <div className="flex gap-2">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    currentSlide === index ? "bg-white" : "bg-white/30"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="w-12 h-12 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-all"
              aria-label="Next slide"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-lg font-medium text-lg transition-colors">
              Get Started →
            </button>
            <button className="px-8 py-3 border-2 border-white hover:bg-white/10 rounded-lg font-medium text-lg transition-colors">
              Book Demo
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

function HeroSection2() {
  return (
    <>
      <div className="flex justify-center w-full p-10 bg-yellow-500">
        {/* Left Side - Text Content */}
        <div className="w-150 mt-10 pr-10">
          <h1 className="font-bold text-4xl mb-6">
            AI Chatbot Development Services
          </h1>
          <p className="mb-4">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Expedita
            incidunt reprehenderit ea neque sequi ipsum, cupiditate repudiandae
            tenetur! Suscipit consectetur cupiditate maxime quisquam molestias
            minima dicta delectus ullam, ab ex?
          </p>
          <p className="mb-4">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Magnam
            voluptatum non ea numquam pariatur enim est ex sequi iste delectus
            ipsam fugiat hic at ab, consectetur reiciendis nesciunt...
          </p>
          <p className="mb-6">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero dolor
            aperiam doloribus iusto fuga dolore, debitis, fugiat quidem sapiente
            veritatis aut atque excepturi consequuntur at!
          </p>
          <section className="flex gap-10 mb-6">
            <img
              className="w-20 h-24 object-contain"
              src="https://www.silverwebbuzz.com/wp-content/uploads/2024/03/imgpsh_fullsize_anim-5.png.webp"
              alt=""
            />
            <img
              className="w-20 h-24 object-contain"
              src="https://www.silverwebbuzz.com/wp-content/uploads/2024/02/Layer-390.webp"
              alt=""
            />
            <img
              className="w-20 h-24 object-contain"
              src="https://www.silverwebbuzz.com/wp-content/uploads/2024/03/top-software-developers.png.webp"
              alt=""
            />
            <img
              className="w-20 h-24 object-contain"
              src="https://www.silverwebbuzz.com/wp-content/uploads/2024/03/appfutura-badge.png.webp"
              alt=""
            />
            <img
              className="w-20 h-24 object-contain"
              src="https://www.silverwebbuzz.com/wp-content/uploads/2024/02/goodfirm.webp"
              alt=""
            />
          </section>
          <Link className="text-white font-bold underline border-2 p-2 hover:bg-gray-600 ">
            SHARE YOUR REQUIREMENT
          </Link>
        </div>

        {/* Right Side - Single Image */}
        <div className="w-1/3 flex justify-end items-start">
          <img
            className="w-[600px] h-full object-contain"
            src="https://www.silverwebbuzz.com/wp-content/uploads/2025/06/Chat-bot-amico-1536x1536.png"
            alt=""
          />
        </div>
      </div>
    </>
  );
}

export { HeroSection, HeroSection2 };

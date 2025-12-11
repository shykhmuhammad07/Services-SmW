import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { FaLaptopCode, FaRobot, FaCode, FaAward } from "react-icons/fa";

function Cards() {
  const cardRefs = useRef([]);

  useEffect(() => {
    // Bottom section hide initially
    cardRefs.current.forEach((cardRef) => {
      if (cardRef) {
        const bottomBox = cardRef.querySelector(".bottom-box");
        gsap.set(bottomBox, { opacity: 0, x: 50 });
      }
    });
  }, []);

  const handleMouseEnter = (index) => {
    const cardRef = cardRefs.current[index];
    if (cardRef) {
      const bottomBox = cardRef.querySelector(".bottom-box");

      gsap.to(bottomBox, {
        opacity: 1,
        x: 0,
        duration: 0.35,
        ease: "power2.out",
      });
    }
  };

  const handleMouseLeave = (index) => {
    const cardRef = cardRefs.current[index];
    if (cardRef) {
      const bottomBox = cardRef.querySelector(".bottom-box");

      gsap.to(bottomBox, {
        opacity: 0,
        x: 50,
        duration: 0.3,
        ease: "power2.out",
      });
    }
  };

  const cardsData = [
    {
      id: 1,
      src: "https://systemsltd.com/sites/default/files/2025-09/AnyConv.com__424%20x%20611%203.webp",
      title: "NEWSROOM",
      topText:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsam itaque, quia consequatur explicabo inventore cumque sint doloribus.",
      bottomText:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse numquam tenetur eum provident.",
      bottomTextSize: "text-xl",
    },
    {
      id: 2,
      src: "https://systemsltd.com/sites/default/files/2025-11/Empowering%20the%20enterprise%20AI%20enablement%20through%20enterprise%20architecture%20%282%29%20%281%29.webp",
      title: "NEWSROOM",
      topText:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed quo quibusdam corporis, dolorum necessitatibus.",
      bottomText:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse numquam tenetur eum provident.",
      bottomTextSize: "text-xl",
    },
    {
      id: 3,
      src: "https://systemsltd.com/sites/default/files/2025-03/Enhancing-enterprise-mobility-through-customer-inclusive-app.webp",
      title: "NEWSROOM",
      topText:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Laborum nisi praesentium quod?",
      bottomText:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse numquam tenetur eum provident.",
      bottomTextSize: "text-xl",
    },
    {
      id: 4,
      src: "https://systemsltd.com/sites/default/files/2025-09/Systems%20Limited%20achieves%20the%202025-2026%20Microsoft%20AI%20Business%20Solutions%20Inner%20Circle%20award%20%283%29.webp",
      title: "NEWSROOM",
      topText:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ad quam beatae dolor veniam.",
      bottomText:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse numquam tenetur eum provident.",
      bottomTextSize: "text-xl",
    },
    {
      id: 5,
      src: "https://systemsltd.com/sites/default/files/2025-09/AnyConv.com__424%20x%20611%20%283%29.webp",
      title: "NEWSROOM",
      topText:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos quae corporis odio minima corrupti.",
      bottomText:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse numquam tenetur eum provident.",
      bottomTextSize: "text-xl",
    },
    {
      id: 6,
      src: "https://systemsltd.com/sites/default/files/2025-08/AnyConv.com__Boston%20Health%20Vertical%20banner.webp",
      title: "NEWSROOM",
      topText:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi fuga et esse possimus.",
      bottomText:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse numquam tenetur eum provident.",
      bottomTextSize: "text-xl",
    },
  ];

  return (
    <div className="bg-blue-950 py-10">
      <p className="text-center font-medium text-amber-50 text-5xl mb-10">
        Feature Insights
      </p>

      {/* First Row */}
      <div className="flex justify-center gap-12 flex-wrap">
        {cardsData.slice(0, 3).map((card, index) => (
          <div
            key={card.id}
            ref={(el) => (cardRefs.current[index] = el)}
            className="relative w-[280px] h-[450px] cursor-pointer group"
            onMouseEnter={() => handleMouseEnter(index)}
            onMouseLeave={() => handleMouseLeave(index)}
          >
            <img
              className="w-full h-full object-cover rounded-lg transition-transform duration-500 group-hover:scale-110 group-hover:blur-sm"
              src={card.src}
              alt=""
            />

            {/* Content Overlay */}
            <div className="absolute inset-0 bg-black/40 flex flex-col justify-between p-4 rounded-lg">
              <div>
                <h4 className="text-white font-bold mb-2">{card.title}</h4>
                <p className="text-amber-50 font-medium text-sm">
                  {card.topText}
                </p>
              </div>

              {/* Bottom reveal area */}
              <div className="bottom-box">
                <p
                  className={`${card.bottomTextSize} text-white font-semibold`}
                >
                  {card.bottomText}
                </p>

                <button className="mt-4 text-orange-600 font-medium tracking-wide hover:text-orange-600 transition-colors duration-300">
                  LEARN MORE →
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Second Row */}
      <div className="flex justify-center gap-12 flex-wrap mt-10">
        {cardsData.slice(3, 6).map((card, index) => (
          <div
            key={card.id}
            ref={(el) => (cardRefs.current[index + 3] = el)}
            className="relative w-[280px] h-[450px] cursor-pointer group"
            onMouseEnter={() => handleMouseEnter(index + 3)}
            onMouseLeave={() => handleMouseLeave(index + 3)}
          >
            <img
              className="w-full h-full object-cover rounded-lg transition-transform duration-500 group-hover:scale-110 group-hover:blur-sm"
              src={card.src}
              alt=""
            />

            <div className="absolute inset-0 bg-black/40 flex flex-col justify-between p-4 rounded-lg">
              <div>
                <h4 className="text-white font-bold mb-2">{card.title}</h4>
                <p className="text-amber-50 font-medium text-sm">
                  {card.topText}
                </p>
              </div>

              <div className="bottom-box">
                <p
                  className={`${card.bottomTextSize} text-white font-semibold`}
                >
                  {card.bottomText}
                </p>

                <button className="mt-4 text-orange-600 font-medium tracking-wide hover:text-orange-600 transition-colors duration-300">
                  LEARN MORE →
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
function Cards2() {
  const cards = [
    {
      icon: <FaLaptopCode size={30} color="#ff6600" />,
      title: "Intelligent Chatbot Design",
      description:
        "Great chatbot experiences begin with thoughtful design. A leading chatbot development company focuses on understanding client needs and creating intelligent chatbots aligned with specific industry demands.",
    },
    {
      icon: <FaRobot size={30} color="#ff6600" />,
      title: "AI-Powered Automation",
      description:
        "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Tempore ipsa perspiciatis sequi aspernatur error. Possimus eaque molestias fugit optio id hic sequi dolor ut officia, distinctio quaerat? Magni, quam consequuntur. Automate repetitive tasks and improve efficiency with AI-driven solutions that enhance customer support and streamline business processes.",
    },
    {
      icon: <FaCode size={30} color="#ff6600" />,
      title: "Custom Chatbot Solutions",
      description:
        "Tailored chatbot solutions designed to fit your Lorem ipsum dolor sit amet consectetur, adipisicing elit. Tempore ipsa perspiciatis sequi aspernatur error. Possimus eaque molestias fugit optio id hic sequi dolor ut officia, distinctio quaerat? Magni, quam consequuntur. business needs, ensuring seamless integration and robust functionality across platforms.",
    },
    {
      icon: <FaAward size={30} color="#ff6600" />,
      title: "Industry Expertise",
      description:
        "Leverage our experience across industries to create chatbots that meet regulatory standards and deliver measurable results Lorem ipsum dolor sit amet consectetur, adipisicing elit. Tempore ipsa perspiciatis sequi aspernatur error. Possimus eaque molestias fugit optio id hic sequi dolor ut officia, distinctio quaerat? Magni, quam consequuntur.",
    },
  ];

  return (
    <div className="p-10 ">
      {/* Heading */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">
          Elevating Customer Interactions with AI Chatbot Development Services
        </h1>
        <p className="text-gray-800 max-w-3xl mx-auto">
          At Silver WebBuzz, our advanced machine learning development services
          help businesses automate processes, extract insights, and make smarter
          decisions. We offer tailored solutions to meet real-world industry
          demands.
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {cards.map((card, index) => (
          <div
            key={index}
            className="flex items-start gap-4 p-10 bg-white rounded-xl shadow-lg hover:bg-orange-500 hover:text-white transition-all duration-300 cursor-pointer"
          >
            {/* Icon */}
            <div className="flex-shrink-0 bg-black p-4 rounded-full flex items-center justify-center">
              {card.icon}
            </div>

            {/* Title + Description */}
            <div>
              <h3 className="text-xl font-semibold mb-2">{card.title}</h3>
              <p>{card.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export { Cards, Cards2 };

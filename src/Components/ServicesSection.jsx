import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function ServicesSection() {
  const sectionRef = useRef(null);
  const ourServicesRef = useRef(null);
  const contentRef = useRef(null);
  const serviceBoxesRef = useRef([]);

  useEffect(() => {
    serviceBoxesRef.current = serviceBoxesRef.current.slice(0, 4);
  }, []);

  useEffect(() => {
    // Sab content hide initially
    gsap.set(contentRef.current, { opacity: 0 });
    gsap.set(serviceBoxesRef.current, { opacity: 0, y: 20 });

    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top 80%",
      end: "top 30%",
      scrub: 1,

      onEnter: () => {
        // STEP 1 → Pehle Our Services ko center mein dikhao
        gsap.fromTo(
          ourServicesRef.current,
          {
            opacity: 0,
            scale: 10,
            y: 70,
            left: "50%",
            transform: "translateX(-50%)", // CENTER
            position: "absolute",
          },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",

            onComplete: () => {
              // STEP 2 → Ab center se LEFT pe animate karo
              gsap.to(ourServicesRef.current, {
                left: "0%",
                transform: "translateX(12%)", // LEFT
                textAlign: "left",
                duration: 0.8,
                ease: "power2.out",
              });

              // Content show karo
              gsap.to(contentRef.current, {
                opacity: 1,
                duration: 0.6,
              });
            },
          }
        );
      },
      onLeaveBack: () => {
        // Scrolling up - hide content
        gsap.to(contentRef.current, {
          opacity: 0,
          duration: 0.3,
        });

        gsap.to(ourServicesRef.current, {
          opacity: 0,
          scale: 0.8,
          duration: 0.3,
        });
      },
    });

    // Service boxes
    serviceBoxesRef.current.forEach((box, index) => {
      if (box) {
        gsap.fromTo(
          box,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            delay: index * 0.15,
            scrollTrigger: {
              trigger: box,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div ref={sectionRef} className="relative min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-6 py-24">
        {/* Our Services Heading - Center mein */}
        <div className="flex justify-center mb-30">
          <div
            ref={ourServicesRef}
            className="text-5xl md:text-7xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-blue-500 opacity-0"
          >
            Our Services
          </div>
        </div>

        <div
          ref={contentRef}
          className="grid grid-cols-1 lg:grid-cols-2 gap-20 opacity-0"
        >
          {/* LEFT COLUMN */}
          <div>
            <h1 className="text-6xl font-bold leading-[1.1]">
              Redefining{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-blue-400">
                innovation
              </span>
              <br />
              across{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-500">
                the globe
              </span>
            </h1>

            <button className="mt-10 text-orange-500 font-medium tracking-wide hover:text-orange-600 transition-colors duration-300">
              GET IN TOUCH →
            </button>
          </div>

          {/* RIGHT COLUMN */}
          <div>
            <div className="flex flex-col gap-16">
              {/* SERVICE BOX 1 */}
              <div
                ref={(el) => (serviceBoxesRef.current[0] = el)}
                className="opacity-0"
              >
                <h2 className="text-2xl font-semibold">AI transformation</h2>
                <p className="text-gray-700 mt-3 leading-relaxed">
                  We maximize the power and promise of AI to drive
                  transformative business outcomes through our comprehensive AI
                  consulting services.
                </p>
                <button className="mt-4 text-orange-500 font-medium tracking-wide hover:text-orange-600 transition-colors duration-300">
                  LEARN MORE →
                </button>
              </div>

              <hr className="border-gray-300 w-[85%]" />

              {/* SERVICE BOX 2 */}
              <div
                ref={(el) => (serviceBoxesRef.current[1] = el)}
                className="opacity-0"
              >
                <h2 className="text-2xl font-semibold">Data & Analytics</h2>
                <p className="text-gray-700 mt-3 leading-relaxed">
                  We enable enterprises to transform data into a business
                  advantage using ML, generative AI, and advanced analytics.
                </p>
                <button className="mt-4 text-orange-500 font-medium tracking-wide hover:text-orange-600 transition-colors duration-300">
                  LEARN MORE →
                </button>
              </div>

              {/* SERVICE BOX 3 */}
              <div
                ref={(el) => (serviceBoxesRef.current[2] = el)}
                className="opacity-0"
              >
                <h2 className="text-2xl font-semibold">Cloud Solutions</h2>
                <p className="text-gray-700 mt-3 leading-relaxed">
                  We provide end-to-end cloud migration and optimization
                  services to help businesses scale efficiently.
                </p>
                <button className="mt-4 text-orange-500 font-medium tracking-wide hover:text-orange-600 transition-colors duration-300">
                  LEARN MORE →
                </button>
              </div>

              <hr className="border-gray-300 w-[85%]" />

              {/* SERVICE BOX 4 */}
              <div
                ref={(el) => (serviceBoxesRef.current[3] = el)}
                className="opacity-0"
              >
                <h2 className="text-2xl font-semibold">Cybersecurity</h2>
                <p className="text-gray-700 mt-3 leading-relaxed">
                  Protect your digital assets with our comprehensive security
                  solutions including threat detection & compliance.
                </p>
                <button className="mt-4 text-orange-500 font-medium tracking-wide hover:text-orange-600 transition-colors duration-300">
                  LEARN MORE →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ServicesSection;

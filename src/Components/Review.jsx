import React from "react";
import { Link } from "react-router-dom";
import video from "../assets/headerVideo3.webm";

function Review() {
  return (
    <>
      <section className="w-full text-white py-16 px-6">
        <div className="max-w-5xl mx-auto flex flex-wrap md:flex-nowrap justify-between items-start gap-20">
          {/* LEFT SIDE */}
          <div className="w-full md:w-1/2 space-y-6">
            <h4 className="text-5xl text-black font-semibold leading-snug">
              Translating Technology Into a Positive Impact
            </h4>

            <p className="text-black leading-relaxed">
              Our approach allows us to deliver exceptional experiences that
              drive growth and success for all stakeholders. Let’s rise to new
              heights with the power of digital transformation.
            </p>

            <Link className="inline-block mt-4 text-orange-500 font-semibold hover:underline">
              LEARN MORE →
            </Link>
          </div>

          {/* RIGHT SIDE */}
          <div className="w-full md:w-1/2 relative">
            {/* Right side vertical line */}
            <div className="absolute right-0 top-0 w-[0.5px] h-full bg-black"></div>

            <div className="grid grid-cols-2 gap-8 border-l border-black pl-5 pr-5">
              {/* BOX 1 */}
              <div className="pb-6 border-b border-black">
                <h1 className="text-5xl font-extrabold text-orange-400">48+</h1>
                <p className="text-black mt-1">Years of continual excellence</p>
              </div>

              {/* BOX 2 */}
              <div className="pb-6 border-b border-black">
                <h1 className="text-5xl font-extrabold text-orange-400">
                  7700+
                </h1>
                <p className="text-black mt-1">
                  Change makers driving revolution
                </p>
              </div>

              {/* BOX 3 */}
              <div className="pt-6">
                <h1 className="text-5xl font-extrabold text-orange-400">16+</h1>
                <p className="text-black mt-1">Countries with our presence</p>
              </div>

              {/* BOX 4 */}
              <div className="pt-6">
                <h1 className="text-5xl font-extrabold text-orange-400">
                  300+
                </h1>
                <p className="text-black mt-1">Active clients globally</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-semibold mb-8">
            We rethink business growth for you through our collective experience
            with strategic partner ecosystem.
          </h2>

          {/* SLIDER WRAPPER  */}
          <div className="overflow-hidden whitespace-nowrap py-4 relative">
            {/* SLIDER TRACK (Infinite Loop)  */}
            <div className="animate-marquee inline-flex gap-10">
              <img
                className="h-16"
                src="https://systemsltd.com/sites/default/files/styles/webp/public/2025-01/Sprinklr-%20Systems%20limited_0.webp?itok=IiUlFDLb"
              />
              <img
                className="h-16"
                src="https://systemsltd.com/sites/default/files/styles/webp/public/2025-01/formpipe%20-%20Systems%20Limited.webp?itok=wXPHnfG9"
              />
              <img
                className="h-16"
                src="https://systemsltd.com/sites/default/files/styles/webp/public/2025-01/Informatica-%20Systems_0.webp?itok=RMYWbeb1"
              />
              <img
                className="h-16"
                src="https://systemsltd.com/sites/default/files/styles/webp/public/2025-01/Atlassian.webp?itok=zWDZkf2I"
              />
              <img
                className="h-16"
                src="https://systemsltd.com/sites/default/files/styles/webp/public/2025-01/Leapwork.webp?itok=vFzspnNe"
              />
              <img
                className="h-16"
                src="https://systemsltd.com/sites/default/files/styles/webp/public/2023-10/Cloudera%20global.systemsltd..webp?itok=Hb95pmAR"
              />
              <img
                className="h-16"
                src="https://systemsltd.com/sites/default/files/styles/webp/public/2023-10/Salesforce%20globla.systemsltd%20%281%29.webp?itok=DrNt6F_I"
              />
              <img
                className="h-16"
                src="https://systemsltd.com/sites/default/files/styles/webp/public/2024-09/temenos%20%281%29.webp?itok=jmMsmxAj"
              />

              {/* Duplicate for infinite loop  */}
              <img
                className="h-16"
                src="https://systemsltd.com/sites/default/files/styles/webp/public/2025-01/Sprinklr-%20Systems%20limited_0.webp?itok=IiUlFDLb"
              />
              <img
                className="h-16"
                src="https://systemsltd.com/sites/default/files/styles/webp/public/2025-01/formpipe%20-%20Systems%20Limited.webp?itok=wXPHnfG9"
              />
              <img
                className="h-16"
                src="https://systemsltd.com/sites/default/files/styles/webp/public/2025-01/Informatica-%20Systems_0.webp?itok=RMYWbeb1"
              />
            </div>
          </div>
        </div>
      </section>
      <div className="relative w-full h-screen overflow-hidden">
        {/* Video Background */}
        <video
          className="absolute top-0 left-0 w-full h-full object-cover"
          autoPlay
          loop
          muted
          playsInline
          src={video}
        />

        {/* Overlay Content */}
        <div className="relative mx-5  z-10 flex flex-col items-start mt-10 justify-start h-full text-center space-y-6">
          <h1 className="text-white text-5xl font-bold">
            Your Next Starts Right Here
          </h1>
          <Link
            to="/contact"
            className="px-7 ml-60 py-3 bg-orange-500 font-semibold rounded-3xl hover:bg-amber-300 transition-colors duration-300"
          >
            JOIN US
          </Link>
        </div>
      </div>
    </>
  );
}

export default Review;

import React from "react";
import { Link } from "react-router-dom";

function Faq() {
  return (
    <>
      <section className="py-20 bg-gray-50">
        <div className="flex flex-col items-center justify-center text-center px-4">
          
          <h2 className="text-6xl font-medium text-gray-900 mb-4">
            How can we help you?
          </h2>

          <p className="text-black text-xl max-w-1xl mb-6">
            Are you ready to push boundaries and explore new frontiers of innovation?
          </p>

          <Link
            to="/contact"
            className="mt-4 px-6 py-3 bg-black text-white rounded-lg 
            hover:bg-gray-800 transition-all duration-300"
          >
            LET'S WORK TOGETHER
          </Link>

        </div>
      </section>
    </>
  );
}

export default Faq;

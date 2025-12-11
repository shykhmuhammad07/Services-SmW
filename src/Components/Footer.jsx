import React from "react";
import { Link } from "react-router-dom";
import {
  FaInstagram,
  FaFacebook,
  FaYoutube,
  FaXTwitter,
  FaLinkedin,
} from "react-icons/fa6";

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 px-6 md:px-16 py-14">
      <div className="grid md:grid-cols-3 gap-10">

        {/* Services Section */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Services</h3>

          <div className="grid grid-cols-2 gap-6 text-sm">
            <div>
              <h4 className="font-semibold text-white mb-2">Digital</h4>
              <div className="flex flex-col gap-1">
                <Link className="hover:text-white duration-200">
                  Digital Consulting & Strategy
                </Link>
                <Link className="hover:text-white duration-200">
                  Business Application
                </Link>
                <Link className="hover:text-white duration-200">
                  Digital Commerce
                </Link>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-2">Data & Analytics</h4>
              <div className="flex flex-col gap-1">
                <Link className="hover:text-white duration-200">Data Engineering</Link>
                <Link className="hover:text-white duration-200">Data Science & AI</Link>
                <Link className="hover:text-white duration-200">Data Visualization</Link>
                <Link className="hover:text-white duration-200">Data Management</Link>
                <Link className="hover:text-white duration-200">Generative AI</Link>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Columns */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 text-sm">
          <div>
            <h3 className="text-xl font-semibold text-white mb-3">Industries</h3>
            <div className="flex flex-col gap-1">
              <Link className="hover:text-white duration-200">Communication</Link>
              <Link className="hover:text-white duration-200">Consumer Goods</Link>
              <Link className="hover:text-white duration-200">Education</Link>
              <Link className="hover:text-white duration-200">Health</Link>
              <Link className="hover:text-white duration-200">Retail</Link>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-white mb-3">Insights</h3>
            <div className="flex flex-col gap-1">
              <Link className="hover:text-white duration-200">Communication</Link>
              <Link className="hover:text-white duration-200">Consumer Goods</Link>
              <Link className="hover:text-white duration-200">Education</Link>
              <Link className="hover:text-white duration-200">Health</Link>
              <Link className="hover:text-white duration-200">Retail</Link>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-white mb-3">Quick Links</h3>
            <div className="flex flex-col gap-1">
              <Link className="hover:text-white duration-200">About Us</Link>
              <Link className="hover:text-white duration-200">Careers</Link>
              <Link className="hover:text-white duration-200">Blog</Link>
              <Link className="hover:text-white duration-200">Privacy Policy</Link>
              <Link className="hover:text-white duration-200">Contact</Link>
            </div>
          </div>
        </div>

        {/* Subscribe */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-3">Subscribe</h3>
          <p className="text-gray-400 text-sm mb-4">
            Stay updated on how technology is shaping the future.
          </p>

          <div className="flex gap-2 mb-5">
            <input
              type="text"
              placeholder="Enter your email"
              className="bg-gray-800 px-4 py-2 rounded-md w-full text-gray-200 outline-none"
            />
            <button className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-md text-white duration-200">
              Submit
            </button>
          </div>

          <div className="flex gap-4 text-2xl">
            <FaInstagram className="hover:text-white duration-200 cursor-pointer" />
            <FaFacebook className="hover:text-white duration-200 cursor-pointer" />
            <FaYoutube className="hover:text-white duration-200 cursor-pointer" />
            <FaXTwitter className="hover:text-white duration-200 cursor-pointer" />
            <FaLinkedin className="hover:text-white duration-200 cursor-pointer" />
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

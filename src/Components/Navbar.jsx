import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Dropdown from "./Dropdown";
import logo from "../assets/logo.png";

// Icons
const HomeIcon = () => <span>🏠</span>;
const TrainingIcon = () => <span>🎓</span>;
const AboutIcon = () => <span>ℹ️</span>;
const ContactIcon = () => <span>📞</span>;

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Navigation data
  const navItems = [
    {
      title: "Home",
      icon: <HomeIcon />,
    },
    // {
    //   title: "Training",
    //   items: [
    //     { label: "AI Basics", path: "/training/basic" },
    //     { label: "Chatbot Training", path: "/training/advanced" },
    //     { label: "Agents Development", path: "/training/special" },
    //   ],
    //   icon: <TrainingIcon />,
    // },
    //  {
    //   title: "Services",
    //   items: [
    //     { label: "AI Chatbot", path: "/services/aichatbot" },
    //     { label: "Generative AI", path: "/services/generativeai" },
    //     { label: "Custom Artificial Intelligence", path: "/services/customai" },
    //   ],
    //   icon: <TrainingIcon />,
    // },
    {
      title: "About",
      items: [
        { label: "Company", path: "/about/company" },
        { label: "Team", path: "/about/team" },
        { label: "Mission", path: "/about/mission" },
      ],
      icon: <AboutIcon />,
    },
    {
      title: "Contact",
      items: [
        { label: "Email", path: "/contact/email" },
        { label: "Support", path: "/contact/support" },
        { label: "Visit", path: "/contact/visit" },
      ],
      icon: <ContactIcon />,
    },
  ];

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-black/90 backdrop-blur-md py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-white tracking-tight">
            <img src={logo} alt="" className="w-auto h-10" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item, index) => (
              <div key={index} className="relative">
                {item.title === "Home" ? (
                  <Link
                    to="/"
                    className="px-4 py-2 text-white hover:text-gray-300 transition"
                  >
                    Home
                  </Link>
                ) : (
                  <Dropdown
                    title={item.title}
                    items={item.items}
                    isMobile={false}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ${
            isMobileMenuOpen
              ? "max-h-[80vh] opacity-100 mt-4"
              : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-black/95 backdrop-blur-lg border border-white/20 rounded-xl p-4">
            {navItems.map((item, index) => (
              item.title === "Home" ? (
                <Link
                  key={index}
                  to="/"
                  onClick={closeMobileMenu}
                  className="block py-4 text-white border-b border-white/10"
                >
                  Home
                </Link>
              ) : (
                <Dropdown
                  key={index}
                  title={item.title}
                  items={item.items}
                  isMobile={true}
                  onClose={closeMobileMenu}
                />
              )
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

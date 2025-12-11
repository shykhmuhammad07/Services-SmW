import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const Dropdown = ({ title, items, isMobile = false, onClose }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
        if (onClose) onClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, [onClose]);

  // Desktop: Open on hover
  const handleMouseEnter = () => {
    if (!isMobile) setIsOpen(true);
  };

  const handleMouseLeave = () => {
    if (!isMobile) setIsOpen(false);
  };

  // Mobile: Toggle on click
  const handleClick = () => {
    if (isMobile) {
      setIsOpen(!isOpen);
    }
  };

  // Desktop Dropdown UI
  if (!isMobile) {
    return (
      <div
        className="relative group"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        ref={dropdownRef}
      >
        <button className="flex items-center gap-1 px-4 py-2 rounded-md transition-all duration-200 hover:bg-white/10 text-white">
          {title}
          <svg
            className={`w-4 h-4 transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>

        {/* Desktop Dropdown Menu - HIGH Z-INDEX */}
        <div
          className={`absolute top-full left-0 mt-1 w-48 bg-black/95 backdrop-blur-sm border border-white/20 rounded-lg shadow-2xl transition-all duration-200 origin-top z-10 ${
            isOpen
              ? "opacity-100 visible translate-y-0 scale-100"
              : "opacity-0 invisible -translate-y-2 scale-95 pointer-events-none"
          }`}
        >
          <div className="py-2">
            {items.map((item, index) => (
              <Link
                key={index}
                to={item.path}
                className="block px-4 py-3 text-white hover:bg-white/10 transition-colors duration-150 text-sm"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Mobile Dropdown UI
  return (
    <div className="border-b border-white/10" ref={dropdownRef}>
      <button
        onClick={handleClick}
        className="flex items-center justify-between w-full py-4 text-left text-white"
      >
        <span className="font-medium">{title}</span>
        <svg
          className={`w-5 h-5 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {/* Mobile Dropdown Content */}
      <div
        className={`overflow-hidden transition-all duration-200 ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="pl-4 pb-3 space-y-2">
          {items.map((item, index) => (
            <Link
              key={index}
              to={item.path}
              className="block py-2 text-white/80 hover:text-white transition-colors text-sm"
              onClick={() => {
                setIsOpen(false);
                if (onClose) onClose();
              }}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dropdown;

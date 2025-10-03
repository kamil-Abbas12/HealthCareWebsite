"use client";
import React, { useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";

const sections = ["home", "about", "services", "team", "blog"];

const Navbar = () => {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav className="w-full bg-white shadow z-50 fixed top-0 py-3 lg:py-4">
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-2 min-w-[150px]">
          <img
            src="/logo.png"
            width={50}
            alt="logo"
            className="cursor-pointer w-12 h-12 object-contain"
          />
          <span className="font-semibold text-gray-800 cursor-pointer text-xl sm:text-2xl whitespace-nowrap">
            CuraHealth
          </span>
        </div>

        {/* Desktop Menu (now visible from lg:1024px) */}
        <div className="hidden lg:flex text-gray-600 text-base xl:text-lg font-light space-x-6 xl:space-x-10">
          {sections.map((sec) => (
            <a
              key={sec}
              href={`#${sec}`}
              className={`flex items-center gap-1 cursor-pointer transition ${
                activeSection === sec
                  ? "text-blue-600 font-semibold"
                  : "hover:text-blue-500"
              }`}
            >
              {sec.charAt(0).toUpperCase() + sec.slice(1)}
              <ChevronDown size={14} className="inline-block" />
            </a>
          ))}
        </div>

        {/* Desktop Button */}
        <div className="hidden lg:block">
          <a
            href="#appointment"
            className="text-white px-5 py-2 rounded-md font-medium flex items-center bg-gray-900 hover:bg-blue-600 transition"
          >
            Make An Appointment
          </a>
        </div>

        {/* Mobile / Tablet Menu Button */}
        <div className="lg:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-gray-800 focus:outline-none"
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Menu */}
      <div
        className={`lg:hidden bg-white shadow-md transition-all duration-300 ${
          menuOpen
            ? "max-h-screen py-4 opacity-100"
            : "max-h-0 opacity-0 overflow-hidden"
        }`}
      >
        <div className="flex flex-col space-y-4 px-6">
          {sections.map((sec) => (
            <a
              key={sec}
              href={`#${sec}`}
              onClick={() => setMenuOpen(false)}
              className={`block text-base sm:text-lg font-medium transition ${
                activeSection === sec
                  ? "text-blue-600 font-semibold"
                  : "text-gray-700 hover:text-blue-500"
              }`}
            >
              {sec.charAt(0).toUpperCase() + sec.slice(1)}
            </a>
          ))}
          <a
            href="#appointment"
            onClick={() => setMenuOpen(false)}
            className="mt-2 inline-block bg-gray-900 text-white text-center py-2 rounded-md hover:bg-blue-600 transition"
          >
            Make An Appointment
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

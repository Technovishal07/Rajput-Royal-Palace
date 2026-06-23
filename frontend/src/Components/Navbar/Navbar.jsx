import React, { useState, useEffect, useRef } from "react";
import { FiSun, FiMoon } from "react-icons/fi";
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";
import { Link } from "react-scroll";
import { BiSearch } from "react-icons/bi";
import { FaWhatsapp } from "react-icons/fa"; // WhatsApp Icon
import hotelLogo from "./logo.png"; // Import your logo

const Navbar = () => {
  const [darkMode, setDarkMode] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileDropdownOpen, setIsMobileDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const dropdownRef = useRef(null);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    alert(`Searching for: ${searchQuery}`);
  };

  return (
    // Parent nav me font-serif apply kiya gaya hai taaki navbar layout Times New Roman base par work kare
    <nav className="bg-black/95 dark:bg-white/95 backdrop-blur-md border-b border-amber-500/15 shadow-xl fixed top-0 w-full z-50 transition-colors duration-500 font-serif">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-20">
        {/* Logo + Hotel Name */}
        <div className="flex items-center space-x-4 cursor-pointer group">
          <img
            src={hotelLogo}
            alt="Hotel Logo"
            className="w-11 h-11 object-contain rounded-full border border-amber-500/40 p-0.5 transition-transform duration-500 group-hover:rotate-6"
          />
           <span className="text-2xl md:text-2xl font-semibold bg-gradient-to-r from-amber-600 via-amber-400 to-amber-700 bg-clip-text text-transparent text-lg md:text-2xl transition-colors duration-300 group-hover:bg-gradient-to-r group-hover:from-amber-700 group-hover:via-amber-500 group-hover:to-amber-600">
            Rajput Royal Palace
          </span>
        </div>

        {/* Search Bar (Desktop) */}
        <form
          onSubmit={handleSearch}
          className="hidden lg:flex items-center bg-[#0d1322] dark:bg-stone-50 px-4 py-2 rounded-full border border-amber-500/10 dark:border-amber-600/15 focus-within:border-amber-500 focus-within:ring-1 focus-within:ring-amber-500 transition-all w-64 duration-300"
        >
          <input
            type="text"
            placeholder="Search luxury suites..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full text-xs outline-none bg-transparent text-gray-200 dark:text-slate-800 placeholder-gray-500 dark:placeholder-stone-400 font-light"
          />
          <button type="submit">
            <BiSearch
              className="text-amber-400 dark:text-amber-600"
              size={18}
            />
          </button>
        </form>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-4 font-medium text-xs uppercase tracking-widest">
          {["Home", "About", "Rooms", "Amenities"].map((item) => (
            <Link
              key={item}
              to={item.toLowerCase()}
              smooth={true}
              duration={500}
              offset={-80}
              className="relative text-gray-300 dark:text-slate-700 hover:text-amber-400 dark:hover:text-amber-600 transition duration-300 cursor-pointer py-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-amber-400 dark:after:bg-amber-600 after:transition-all after:duration-300 hover:after:w-full"
            >
              {item}
            </Link>
          ))}

          {/* DESKTOP SERVICES DROPDOWN */}
          <div className="relative group" ref={dropdownRef}>
            <button className="flex items-center space-x-2 text-xs uppercase tracking-widest font-medium text-gray-300 dark:text-slate-700 hover:text-amber-400 dark:hover:text-amber-600 transition-colors duration-300 cursor-pointer py-3">
              <span>Services</span>
              <span className="inline-block transform transition-transform duration-300 group-hover:rotate-180">
                <svg
                  className="w-2.5 h-2.5 text-amber-500/80 dark:text-amber-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </span>
            </button>

            {/* Dropdown Menu - Desktop */}
            <div className="absolute left-0 mt-0 w-52 bg-[#0d1322] dark:bg-[#fcfbf7] border border-amber-500/10 dark:border-amber-600/15 shadow-2xl rounded-[4px] py-2 z-50 hidden group-hover:block animate-fadeIn transition-all duration-300">
              <div className="h-2 w-full absolute -top-2 left-0 bg-transparent"></div>
              {[
                { name: "Royal Reservations ", id: "hotel-booking" },
                { name: "Special Offers", id: "offers" },
                { name: "Company Owners", id: "testimonials" },
                { name: "The Provisions Portfolio", id: "services" },
                { name: "Royal Facilities", id: "facilities" },
                { name: "The Visual Archives", id: "gallery" },
                { name: "The Palace Journal", id: "blog" },
                { name: "Guest Reviews", id: "reviews" },
              ].map((service) => (
                <Link
                  key={service.id}
                  to={service.id}
                  smooth={true}
                  duration={500}
                  offset={-80}
                  className="block px-5 py-2.5 text-xs text-gray-300 dark:text-slate-700 hover:bg-amber-500 hover:text-white dark:hover:bg-amber-600 dark:hover:text-white transition duration-200 cursor-pointer"
                >
                  {service.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Right-Side Buttons */}
        <div className="flex items-center space-x-3 sm:space-x-4">
          
          {/* ─── WHATSAPP DESKTOP BUTTON ─── */}
          <a
            href="https://wa.me/917563059545?text=Hello!%20I%20want%20to%20know%20more%20about%20Rajput%20Royal%20Palace."
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex w-10 h-10 rounded-full bg-[#0d1322] dark:bg-stone-50 border-2 border-amber-500/30 hover:border-[#25D366] transition-all duration-300 shadow-md flex items-center justify-center group/wa"
            title="Chat on WhatsApp"
          >
            <FaWhatsapp size={16} className="text-[#25D366] animate-[pulse_3s_infinite] group-hover/wa:scale-110 transition-transform" />
          </a>

          {/* Theme Toggle WITH SOLID PERFECT CIRCLE */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="w-10 h-10 rounded-full bg-[#0d1322] dark:bg-stone-50 border-2 border-amber-500/30 hover:border-amber-500 transition-all duration-300 flex items-center justify-center group/theme"
          >
            {darkMode ? (
              <FiSun className="text-[#FFD700] drop-shadow-[0_0_6px_rgba(255,215,0,0.6)] group-hover/theme:rotate-45 transition-transform duration-500" size={16} />
            ) : (
              <FiMoon className="text-[#A9B7C6] drop-shadow-[0_0_6px_rgba(169,183,198,0.5)] group-hover/theme:-rotate-12 transition-transform duration-500" size={16} />
            )}
          </button>

          {/* Premium Book Now Button */}
          <Link
            to="booking"
            smooth={true}
            duration={500}
            offset={-80}
            className="hidden md:inline-block bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-white px-6 py-2.5 rounded-[4px] text-xs uppercase tracking-widest font-semibold transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg shadow-amber-500/10 cursor-pointer"
          >
            Book Now
          </Link>

          {/* Hamburger Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-gray-300 dark:text-slate-800 focus:outline-none"
          >
            {isMenuOpen ? (
              <AiOutlineClose size={22} />
            ) : (
              <AiOutlineMenu size={22} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Links Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-black dark:bg-white border-t border-amber-500/10 px-6 py-6 space-y-5 shadow-inner transition-colors duration-500 overflow-y-auto max-h-[calc(100vh-80px)]">
          {/* Mobile Search */}
          <form
            onSubmit={handleSearch}
            className="flex items-center bg-[#0d1322] dark:bg-stone-50 px-3 py-2 rounded-[4px] border border-amber-500/10 dark:border-amber-600/15"
          >
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs outline-none bg-transparent text-white dark:text-slate-800"
            />
            <button type="submit">
              <BiSearch
                className="text-amber-400 dark:text-amber-600"
                size={18}
              />
            </button>
          </form>

          {/* Mobile Links */}
          {["Home", "About", "Rooms", "Amenities"].map((item) => (
            <Link
              key={item}
              to={item.toLowerCase()}
              smooth={true}
              duration={500}
              offset={-80}
              className="block text-gray-300 dark:text-slate-700 font-medium text-xs uppercase tracking-widest hover:text-amber-400 dark:hover:text-amber-600 transition cursor-pointer"
              onClick={() => setIsMenuOpen(false)}
            >
              {item}
            </Link>
          ))}

          {/* SERVICES DROPDOWN FOR MOBILE */}
          <div className="space-y-2">
            <button
              onClick={() => setIsMobileDropdownOpen(!isMobileDropdownOpen)}
              className="w-full flex justify-between items-center text-gray-300 dark:text-slate-700 font-medium text-xs uppercase tracking-widest hover:text-amber-400 dark:hover:text-amber-600 transition py-1 cursor-pointer"
            >
              <span>Services</span>
              <span className={`inline-block transform transition-transform duration-300 ${isMobileDropdownOpen ? "rotate-180 text-amber-400" : ""}`}>
                <svg
                  className="w-2.5 h-2.5 text-amber-500/80 dark:text-amber-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </span>
            </button>

            {/* Mobile Dropdown Options */}
            {isMobileDropdownOpen && (
              <div className="pl-4 border-l border-amber-500/30 space-y-3.5 mt-2 transition-all duration-300">
                {[
                  { name: "Royal Reservations", id: "hotel-booking" },
                { name: "Special Offers", id: "offers" },
                { name: "Company Owners", id: "testimonials" },
                { name: "The Provisions Portfolio", id: "services" },
                { name: "Royal Facilities", id: "facilities" },
                { name: "The Visual Archives", id: "gallery" },
                { name: "The Palace Journal", id: "blog" },
                { name: "Guest Reviews", id: "reviews" },

                ].map((service) => (
                  <Link
                    key={service.id}
                    to={service.id}
                    smooth={true}
                    duration={500}
                    offset={-80}
                    className="block text-xs uppercase tracking-wider font-light text-gray-400 dark:text-slate-500 hover:text-amber-400 dark:hover:text-amber-600 transition cursor-pointer"
                    onClick={() => {
                      setIsMenuOpen(false);
                      setIsMobileDropdownOpen(false);
                    }}
                  >
                    {service.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* WHATSAPP MOBILE BUTTON */}
          <a
            href="https://wa.me/917563059545?text=Hello!%20I%20want%20to%20know%20more%20about%20Rajput%20Royal%20Palace."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center space-x-2 bg-[#25D366] hover:bg-[#20ba56] text-white px-5 py-2.5 rounded-[4px] text-xs uppercase tracking-widest font-semibold transition-colors duration-300 shadow-lg shadow-emerald-500/10"
            onClick={() => setIsMenuOpen(false)}
          >
            <FaWhatsapp size={16} />
            <span>Chat on WhatsApp</span>
          </a>

          {/* Book Now Button */}
          <Link
            to="booking"
            smooth={true}
            duration={500}
            offset={-80}
            className="block text-center bg-gradient-to-r from-amber-600 to-amber-500 text-white px-5 py-2.5 rounded-[4px] text-xs uppercase tracking-widest font-semibold"
            onClick={() => setIsMenuOpen(false)}
          >
            Book Now
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
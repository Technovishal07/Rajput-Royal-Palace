import React from "react";
import {
  FaFacebookF,
  FaGithub,
  FaInstagram,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaYoutube,
} from "react-icons/fa";

const Footer = () => {
  return (
    // Parent wrapper footer me font-sans ko hata kar font-serif class lagayi gayi hai
    <footer className="bg-[#050811] dark:bg-white border-t border-amber-500/15 text-stone-300 dark:text-slate-600 py-20 transition-colors duration-500 font-serif">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Content Hub Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-amber-500/10">
          {/* Column 1 - Palace Identity Narrative */}
          <div className="space-y-5">
            <span className="text-2xl md:text-3xl font-semibold bg-gradient-to-r from-amber-600 via-amber-400 to-amber-700 bg-clip-text text-transparent text-lg md:text-2xl transition-colors duration-300 group-hover:bg-gradient-to-r group-hover:from-amber-700 group-hover:via-amber-500 group-hover:to-amber-600">
              Rajput Royal Palace
            </span>
            <div className="w-10 h-[1px] bg-amber-500/30"></div>
            <p className="text-[12px] tracking-wide text-stone-400 dark:text-slate-500 font-light leading-relaxed text-left">
              Experience grand heritage hospitality in a sanctuary of elegance
              and luxury. Discover the charm of timeless architecture, elevated
              by modern comforts and impeccable service, creating truly
              unforgettable stays.
            </p>
          </div>

          {/* Column 2 - Quick Navigation Hub */}
          <div className="space-y-5 md:pl-6 lg:pl-16">
            <h3 className="text-[11px] uppercase tracking-[0.25em] font-medium text-amber-500/90 dark:text-amber-600">
              Navigation
            </h3>
            <ul className="space-y-2 text-[10px] uppercase tracking-[0.2em] font-medium">
              {["Home", "About", "Rooms", "facilities", "hotel-booking"].map(
                (link) => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase()}`}
                      className="relative text-stone-400 dark:text-slate-500 hover:text-amber-400 dark:hover:text-amber-600 transition-colors duration-300 block py-0.5 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-amber-400 dark:after:bg-amber-600 after:transition-all after:duration-300 hover:after:w-12"
                    >
                      {link === "hotel-booking" ? "Royal Reservations " : link}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>

          {/* Column 3 - Imperial Contact Coordinates */}
          <div className="space-y-5">
            <h3 className="text-[11px] uppercase tracking-[0.25em] font-medium text-amber-500/90 dark:text-amber-600">
              The Registry
            </h3>
            {/* font-sans aur font-mono class ko remove kiya gaya hai */}
            <div className="space-y-4 text-[12px] font-light text-stone-400 dark:text-slate-500 tracking-wide">
              <p className="flex items-start gap-3 group cursor-pointer">
                <FaMapMarkerAlt className="text-amber-500 mt-1 text-xs flex-shrink-0 transition-transform duration-300 group-hover:scale-110" />
                <span className="group-hover:text-amber-400 dark:group-hover:text-amber-600 transition-colors duration-300">
                  Muzaffarpur, Bihar, India
                </span>
              </p>
              <p className="flex items-center gap-3 border-t border-amber-500/10 dark:border-slate-200 pt-3">
                <FaPhoneAlt className="text-amber-500 text-xs flex-shrink-0" />
                <span className="tracking-widest text-stone-300 dark:text-slate-800 hover:text-amber-400 dark:hover:text-amber-600 transition-colors cursor-pointer">
                  +91 7563059545
                </span>
              </p>
              <p className="flex items-center gap-3 border-t border-amber-500/10 dark:border-slate-200 pt-3 group cursor-pointer">
                <FaEnvelope className="text-amber-500 text-xs flex-shrink-0" />
                <span className="lowercase text-stone-400 dark:text-slate-500 group-hover:text-amber-400 dark:group-hover:text-amber-600 transition-colors duration-300">
                  concierge@rajputroyalpalace.com
                </span>
              </p>
            </div>
          </div>

          {/* Column 4 - Luxury Newsletter Dispatch */}
          <div className="space-y-5">
            <h3 className="text-[11px] uppercase tracking-[0.25em] font-medium text-amber-500/90 dark:text-amber-600">
              Newsletter
            </h3>
            <p className="text-[12px] tracking-wide text-stone-400 dark:text-slate-500 font-light leading-relaxed">
              Subscribe to secure exclusive seasonal palace offers & heritage
              updates.
            </p>
            <div className="pt-1 flex gap-2">
              <input
                type="email"
                placeholder="Your email address"
                // font-sans class hata di gayi hai
                className="w-full text-xs px-4 py-2.5 rounded-[4px] bg-[#0d1322] dark:bg-stone-50 border border-amber-500/10 dark:border-slate-200 text-white dark:text-slate-900 placeholder-stone-600 dark:placeholder-stone-400 focus:border-amber-500 focus:outline-none font-light transition-colors duration-300"
              />
              <button className="bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-white px-5 text-[10px] uppercase tracking-[0.25em] font-semibold rounded-[4px] transition-all duration-300 transform active:scale-95 shadow-md shadow-amber-500/10 dark:shadow-amber-500/5 cursor-pointer flex-shrink-0">
                Join
              </button>
            </div>
          </div>
        </div>

        {/* Lower Panel - Social Nodes & Copyright */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex space-x-4 order-1 sm:order-2">
            {[
              {
                Icon: FaFacebookF,
                classes:
                  "bg-[#1877F2] text-white border-[#1877F2] hover:bg-[#145dbf] hover:border-[#145dbf]",
                url: "#",
              },
              {
                Icon: FaGithub,
                classes:
                  "bg-[#24292F] text-white border-[#24292F] hover:bg-[#1a1e22] hover:border-[#1a1e22]",
                url: "https://github.com/Technovishal07/Rajput-Royal-Palace",
              },
              {
                Icon: FaInstagram,
                classes:
                  "bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white border-transparent hover:shadow-[0_0_15px_rgba(238,42,123,0.4)]",
                url: "#",
              },
              {
                Icon: FaYoutube,
                classes:
                  "bg-[#FF0000] text-white border-[#FF0000] hover:bg-[#cc0000] hover:border-[#cc0000]",
                url: "#",
              },
            ].map(({ Icon, classes, url }, index) => (
              <a
                key={index}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300 text-base hover:-translate-y-1 shadow-md ${classes}`}
              >
                <Icon />
              </a>
            ))}
          </div>

          {/* Sovereign Copyright Line */}
          <div className="text-center sm:text-left text-stone-500 dark:text-slate-400 text-[10px] uppercase tracking-[0.25em] font-medium order-2 sm:order-1">
            &copy; {new Date().getFullYear()}{" "}
            <span className="text-amber-400 dark:text-amber-600 font-semibold tracking-[0.2em]">
              Rajput Royal Palace
            </span>
            . All Sovereign Rights Reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

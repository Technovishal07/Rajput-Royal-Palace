import React, { useState, useEffect } from "react";
import { FaClock, FaTag } from "react-icons/fa";
import { Link } from "react-scroll";
import image_1 from './image_1.jpg';
import image_2 from './image_2.jpg';
import image_3 from './image_3.jpg';
import image_4 from './image_4.jpg';
import image_5 from './image_5.jpg';
import image_6 from './image_6.jpg';

const offers = [
  {
    id: 1,
    title: "Yuvraj Suite - Imperial Privilege",
    description: "Secure your presence in our premium signature chambers with exceptional privileges.",
    image: image_1,
    expiry: "2026-08-10T23:59:59", // Updated for 2026 runtime
  },
  {
    id: 2,
    title: "Rajputana Couples Escape",
    description: "A private curated romantic sanctuary escape designed exclusively for timeless partners.",
    image: image_2,
    expiry: "2026-08-12T23:59:59",
  },
  {
    id: 3,
    title: "Imperial Weekend Sojourn",
    description: "Surrender to ancient grandeur this coming weekend with unmatched palatial access.",
    image: image_3,
    expiry: "2026-08-15T23:59:59",
  },
  {
    id: 4,
    title: "Maharani Pavilion Family Sanctuary",
    description: "An authentic multi-generational experience featuring bespoke fine dining provisions.",
    image: image_4,
    expiry: "2026-08-20T23:59:59",
  },
  {
    id: 5,
    title: "Diwan Corporate Conclave",
    description: "Flawless elite business trips complete with boardroom priority access and royal spreads.",
    image: image_5,
    expiry: "2026-08-18T23:59:59",
  },
  {
    id: 6,
    title: "The Shahi Honeymoon Registry",
    description: "Commence your joint legacy with champagne arrivals and private estate butler assistance.",
    image: image_6,
    expiry: "2026-08-22T23:59:59",
  },
];

const SpecialOffers = () => {
  const [timers, setTimers] = useState({});

  const updateTimers = () => {
    const newTimers = {};
    offers.forEach((offer) => {
      const timeLeft = new Date(offer.expiry) - new Date();
      if (timeLeft > 0) {
        const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeLeft / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((timeLeft / (1000 * 60)) % 60);
        newTimers[offer.id] = `${days}d ${hours}h ${minutes}m`;
      } else {
        newTimers[offer.id] = "Registry Closed";
      }
    });
    setTimers(newTimers);
  };

  useEffect(() => {
    updateTimers();
    const interval = setInterval(updateTimers, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    // Parent section me font-serif apply kiya gaya hai taaki pure view me Times New Roman activate ho jaye
    <section className="py-28 bg-slate-950 dark:bg-stone-50 transition-colors duration-700 border-b border-amber-500/5 font-serif" id="offers">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Luxury Header */}
        <div className="text-center mb-20">
          <span className="text-[10px] uppercase tracking-[0.4em] text-amber-500 font-bold block mb-2">
            The Palace Registries
          </span>
          <h2 className="text-3xl md:text-5xl font-light text-slate-100 dark:text-stone-900">
            Bespoke <span className="font-semibold bg-gradient-to-r from-amber-600 via-amber-400 to-amber-700 bg-clip-text text-transparent">Seasonal Privileges</span>
          </h2>
          <div className="w-16 h-[1px] bg-amber-500/30 mx-auto mt-4 mb-6"></div>
          <p className="text-xs uppercase tracking-wider text-slate-400 dark:text-stone-500 max-w-2xl mx-auto font-light leading-relaxed">
            Acquire temporary sovereign advantages curated specifically to welcome discerning patrons into our sanctuary grounds.
          </p>
        </div>

        {/* Portfolio Grids */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {offers.map((offer) => (
            <div
              key={offer.id}
              className="group relative flex flex-col md:flex-row items-stretch bg-slate-900/20 dark:bg-white border border-amber-500/5 shadow-[0_4px_30px_rgba(0,0,0,0.2)] dark:shadow-[0_4px_25px_rgba(0,0,0,0.05)] overflow-hidden transition-all duration-500"
            >
              
              {/* Left Side - Luxury Visual Layer */}
              <div className="w-full md:w-1/2 h-64 md:h-auto overflow-hidden relative">
                <img
                  src={offer.image}
                  alt={offer.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Minimalist Floating Custom Tag */}
                <div className="absolute top-4 left-4 bg-slate-950/90 text-amber-400 border border-amber-500/20 px-3 py-1.5 text-[9px] uppercase tracking-widest font-semibold flex items-center gap-2">
                  <FaTag className="text-[8px]" />
                  <span>Exclusive Tier</span>
                </div>
              </div>

              {/* Right Side - Refined Text Layout Block */}
              <div className="w-full md:w-1/2 p-8 flex flex-col justify-between">
                <div className="space-y-3">
                  <h3 className="text-md font-medium text-slate-100 dark:text-stone-900 group-hover:text-amber-500 transition-colors duration-300">
                    {offer.title}
                  </h3>
                  <div className="w-6 h-[1px] bg-amber-500/20"></div>
                  <p className="text-slate-400 dark:text-stone-500 text-[11px] font-light leading-relaxed normal-case tracking-normal">
                    {offer.description}
                  </p>
                </div>

                {/* Status & Actions Footer Panel */}
                <div className="pt-6 mt-6 border-t border-slate-900/50 dark:border-stone-100/80 space-y-4">
                  {/* Countdown Element */}
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-semibold text-amber-500/80">
                    <FaClock className="text-[9px]" />
                    <span className="font-light text-slate-400 dark:text-stone-500 mr-1">Sanctuary Window:</span>
                    <span className="text-slate-200 dark:text-stone-900 tracking-normal">{timers[offer.id] || "Calculating..."}</span>
                  </div>

                  {/* Sovereign Link Button */}
                  <Link
                    to="booking"
                    smooth={true}
                    duration={800}
                    offset={-96}
                    className="block w-full py-3 border border-slate-800 dark:border-stone-200 text-slate-300 dark:text-stone-700 text-[10px] uppercase tracking-[0.2em] font-bold text-center transition-all duration-300 hover:border-amber-500 dark:hover:border-amber-700 hover:bg-amber-500 dark:hover:bg-amber-700 hover:text-slate-950 dark:hover:text-white cursor-pointer rounded-none"
                  >
                    Acquire Privilege
                  </Link>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SpecialOffers;
import React from "react";
import { FaBed, FaWifi, FaConciergeBell, FaCar, FaUtensils, FaSpa } from "react-icons/fa";

import room from "./pool_1.jpg";
import wi_fi from "./wi-fi.jpg";
import recep from "./recep.jpg";
import parking from "./parking.jpg";
import cafe from "./caf.jpg";
import spa from "./spa.jpg";

const facilities = [
  {
    icon: <FaBed className="text-2xl text-amber-500/80 dark:text-amber-700" />,
    title: "Imperial Suites",
    description:
      "Palatial retreats beautifully finished with authentic period craftsmanship.",
    image: room,
  },
  {
    icon: <FaWifi className="text-2xl text-amber-500/80 dark:text-amber-700" />,
    title: "Sovereign Connectivity",
    description:
      "Blazing fast, seamless high-speed networks across all private palace grounds.",
    image: wi_fi,
  },
  {
    icon: <FaConciergeBell className="text-2xl text-amber-500/80 dark:text-amber-700" />,
    title: "Diwan-i-Khas Concierge",
    description:
      "Round-the-clock elite personal assistance executing your finest requirements.",
    image: recep,
  },
  {
    icon: <FaCar className="text-2xl text-amber-500/80 dark:text-amber-700" />,
    title: "Fleet Sanctuary",
    description:
      "Highly secure, fully monitored private parking vaults with premium valet services.",
    image: parking,
  },
  {
    icon: <FaUtensils className="text-2xl text-amber-500/80 dark:text-amber-700" />,
    title: "The Royal Banquet & Cellar",
    description:
      "Savor vintage signature blends alongside imperial gourmet masterpieces.",
    image: cafe,
  },
  {
    icon: <FaSpa className="text-2xl text-amber-500/80 dark:text-amber-700" />,
    title: "The Maharani Wellness Spa",
    description:
      "Indulge in holistic Vedic body treatments tailored for sensory rejuvenation.",
    image: spa,
  },
];

const Facilities = () => {
  return (
    // Parent wrapper section me font-serif tag inject kiya hai taaki fonts Times New Roman me set ho sakein
    <section
      className="py-28 bg-slate-950 dark:bg-stone-50 transition-colors duration-700 font-serif"
      id="facilities"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <span className="text-[10px] uppercase tracking-[0.4em] text-amber-500 font-bold block mb-2">
            The Palace Estates
          </span>

          <h2 className="text-3xl md:text-5xl font-light text-slate-100 dark:text-stone-900">
            Exclusive{" "}
            <span className="font-semibold bg-gradient-to-r from-amber-600 via-amber-400 to-amber-700 bg-clip-text text-transparent">
              Palace Services
            </span>
          </h2>

          <div className="w-16 h-[1px] bg-amber-500/30 mx-auto mt-4 mb-6"></div>

          <p className="text-xs uppercase tracking-wider text-slate-400 dark:text-stone-500 max-w-2xl mx-auto font-light leading-relaxed">
            Every convenience is engineered to meet supreme sovereign standards,
            allowing you to reside in continuous unmatched privilege.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {facilities.map((facility, index) => (
            <div
              key={index}
              className="group bg-slate-900/40 dark:bg-white border border-amber-500/10 p-3 rounded-none transition-all duration-500 shadow-2xl hover:border-amber-500/30 flex flex-col justify-between"
            >
              <div className="relative overflow-hidden aspect-[4/3] w-full">
                <img
                  src={facility.image}
                  alt={facility.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale-[15%] group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-slate-950/10 mix-blend-multiply"></div>
              </div>

              <div className="pt-6 pb-4 px-2 text-center flex flex-col items-center space-y-3">
                <div>{facility.icon}</div>

                <h3 className="text-sm font-medium tracking-wide text-slate-200 dark:text-stone-900 transition-colors duration-300 group-hover:text-amber-500">
                  {facility.title}
                </h3>

                <div className="w-4 h-[1px] bg-amber-500/20 mx-auto"></div>

                <p className="text-slate-400 dark:text-stone-500 text-[11px] font-light leading-relaxed max-w-xs">
                  {facility.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Facilities;
import React, { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

// Importing the royal crest emblem explicitly
import royalCrestImg from "./card.png";

const BookingForm = () => {
  const [formData, setFormData] = useState({
    checkIn: "",
    checkOut: "",
    guests: "1",
    roomType: "Royal Heritage Suite",
    email: "",
    phone: "",
    guestNames: [""], // Array to store multiple guest names dynamically
  });

  // Handle Input Change for regular fields
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "guests") {
      const count = parseInt(value, 10);
      // Adjust the guestNames array size based on number of guests selected
      const updatedNames = [...formData.guestNames];
      if (count > updatedNames.length) {
        while (updatedNames.length < count) updatedNames.push("");
      } else {
        updatedNames.splice(count);
      }

      setFormData({
        ...formData,
        guests: value,
        guestNames: updatedNames,
      });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  // Handle Input Change for dynamic guest names
  const handleGuestNameChange = (index, value) => {
    const updatedNames = [...formData.guestNames];
    updatedNames[index] = value;
    setFormData({ ...formData, guestNames: updatedNames });
  };

  // Handle Form Submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/api/bookings",
        formData,
      );

      if (response.status === 201 || response.status === 200) {
        // FIXED: Swal ko global scope (window) mein expose kiya taaki onclick="Swal.close()" instantly kaam kare
        window.Swal = Swal;

        // Formats all guest names for display in the invitation card
        const allGuestNames = formData.guestNames.filter(Boolean).join(", ");

        // --- 100% NO-SCROLL INVITATION CONTAINER ---
        Swal.fire({
          title: "",
          showConfirmButton: false, // Default buttons complete bypass
          background: "#f8fafc", // Background color for light mode
          html: `
    <div style="
      width: 100%; 
      min-height: 420px; /* Thoda bada aur spacious height aur scroll prevention */
      box-sizing: border-box; 
      display: flex; 
      flex-direction: column; 
      justify-content: space-between; 
      align-items: center; 
      padding: 30px 24px; /* Internal padding thodi badha di taaki premium lage */
      font-family: serif; 
      overflow: hidden !important;
    ">
      
      <div style="display: flex; flex-direction: column; align-items: center; text-align: center; width: 100%; margin: 0;">
        <img src="${royalCrestImg}"alt="Logo" style=" width: 75px;height: auto;margin-bottom: 8px;filter: drop-shadow(0 4px 10px rgba(217,119,6,0.35));"/>
        <span style="font-size: 9px; color: #fbbf24; font-weight: 400; letter-spacing: 0.25em; text-transform: uppercase; display: block; margin-bottom: 4px;">By Royal Decree</span>
        <h1 style="color: #050811; font-size: 16px; font-weight: 400; letter-spacing: 0.1em; text-transform: uppercase; margin: 0; line-height: 1.1;">Imperial Inscription</h1>
        <div style="font-size: 10px; color: #d97706; margin-top: 4px;">✦ ⚜️ ✦</div>
      </div>

      <div style="width: 100%; text-align: center; margin: 20px 0; padding: 0;">
        <p style="font-size: 13px; font-weight: 400; color: #d97706; letter-spacing: 0.05em; margin: 0 0 6px 0; font-style: italic;">
          To Lords / Ladies: ${formData.guestNames.filter(Boolean).join(", ")},
        </p>
        <p style="font-size: 11px; font-weight: 300; line-height: 1.4; color: #050811; margin: 0 auto 16px auto; max-width: 340px; text-transform: none;">
          We honor your noble request to grace the historic corridors of our palace. Your presence is now safely inscribed into the court ledgers.
        </p>
        
        <div style="border: 2px double #d97706; background: rgba(5, 8, 17, 0.95); padding: 12px 16px; text-transform: uppercase; font-size: 9px; font-weight: 600; color: #a1a1aa; display: flex; flex-direction: column; gap: 6px; letter-spacing: 0.08em; box-shadow: inset 0 0 10px rgba(217,119,6,0.2); box-sizing: border-box; width: 100%;">
          <div style="display: flex; justify-content: space-between; border-bottom: 1px solid rgba(217,119,6,0.15); padding-bottom: 4px;">
            <span style="color: #64748b;">Sanctuary:</span>
            <span style="color: #f8fafc; font-weight: 700;">${formData.roomType}</span>
          </div>
          <div style="display: flex; justify-content: space-between; border-bottom: 1px solid rgba(217,119,6,0.15); padding-bottom: 2px;">
            <span style="color: #64748b;">Guests:</span>
            <span style="color: #f8fafc; font-weight: 700; max-width: 180px; text-overflow: ellipsis; overflow: hidden; white-space: nowrap;">
              ${formData.guestNames.filter(Boolean).join(", ")}
            </span>
          </div>
          <div style="display: flex; justify-content: space-between; border-bottom: 1px solid rgba(217,119,6,0.15); padding-bottom: 4px;">
            <span style="color: #64748b;">Arrival:</span>
            <span style="color: #fbbf24; font-weight: 700;">${formData.checkIn}</span>
          </div>
          <div style="display: flex; justify-content: space-between;">
            <span style="color: #64748b;">Departure:</span>
            <span style="color: #fbbf24; font-weight: 700;">${formData.checkOut}</span>
          </div>
        </div>
      </div>

      <button onclick="Swal.close()" style="
        width: 100%; 
        padding: 12px 0; 
        font-family: serif;
        font-size: 10px; 
        text-transform: uppercase; 
        letter-spacing: 0.2em; 
        font-weight: 700; 
        color: #050811; 
        background: linear-gradient(to right, #f59e0b, #d97706); 
        border: 1px solid #d97706; 
        cursor: pointer; 
        margin: 0;
        box-shadow: 0 4px 10px rgba(0,0,0,0.3);
      ">
        Accept Invitation
      </button>

    </div>
  `,
          customClass: {
            popup:
              "rounded-none border-2 border-amber-500/30 p-0 overflow-hidden",
          },
          width: "550px", // BEYOND 350px: Ise 450px kar diya taaki overall modal bada dikhe
        });

        const swalContent = document.querySelector(".swal2-html-container");
        if (swalContent) {
          swalContent.style.padding = "0";
          swalContent.style.margin = "0";
          swalContent.style.overflow = "hidden";
        }

        setFormData({
          checkIn: "",
          checkOut: "",
          guests: "1",
          roomType: "Royal Heritage Suite",
          email: "",
          phone: "",
          guestNames: [""],
        });
      }
    } catch (error) {
      // Is line ko add karein taaki inspect element -> console mein actual error dikhe
      console.error("API Error Details:", error);

      Swal.fire({
        title:
          "<span style='font-family: serif; color: #991b1b; letter-spacing: 0.12em; text-transform: uppercase; font-size: 15px;'>Connection Delayed</span>",
        html: "<p style='font-family: serif; color: #6b7280; font-size: 12px; font-weight: 300;'>We could not verify your connection to the database registry stream. Please retry.</p>",
        background: document.documentElement.classList.contains("dark")
          ? "#090d16"
          : "#ffffff",
        confirmButtonColor: "#334155",
        confirmButtonText: "Acknowledge",
        customClass: {
          popup:
            "font-serif rounded-none border border-red-500/20 shadow-2xl max-w-sm",
        },
      });
    }
  };

  return (
    <section
      className="py-28.5 bg-slate-950 dark:bg-stone-50 transition-colors duration-700 relative font-serif"
      id="hotel-booking"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(217,119,6,0.02),transparent_70%)] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto bg-slate-900/40 dark:bg-white border border-amber-500/10 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.5)] dark:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.06)] rounded-none flex flex-col md:flex-row overflow-hidden relative z-10">
        {/* Left Side: Editorial Context Grid with Top Crest Image */}
        <div className="w-full md:w-5/12 bg-slate-950 dark:bg-stone-100 p-10 md:p-14 flex flex-col justify-between border-b md:border-b-0 md:border-r border-amber-500/10 relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-amber-500/5 to-transparent pointer-events-none"></div>

          <div className="space-y-6 relative z-10 text-center md:text-left">
            <div className="mb-4">
              <h2 className="text-xl font-medium tracking-widest text-slate-200 dark:text-stone-900 uppercase">
                The Royal Registry
              </h2>
              <div className="w-16 h-[1px] bg-amber-500/40 mt-2 mx-auto md:mx-0"></div>
            </div>

            {/* Embedded Logo Block */}
            <div className="flex justify-center w-full mb-4">
              <div className="relative group inline-block">
                <div className="absolute inset-0 bg-amber-500/5 rounded-full blur-xl group-hover:bg-amber-500/10 transition duration-500"></div>
                <img
                  src={royalCrestImg}
                  alt="Rajput Royal Palace Crest"
                  className="relative w-38 h-68 object-contain drop-shadow-[0_4px_25px_rgba(217,119,6,0.15)] transition-transform duration-500 group-hover:scale-102 mx-auto"
                />
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-[9px] uppercase tracking-[0.5em] text-amber-500 font-bold block">
                Exclusive Sanctuary
              </span>
              <h3 className="text-2xl md:text-3xl font-light leading-snug text-slate-100 dark:text-stone-900">
                Experience the true grandeur of{" "}
                <span className="font-semibold block bg-gradient-to-r from-amber-600 via-yellow-200 to-amber-700 bg-clip-text text-transparent dark:from-amber-800 dark:to-amber-950">
                  Royal Hospitality
                </span>
              </h3>
            </div>
            <div className="w-12 h-[1px] bg-amber-500/30 mx-auto md:mx-0"></div>
            <p className="text-slate-400 dark:text-stone-500 font-light leading-relaxed text-[11px] uppercase tracking-wider text-justify">
              Every finer detail of your residence is saved securely within our
              centralized offline system parameters—from bespoke fort excursions
              to highly personal custom suite requirements.
            </p>
          </div>

          <div className="pt-16 md:pt-0 space-y-4 border-t border-amber-500/10 mt-12 md:mt-0 relative z-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[8px] uppercase tracking-[0.2em] text-amber-500/70 font-medium">
              <span>✦ Dedicated Butler Registry</span>
              <span>✦ Fine Dining Sovereignty</span>
            </div>
          </div>
        </div>

        {/* Right Side: Clean Booking Engine Field Control */}
        <div className="w-full md:w-7/12 p-6 sm:p-10 md:p-12 bg-slate-900/20 dark:bg-stone-50/30 relative flex items-center">
          <div className="w-full p-8 md:p-10 bg-slate-950/50 dark:bg-white border border-amber-500/20 shadow-2xl relative z-10 rounded-none backdrop-blur-sm">
            <div className="mb-8">
              <h1 className="text-2xl md:text-3xl font-light text-slate-100 dark:text-stone-900 tracking-wide">
                Book Your{" "}
                <span className="font-semibold bg-gradient-to-r from-amber-600 via-amber-400 to-amber-700 bg-clip-text text-transparent">
                  Imperial Stay
                </span>
              </h1>
              <div className="w-16 h-[1px] bg-amber-500/30 mt-3"></div>
            </div>

            <div className="mb-12 flex items-center justify-between">
              <div>
                <h2 className="text-xs uppercase tracking-[0.35em] font-semibold text-slate-400 dark:text-stone-500">
                  Secure Private Booking
                </h2>
                <p className="text-[10px] text-amber-500/60 font-light uppercase tracking-widest mt-1">
                  Direct Database Integration
                </p>
              </div>
              <span className="text-amber-500/30 text-lg">✦</span>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-6 text-[10px] uppercase tracking-[0.25em] font-bold"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col space-y-2">
                  <label className="text-slate-400 dark:text-stone-500 font-medium tracking-[0.2em]">
                    Check-In Date
                  </label>
                  <input
                    type="date"
                    name="checkIn"
                    value={formData.checkIn}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-slate-900/40 dark:bg-stone-50 border border-slate-800 dark:border-stone-200 focus:border-amber-500 dark:focus:border-amber-700 focus:outline-none text-slate-100 dark:text-stone-900 font-light text-xs transition-colors rounded-none"
                  />
                </div>

                <div className="flex flex-col space-y-2">
                  <label className="text-slate-400 dark:text-stone-500 font-medium tracking-[0.2em]">
                    Check-Out Date
                  </label>
                  <input
                    type="date"
                    name="checkOut"
                    value={formData.checkOut}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-slate-900/40 dark:bg-stone-50 border border-slate-800 dark:border-stone-200 focus:border-amber-500 dark:focus:border-amber-700 focus:outline-none text-slate-100 dark:text-stone-900 font-light text-xs transition-colors rounded-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col space-y-2">
                  <label className="text-slate-400 dark:text-stone-500 font-medium tracking-[0.2em]">
                    Patrons Allocation
                  </label>
                  <div className="relative">
                    <select
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-slate-900/40 dark:bg-stone-50 border border-slate-800 dark:border-stone-200 focus:border-amber-500 dark:focus:border-amber-700 focus:outline-none text-slate-300 dark:text-stone-700 font-light text-xs cursor-pointer appearance-none rounded-none transition-colors"
                    >
                      {[1, 2, 3, 4, 5].map((num) => (
                        <option
                          key={num}
                          value={num}
                          className="bg-slate-950 text-white dark:bg-white dark:text-stone-900"
                        >
                          {num} {num === 1 ? "Guest Account" : "Guests Account"}
                        </option>
                      ))}
                    </select>
                    <span className="absolute right-4 bottom-3.5 text-amber-500/40 pointer-events-none text-[8px]">
                      ▼
                    </span>
                  </div>
                </div>

                <div className="flex flex-col space-y-2">
                  <label className="text-slate-400 dark:text-stone-500 font-medium tracking-[0.2em]">
                    Suite Classification
                  </label>
                  <div className="relative">
                    <select
                      name="roomType"
                      value={formData.roomType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-slate-900/40 dark:bg-stone-50 border border-slate-800 dark:border-stone-200 focus:border-amber-500 dark:focus:border-amber-700 focus:outline-none text-slate-300 dark:text-stone-700 font-light text-xs cursor-pointer appearance-none rounded-none transition-colors"
                    >
                      <option
                        value="Royal Heritage Suite"
                        className="bg-slate-950 text-white dark:bg-white dark:text-stone-900"
                      >
                        Royal Heritage Suite
                      </option>
                      <option
                        value="Deluxe Sanctuary"
                        className="bg-slate-950 text-white dark:bg-white dark:text-stone-900"
                      >
                        Deluxe Sanctuary Chambers
                      </option>
                      <option
                        value="Maharani Private Suite"
                        className="bg-slate-950 text-white dark:bg-white dark:text-stone-900"
                      >
                        Maharani Private Suite
                      </option>
                      <option
                        value="Rajput Imperial Palace Suite"
                        className="bg-slate-950 text-white dark:bg-white dark:text-stone-900"
                      >
                        Rajput Imperial Palace Suite
                      </option>
                    </select>
                    <span className="absolute right-4 bottom-3.5 text-amber-500/40 pointer-events-none text-[8px]">
                      ▼
                    </span>
                  </div>
                </div>
              </div>

              {/* Dynamic Guest Name Fields Container */}
              <div className="space-y-4 pt-2 font-light text-xs">
                {formData.guestNames.map((name, index) => (
                  <div key={index} className="flex flex-col space-y-2">
                    <input
                      type="text"
                      value={name}
                      onChange={(e) =>
                        handleGuestNameChange(index, e.target.value)
                      }
                      required
                      placeholder={
                        index === 0
                          ? "Primary Patron Name"
                          : `Guest #${index + 1} Full Name`
                      }
                      className="w-full px-4 py-3 bg-slate-900/40 dark:bg-stone-50 border border-slate-800 dark:border-stone-200 focus:border-amber-500 dark:focus:border-amber-700 focus:outline-none text-slate-100 dark:text-stone-900 transition-colors placeholder-slate-700 dark:placeholder-stone-400 rounded-none"
                    />
                  </div>
                ))}

                <div className="flex flex-col space-y-2">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Secure Email Address"
                    className="w-full px-4 py-3 bg-slate-900/40 dark:bg-stone-50 border border-slate-800 dark:border-stone-200 focus:border-amber-500 dark:focus:border-amber-700 focus:outline-none text-slate-100 dark:text-stone-900 transition-colors placeholder-slate-700 dark:placeholder-stone-400 rounded-none"
                  />
                </div>

                <div className="flex flex-col space-y-2">
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="Direct Contact Coordinate"
                    className="w-full px-4 py-3 bg-slate-900/40 dark:bg-stone-50 border border-slate-800 dark:border-stone-200 focus:border-amber-500 dark:focus:border-amber-700 focus:outline-none text-slate-100 dark:text-stone-900 transition-colors placeholder-slate-700 dark:placeholder-stone-400 rounded-none"
                  />
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full py-4 border border-amber-500 text-amber-500 dark:text-amber-800 dark:border-amber-700 text-[10px] tracking-[0.35em] font-bold uppercase transition-all duration-300 hover:bg-amber-500 hover:text-slate-950 dark:hover:bg-amber-800 dark:hover:text-white shadow-xl rounded-none"
                >
                  Inscribe Imperial Reservation
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingForm;

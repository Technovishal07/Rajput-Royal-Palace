import React, { useState } from "react";
import { FaStar } from "react-icons/fa";
import Swal from "sweetalert2";

const avatarOptions = [
  { id: 1, url: "https://api.dicebear.com/7.x/bottts/svg?seed=Felix" },
  { id: 2, url: "https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka" },
  { id: 3, url: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" },
  { id: 4, url: "https://api.dicebear.com/7.x/avataaars/svg?seed=James" },
  { id: 5, url: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sophia" },
  { id: 6, url: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jack" },
  { id: 7, url: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lily" },
  { id: 8, url: "https://api.dicebear.com/7.x/avataaars/svg?seed=Oliver" }
];

const Reviews = () => {
  const [allReviews, setAllReviews] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [rating, setRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [name, setName] = useState("");
  const [selectedAvatar, setSelectedAvatar] = useState(avatarOptions[0].url);
  const reviewsPerPage = 3;

  const indexOfLastReview = currentPage * reviewsPerPage;
  const indexOfFirstReview = indexOfLastReview - reviewsPerPage;
  const currentReviews = allReviews.slice(indexOfFirstReview, indexOfLastReview);
  const totalPages = Math.ceil(allReviews.length / reviewsPerPage) || 1;

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (rating === 0 || reviewText.trim() === "" || name.trim() === "") {
      Swal.fire({
        title: "<span style='font-family: serif; color: #ef4444;'>Registry Incomplete</span>",
        html: "<p style='font-family: serif; color: #6b7280; font-size: 13px;'>Please ensure your patron identity, star appraisal, and written thoughts are properly filled.</p>",
        background: document.documentElement.classList.contains("dark") ? "#090d16" : "#ffffff",
        confirmButtonColor: "#334155",
        confirmButtonText: "Acknowledge",
        customClass: { popup: "font-serif rounded-none border border-red-500/20" }
      });
      return;
    }
    
    const newReview = {
      id: Date.now(),
      name: name,
      rating,
      review: reviewText,
      avatar: selectedAvatar,
    };

    setAllReviews([newReview, ...allReviews]); 
    setReviewText("");
    setName("");
    setRating(0);
    setSelectedAvatar(avatarOptions[0].url);
    setCurrentPage(1);

    Swal.fire({
      title: "<span style='font-family: serif; color: #b45309; letter-spacing: 0.1em; text-transform: uppercase; font-size: 18px;'>Chronicle Recorded</span>",
      html: "<p style='font-family: serif; color: #4b5563; font-size: 13px; font-weight: 300;'>Our deepest gratitude for logging your noble experience in our palace archives.</p>",
      background: document.documentElement.classList.contains("dark") ? "#090d16" : "#ffffff",
      confirmButtonColor: "#b45309",
      confirmButtonText: "Splendid",
      customClass: { popup: "font-serif rounded-none border border-amber-500/30" }
    });
  };

  return (
    <section className="py-28 bg-slate-950 dark:bg-stone-50 transition-colors duration-700 border-b border-amber-500/5 font-serif" id="reviews">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-20">
          <span className="text-[10px] uppercase tracking-[0.4em] text-amber-500 font-bold block mb-2">
            The Patrons' Chronicles
          </span>
          <h2 className="text-3xl md:text-5xl font-light text-slate-100 dark:text-stone-900">
            Imperial <span className="font-semibold bg-gradient-to-r from-amber-600 via-amber-400 to-amber-700 bg-clip-text text-transparent">Guest Testimonials</span>
          </h2>
          <div className="w-16 h-[1px] bg-amber-500/30 mx-auto mt-4 mb-6"></div>
          <p className="text-xs uppercase tracking-wider text-slate-400 dark:text-stone-500 max-w-2xl mx-auto font-light leading-relaxed">
            Review documented history and memories shared by discerning world travelers who have stepped across our grand estate boundaries.
          </p>
        </div>

        {allReviews.length === 0 ? (
          <div className="text-center py-12 border border-dashed border-amber-500/20 max-w-md mx-auto mb-16">
            <p className="text-xs uppercase tracking-widest text-slate-500 dark:text-stone-400 font-light">
              No chronicles inscribed yet. Be the first to leave a mark.
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {currentReviews.map((review) => (
                <div 
                  key={review.id} 
                  className="group bg-slate-900/40 dark:bg-white border border-amber-500/10 p-8 rounded-none shadow-2xl transition-all duration-500 hover:border-amber-500/30 flex flex-col justify-between text-center"
                >
                  <div className="space-y-4 flex flex-col items-center">
                    <img 
                      src={review.avatar} 
                      alt={review.name} 
                      className="w-14 h-14 rounded-full border-2 border-amber-500/30 object-cover bg-slate-800 dark:bg-stone-200 p-1 shadow-md mb-2"
                    />

                    <div className="flex justify-center space-x-1.5 mb-2">
                      {Array.from({ length: 5 }, (_, index) => (
                        <FaStar
                          key={index}
                          className={`text-[10px] ${index < review.rating ? "text-amber-500" : "text-slate-800 dark:text-stone-200"}`}
                        />
                      ))}
                    </div>
                    
                    <p className="text-slate-300 dark:text-stone-700 font-light text-xs md:text-sm leading-relaxed italic px-1">
                      "{review.review}"
                    </p>
                  </div>

                  <div className="w-full">
                    <div className="w-6 h-[1px] bg-amber-500/20 mx-auto my-4"></div>
                    <p className="text-[9px] uppercase tracking-[0.25em] font-bold text-amber-500/80">
                      — Lord / Lady {review.name}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-center items-center space-x-6 mb-24 text-[10px] uppercase tracking-[0.25em] text-slate-400 dark:text-stone-500 font-bold">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="text-stone-500 hover:text-amber-500 disabled:opacity-10 transition-colors cursor-pointer"
              >
                &larr; Previous Archive
              </button>
              
              <span className="font-light tracking-normal text-slate-400 dark:text-stone-800 text-xs">
                {currentPage} / {totalPages}
              </span>
              
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="text-stone-500 hover:text-amber-500 disabled:opacity-10 transition-colors cursor-pointer"
              >
                Next Archive &rarr;
              </button>
            </div>
          </>
        )}

        <div className="bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 dark:from-white dark:to-stone-50 border border-amber-500/10 p-8 md:p-12 shadow-2xl rounded-none text-left max-w-3xl mx-auto">
          <div className="mb-8">
            <h3 className="text-xs uppercase tracking-[0.3em] font-semibold text-slate-400 dark:text-stone-500">
              Log Your Imperial Journey
            </h3>
            <div className="w-12 h-[1px] bg-amber-500/30 mt-3"></div>
          </div>

          <form onSubmit={handleReviewSubmit} className="space-y-8 text-[11px] uppercase tracking-widest font-semibold">
            <div className="flex flex-col gap-3 border-b border-slate-800 dark:border-stone-200 pb-5">
              <span className="text-gray-400 dark:text-stone-500 text-[10px] tracking-[0.2em]">Select Cartoon Avatar</span>
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-3 pt-2">
                {avatarOptions.map((avatar) => (
                  <img
                    key={avatar.id}
                    src={avatar.url}
                    alt="Cartoon Option"
                    onClick={() => setSelectedAvatar(avatar.url)}
                    className={`w-12 h-12 rounded-full object-cover bg-slate-800 dark:bg-stone-200 p-1 cursor-pointer border-2 transition-all duration-300 ${selectedAvatar === avatar.url ? "border-amber-500 scale-110 shadow-lg" : "border-transparent opacity-50 hover:opacity-100"}`}
                  />
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800 dark:border-stone-200 pb-4 gap-4">
              <span className="text-gray-400 dark:text-stone-500 text-[10px] tracking-[0.2em]">Appraisal Evaluation</span>
              <div className="flex space-x-2">
                {Array.from({ length: 5 }, (_, index) => (
                  <FaStar
                    key={index}
                    className={`cursor-pointer text-lg transition-transform duration-200 hover:scale-110 ${index < rating ? "text-amber-500" : "text-slate-800 dark:text-stone-200"}`}
                    onClick={() => setRating(index + 1)}
                  />
                ))}
              </div>
            </div>

            <div className="space-y-6 pt-2 font-light">
              <input
                type="text"
                placeholder="Patron Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full py-3 bg-transparent border-b border-slate-800 dark:border-stone-200 focus:border-amber-500 dark:focus:border-amber-700 focus:outline-none text-slate-100 dark:text-stone-900 transition-colors placeholder-slate-700 dark:placeholder-stone-400"
              />

              <textarea
                rows="4"
                placeholder="Log your custom palace experiences here..."
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                className="w-full py-3 bg-transparent border-b border-slate-800 dark:border-stone-200 focus:border-amber-500 dark:focus:border-amber-700 focus:outline-none text-slate-100 dark:text-stone-900 transition-colors placeholder-slate-700 dark:placeholder-stone-400 resize-none"
              />
            </div>

            <div className="pt-4">
              <button
                type="submit"
                className="w-full py-4 border border-amber-500/80 text-amber-500 dark:text-amber-800 dark:border-amber-700 text-[10px] tracking-[0.3em] font-bold uppercase transition-all duration-300 hover:bg-amber-500 hover:text-slate-950 dark:hover:bg-amber-800 dark:hover:text-white shadow-lg hover:shadow-amber-500/5 rounded-none cursor-pointer"
              >
                Inscribe into Archives
              </button>
            </div>
          </form>
        </div>

      </div>
    </section>
  );
};

export default Reviews;
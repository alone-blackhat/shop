import React, { useState } from "react";
import { Star, MessageSquarePlus, Clock, Check, UserCircle } from "lucide-react";
import { Review, Product } from "../types";

interface ReviewListProps {
  product: Product;
  onAddReview: (productId: string, newReview: Review) => void;
}

export default function ReviewList({ product, onAddReview }: ReviewListProps) {
  const [userName, setUserName] = useState("");
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(5);
  const [submitFeedback, setSubmitFeedback] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName.trim() || !comment.trim()) return;

    const newRev: Review = {
      id: `rev-${Date.now()}`,
      userName: userName.trim(),
      rating: rating,
      date: new Date().toLocaleDateString("en-US", { year: 'numeric', month: 'long', day: 'numeric' }),
      comment: comment.trim(),
    };

    onAddReview(product.id, newRev);
    setSubmitFeedback(true);
    setUserName("");
    setComment("");
    setRating(5);
    setShowForm(false);
    setTimeout(() => setSubmitFeedback(false), 3000);
  };

  // Calculates percentage distribution
  const renderRatingBar = (stars: number) => {
    const total = product.reviews.length;
    const count = product.reviews.filter((r) => Math.round(r.rating) === stars).length;
    const pct = total > 0 ? (count / total) * 100 : 0;
    
    return (
      <div key={stars} className="flex items-center gap-3 text-xs font-mono text-slate-400">
        <span className="w-3 text-right">{stars}</span>
        <Star className="w-3.5 h-3.5 text-blue-500 fill-blue-500" />
        <div className="flex-1 h-1.5 bg-slate-900 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full" style={{ width: `${pct}%` }} />
        </div>
        <span className="w-6 text-right text-slate-500">{pct.toFixed(0)}%</span>
      </div>
    );
  };

  return (
    <div className="w-full space-y-8 font-sans">
      
      {/* Visual Analytics Hub Grid */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-center bg-slate-950 border border-slate-900 p-6 sm:p-8 rounded-2xl select-none">
        
        {/* Total Average Score */}
        <div className="md:col-span-2 text-center border-b md:border-b-0 md:border-r border-slate-900 pb-6 md:pb-0 md:pr-8">
          <p className="font-mono text-[10px] tracking-widest text-slate-500 uppercase">Customer Sentiment</p>
          <h4 className="text-5xl sm:text-6xl font-mono font-bold text-slate-100 tracking-tight mt-1.5">{product.rating.toFixed(1)}</h4>
          
          <div className="flex items-center justify-center gap-1 mt-3">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star
                key={s}
                className={`w-5 h-5 ${
                  s <= Math.round(product.rating) ? "text-blue-500 fill-blue-500" : "text-slate-800"
                }`}
              />
            ))}
          </div>
          
          <p className="text-xs text-slate-400 mt-2.5">
            Based on {product.reviews.length} authentic biometric reviews
          </p>
        </div>

        {/* Rating bars distributions */}
        <div className="md:col-span-3 space-y-2">
          {[5, 4, 3, 2, 1].map((stars) => renderRatingBar(stars))}
        </div>
      </div>

      {/* Button and Review submission toggling */}
      <div className="flex items-center justify-between">
        <h4 className="font-sans font-bold text-slate-100 text-lg tracking-tight">Showcase Stream ({product.reviews.length})</h4>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-cyan-500/20 text-slate-200 text-xs tracking-widest font-mono uppercase rounded-xl flex items-center gap-2 cursor-pointer transition-all duration-300"
        >
          <MessageSquarePlus className="w-4 h-4 text-cyan-400" />
          {showForm ? "Cancel Submission" : "Enquire Review"}
        </button>
      </div>

      {/* Save feedback indicator */}
      {submitFeedback && (
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl text-xs font-mono uppercase tracking-wider flex items-center gap-2.5 animate-fade-in">
          <Check className="w-4.5 h-4.5" /> REVIEW APPENDED SECURELY; SENTIMENT REROUTING CALIBRATED
        </div>
      )}

      {/* Actual Star Form Layout */}
      {showForm && (
        <form onSubmit={handleSubmit} className="p-6 bg-slate-950 border border-slate-900 rounded-xl space-y-4 animate-fade-in">
          <p className="font-mono text-[10px] tracking-widest text-[#06b6d4] uppercase">New Review Entry</p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-widest text-slate-500 mb-2">Reviewer Name</label>
              <input
                type="text"
                required
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="Marcus Vance"
                className="w-full bg-slate-900 border border-slate-800 focus:border-cyan-500 focus:outline-none rounded-xl px-4 py-2.5 text-slate-200 text-sm font-sans"
              />
            </div>

            <div>
              <label className="block text-[11px] font-mono uppercase tracking-widest text-slate-500 mb-2">Rating Level</label>
              <div className="flex items-center gap-1.5 h-[42px]">
                {[1, 2, 3, 4, 5].map((starIdx) => (
                  <button
                    key={starIdx}
                    type="button"
                    onClick={() => setRating(starIdx)}
                    className="p-1 hover:scale-110 active:scale-95 transition-transform text-slate-400 hover:text-blue-500 cursor-pointer"
                  >
                    <Star
                      className={`w-6 h-6 ${
                        starIdx <= rating ? "text-blue-500 fill-blue-500" : "text-slate-800"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-mono uppercase tracking-widest text-slate-500 mb-2">Commentary</label>
            <textarea
              required
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="What makes this Aether creation stand out for you?"
              className="w-full bg-slate-900 border border-slate-800 focus:border-cyan-500 focus:outline-none rounded-xl px-4 py-2.5 text-slate-200 text-sm font-sans placeholder-slate-600"
            />
          </div>

          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-4 py-2 text-xs font-mono uppercase tracking-widest text-slate-400 hover:text-slate-200 cursor-pointer"
            >
              Discard
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-xs font-mono uppercase tracking-widest rounded-xl hover:opacity-90 active:scale-95 transition-all shadow-md cursor-pointer"
            >
              Submit Feed
            </button>
          </div>
        </form>
      )}

      {/* Vertical Chronicles list render */}
      <div className="space-y-4 font-sans">
        {product.reviews.map((rev) => (
          <div key={rev.id} className="p-5 border border-slate-900 bg-slate-950/20 rounded-xl relative">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <UserCircle className="w-7 h-7 text-slate-600" />
                <div>
                  <h5 className="font-semibold text-slate-200 text-sm">{rev.userName}</h5>
                  <div className="flex items-center gap-0.5 mt-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`w-3.5 h-3.5 ${
                          s <= rev.rating ? "text-blue-500 fill-blue-500" : "text-slate-800"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5 text-slate-500 font-mono text-[10px] uppercase tracking-wider">
                <Clock className="w-3 h-3 text-slate-600" /> {rev.date}
              </div>
            </div>

            <p className="text-slate-400 text-xs mt-3.5 leading-relaxed pl-1">
              "{rev.comment}"
            </p>
          </div>
        ))}
      </div>

    </div>
  );
}

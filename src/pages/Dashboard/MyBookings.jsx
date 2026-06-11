import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Calendar, MapPin, Star, X } from "lucide-react";
import toast from "react-hot-toast";
import api from "../../utils/api";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import StarRating from "../../components/common/StarRating";

const STATUS_CONFIG = {
  pending:     { label: "অপেক্ষমাণ",  color: "badge-yellow" },
  accepted:    { label: "গৃহীত",       color: "badge-purple" },
  in_progress: { label: "চলমান",       color: "badge-purple" },
  completed:   { label: "সম্পন্ন",    color: "badge-green"  },
  cancelled:   { label: "বাতিল",       color: "badge-red"    },
};

const MyBookings = () => {
  const qc = useQueryClient();
  const [filter, setFilter] = useState("all");
  const [reviewModal, setReviewModal] = useState(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const { data, isLoading } = useQuery({
    queryKey: ["my-bookings"],
    queryFn: () => api.get("/api/bookings/my").then(r => r.data),
  });

  const cancelMut = useMutation({
    mutationFn: (id) => api.patch(`/api/bookings/${id}/status`, { status: "cancelled", cancelReason: "ইউজার কর্তৃক বাতিল" }),
    onSuccess: () => { toast.success("বুকিং বাতিল হয়েছে"); qc.invalidateQueries(["my-bookings"]); },
    onError: () => toast.error("বাতিল করা সম্ভব হয়নি"),
  });

  const reviewMut = useMutation({
    mutationFn: (data) => api.post("/api/reviews", data),
    onSuccess: () => { toast.success("রিভিউ দেওয়া হয়েছে!"); setReviewModal(null); setRating(5); setComment(""); },
    onError: (err) => toast.error(err.response?.data?.message || "রিভিউ দেওয়া যায়নি"),
  });

  const allBookings = data?.bookings || [];
  const bookings = filter === "all" ? allBookings : allBookings.filter(b => b.status === filter);

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-white mb-1">আমার বুকিং</h1>
        <p className="text-gray-400 font-bangla text-sm">আপনার সব বুকিংয়ের তালিকা</p>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 flex-wrap mb-6">
        {[["all","সব"],["pending","অপেক্ষমাণ"],["accepted","গৃহীত"],["completed","সম্পন্ন"],["cancelled","বাতিল"]].map(([v,l]) => (
          <button key={v} onClick={() => setFilter(v)}
            className={`px-4 py-1.5 rounded-full text-sm font-bangla border transition-all duration-200 ${
              filter === v ? "bg-brand-600 border-brand-500 text-white" : "glass-card border-white/10 text-gray-400 hover:border-brand-500/40"
            }`}>{l}</button>
        ))}
      </div>

      {isLoading ? <LoadingSpinner className="h-48" /> : bookings.length === 0 ? (
        <div className="glass-card p-16 text-center">
          <Calendar size={40} className="text-gray-600 mx-auto mb-3" />
          <p className="text-gray-400 font-bangla">কোনো বুকিং নেই</p>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map(b => (
            <div key={b._id} className="glass-card p-5 border border-white/10 hover:border-brand-500/20 transition-all">
              <div className="flex items-start gap-4">
                <img src={b.service?.image || "https://placehold.co/80x80/1a1a2e/8b5cf6?text=S"}
                  alt="" className="w-16 h-16 rounded-xl object-cover shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 flex-wrap">
                    <h3 className="font-semibold text-white">{b.service?.title}</h3>
                    <span className={`badge text-xs ${STATUS_CONFIG[b.status]?.color}`}>{STATUS_CONFIG[b.status]?.label}</span>
                  </div>
                  <div className="flex flex-wrap gap-4 mt-2 text-xs text-gray-400">
                    <span className="flex items-center gap-1 font-bangla"><Calendar size={11} /> {new Date(b.scheduledDate).toLocaleDateString("bn-BD")}</span>
                    <span className="flex items-center gap-1 font-bangla"><MapPin size={11} /> {b.address?.slice(0, 40)}{b.address?.length > 40 ? "..." : ""}</span>
                  </div>
                  <div className="flex items-center justify-between mt-3 flex-wrap gap-2">
                    <div>
                      <span className="text-brand-400 font-bold">৳{b.price?.toLocaleString()}</span>
                      <span className={`ml-2 text-xs font-bangla ${b.paymentStatus === "paid" ? "text-green-400" : "text-yellow-400"}`}>
                        • {b.paymentStatus === "paid" ? "পরিশোধিত" : "অপরিশোধিত"}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      {b.status === "pending" && (
                        <button onClick={() => cancelMut.mutate(b._id)}
                          disabled={cancelMut.isPending}
                          className="text-xs px-3 py-1.5 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 font-bangla transition-all disabled:opacity-50">
                          বাতিল করুন
                        </button>
                      )}
                      {b.status === "completed" && (
                        <button onClick={() => setReviewModal(b)}
                          className="text-xs px-3 py-1.5 rounded-lg border border-brand-500/30 text-brand-400 hover:bg-brand-500/10 font-bangla transition-all flex items-center gap-1">
                          <Star size={11} /> রিভিউ দিন
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Review modal */}
      {reviewModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="glass-card p-6 w-full max-w-md border border-white/10 animate-slide-up">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-semibold text-white font-bangla">রিভিউ দিন</h3>
              <button onClick={() => setReviewModal(null)} className="text-gray-400 hover:text-white"><X size={18} /></button>
            </div>
            <p className="text-gray-400 font-bangla text-sm mb-4">{reviewModal.service?.title}</p>
            <div className="mb-4">
              <p className="text-sm text-gray-300 font-bangla mb-2">রেটিং</p>
              <div className="flex gap-2">
                {[1,2,3,4,5].map(n => (
                  <button key={n} onClick={() => setRating(n)}
                    className={`text-2xl transition-transform hover:scale-110 ${n <= rating ? "star-filled" : "star-empty"}`}>★</button>
                ))}
              </div>
            </div>
            <div className="mb-5">
              <label className="block text-sm text-gray-300 font-bangla mb-2">মন্তব্য <span className="text-gray-500">(ঐচ্ছিক)</span></label>
              <textarea value={comment} onChange={e => setComment(e.target.value)}
                rows={3} placeholder="আপনার অভিজ্ঞতা শেয়ার করুন..."
                className="input-field font-bangla resize-none" />
            </div>
            <button onClick={() => reviewMut.mutate({ bookingId: reviewModal._id, rating, comment })}
              disabled={reviewMut.isPending}
              className="btn-primary w-full font-bangla disabled:opacity-60">
              {reviewMut.isPending ? "জমা হচ্ছে..." : "রিভিউ জমা দিন"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyBookings;

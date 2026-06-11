import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Calendar, MapPin, Phone, CheckCircle } from "lucide-react";
import toast from "react-hot-toast";
import api from "../../../utils/api";
import { useAuth } from "../../../contexts/AuthContext";
import LoadingSpinner from "../../../components/common/LoadingSpinner";

const STATUS_CONFIG = {
  pending:     { label: "অপেক্ষমাণ",  color: "badge-yellow" },
  accepted:    { label: "গৃহীত",       color: "badge-purple" },
  in_progress: { label: "চলমান",       color: "badge-purple" },
  completed:   { label: "সম্পন্ন",    color: "badge-green"  },
  cancelled:   { label: "বাতিল",       color: "badge-red"    },
};

const ProviderBookings = () => {
  const { user } = useAuth();
  const qc = useQueryClient();
  const [filter, setFilter] = useState("all");

  const { data: profileData } = useQuery({
    queryKey: ["my-provider-profile"],
    queryFn: () => api.get("/api/providers/me/profile").then(r => r.data),
  });

  const providerId = profileData?.provider?._id;

  const { data, isLoading } = useQuery({
    queryKey: ["provider-bookings", providerId],
    queryFn: () => api.get(`/api/bookings/provider/${providerId}`).then(r => r.data),
    enabled: !!providerId,
  });

  const statusMut = useMutation({
    mutationFn: ({ id, status }) => api.patch(`/api/bookings/${id}/status`, { status }),
    onSuccess: () => { toast.success("স্ট্যাটাস আপডেট হয়েছে"); qc.invalidateQueries(["provider-bookings"]); },
    onError: () => toast.error("আপডেট ব্যর্থ হয়েছে"),
  });

  const cashMut = useMutation({
    mutationFn: (bookingId) => api.post("/api/payments/cash/confirm", { bookingId }),
    onSuccess: () => { toast.success("ক্যাশ পেমেন্ট নিশ্চিত হয়েছে"); qc.invalidateQueries(["provider-bookings"]); },
  });

  const allBookings = data?.bookings || [];
  const bookings = filter === "all" ? allBookings : allBookings.filter(b => b.status === filter);

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-white mb-1">সার্ভিস বুকিং</h1>
        <p className="text-gray-400 font-bangla text-sm">আপনার কাছে আসা বুকিংগুলো পরিচালনা করুন</p>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 flex-wrap mb-6">
        {[["all","সব"],["pending","অপেক্ষমাণ"],["accepted","গৃহীত"],["in_progress","চলমান"],["completed","সম্পন্ন"]].map(([v,l]) => (
          <button key={v} onClick={() => setFilter(v)}
            className={`px-4 py-1.5 rounded-full text-sm font-bangla border transition-all ${
              filter === v ? "bg-brand-600 border-brand-500 text-white" : "glass-card border-white/10 text-gray-400 hover:border-brand-500/40"
            }`}>{l}</button>
        ))}
      </div>

      {isLoading || !providerId ? <LoadingSpinner className="h-48" /> : bookings.length === 0 ? (
        <div className="glass-card p-16 text-center border border-white/10">
          <Calendar size={40} className="text-gray-600 mx-auto mb-3" />
          <p className="text-gray-400 font-bangla">কোনো বুকিং নেই</p>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map(b => (
            <div key={b._id} className="glass-card p-5 border border-white/10 hover:border-brand-500/20 transition-all">
              <div className="flex items-start gap-4 flex-wrap">
                <img src={b.service?.image || "https://placehold.co/80x80/1a1a2e/8b5cf6?text=S"}
                  alt="" className="w-14 h-14 rounded-xl object-cover shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 flex-wrap mb-2">
                    <div>
                      <h3 className="font-semibold text-white">{b.service?.title}</h3>
                      <div className="flex items-center gap-3 mt-1 text-xs text-gray-400 flex-wrap">
                        <span className="flex items-center gap-1 font-bangla">
                          <Calendar size={11} /> {new Date(b.scheduledDate).toLocaleDateString("bn-BD", { day:"numeric", month:"long", year:"numeric" })}
                        </span>
                        <span className="flex items-center gap-1 font-bangla">
                          <MapPin size={11} className="text-brand-500" /> {b.address?.slice(0,40)}{b.address?.length > 40 ? "..." : ""}
                        </span>
                      </div>
                    </div>
                    <span className={`badge text-xs ${STATUS_CONFIG[b.status]?.color}`}>{STATUS_CONFIG[b.status]?.label}</span>
                  </div>

                  {/* Customer info */}
                  <div className="flex items-center gap-3 glass-card p-3 mb-3 border border-white/5">
                    <div className="w-8 h-8 rounded-full bg-brand-600/20 border border-brand-500/30 flex items-center justify-center text-xs font-bold text-brand-400">
                      {b.user?.name?.charAt(0)}
                    </div>
                    <div>
                      <p className="text-white text-sm font-medium">{b.user?.name}</p>
                      {b.user?.phone && (
                        <a href={`tel:${b.user.phone}`} className="flex items-center gap-1 text-brand-400 text-xs hover:text-brand-300 transition-colors">
                          <Phone size={11} /> {b.user.phone}
                        </a>
                      )}
                    </div>
                    <div className="ml-auto text-right">
                      <p className="text-brand-400 font-bold">৳{b.price?.toLocaleString()}</p>
                      <span className={`text-xs font-bangla ${b.paymentStatus === "paid" ? "text-green-400" : "text-yellow-400"}`}>
                        {b.paymentStatus === "paid" ? "পরিশোধিত" : "অপরিশোধিত"}
                      </span>
                    </div>
                  </div>

                  {b.notes && (
                    <p className="text-gray-500 text-xs font-bangla mb-3 italic">📝 {b.notes}</p>
                  )}

                  {/* Action buttons */}
                  <div className="flex gap-2 flex-wrap">
                    {b.status === "pending" && (
                      <button onClick={() => statusMut.mutate({ id: b._id, status: "accepted" })}
                        disabled={statusMut.isPending}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-green-600/20 border border-green-500/30 text-green-400 hover:bg-green-600/30 text-xs font-bangla transition-all disabled:opacity-50">
                        <CheckCircle size={13} /> গ্রহণ করুন
                      </button>
                    )}
                    {b.status === "accepted" && (
                      <button onClick={() => statusMut.mutate({ id: b._id, status: "in_progress" })}
                        disabled={statusMut.isPending}
                        className="px-4 py-2 rounded-lg bg-brand-600/20 border border-brand-500/30 text-brand-400 hover:bg-brand-600/30 text-xs font-bangla transition-all disabled:opacity-50">
                        কাজ শুরু করুন
                      </button>
                    )}
                    {b.status === "in_progress" && (
                      <button onClick={() => statusMut.mutate({ id: b._id, status: "completed" })}
                        disabled={statusMut.isPending}
                        className="px-4 py-2 rounded-lg bg-green-600/20 border border-green-500/30 text-green-400 hover:bg-green-600/30 text-xs font-bangla transition-all disabled:opacity-50">
                        সম্পন্ন করুন
                      </button>
                    )}
                    {b.status === "completed" && b.paymentMethod === "cash" && b.paymentStatus === "unpaid" && (
                      <button onClick={() => cashMut.mutate(b._id)}
                        disabled={cashMut.isPending}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-yellow-600/20 border border-yellow-500/30 text-yellow-400 hover:bg-yellow-600/30 text-xs font-bangla transition-all disabled:opacity-50">
                        💵 ক্যাশ পেমেন্ট নিশ্চিত করুন
                      </button>
                    )}
                    {b.status === "pending" && (
                      <button onClick={() => statusMut.mutate({ id: b._id, status: "cancelled" })}
                        disabled={statusMut.isPending}
                        className="px-4 py-2 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 text-xs font-bangla transition-all disabled:opacity-50">
                        বাতিল করুন
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProviderBookings;

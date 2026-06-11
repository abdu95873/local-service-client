import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Calendar, MapPin } from "lucide-react";
import toast from "react-hot-toast";
import api from "../../../utils/api";
import LoadingSpinner from "../../../components/common/LoadingSpinner";

const STATUS_CONFIG = {
  pending:     { label: "অপেক্ষমাণ",  color: "badge-yellow" },
  accepted:    { label: "গৃহীত",       color: "badge-purple" },
  in_progress: { label: "চলমান",       color: "badge-purple" },
  completed:   { label: "সম্পন্ন",    color: "badge-green"  },
  cancelled:   { label: "বাতিল",       color: "badge-red"    },
};

const AdminBookings = () => {
  const qc = useQueryClient();
  const [filter, setFilter] = useState("");

  const { data, isLoading } = useQuery({
    queryKey: ["admin-bookings", filter],
    queryFn: () => api.get(`/api/bookings/all${filter ? `?status=${filter}` : ""}`).then(r => r.data),
  });

  const statusMut = useMutation({
    mutationFn: ({ id, status }) => api.patch(`/api/bookings/${id}/status`, { status }),
    onSuccess: () => { toast.success("স্ট্যাটাস আপডেট হয়েছে"); qc.invalidateQueries(["admin-bookings"]); },
  });

  const bookings = data?.bookings || [];

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-white mb-1">সব বুকিং</h1>
        <p className="text-gray-400 font-bangla text-sm">{bookings.length}টি বুকিং</p>
      </div>

      <div className="flex gap-2 flex-wrap mb-6">
        {[["","সব"],["pending","অপেক্ষমাণ"],["accepted","গৃহীত"],["in_progress","চলমান"],["completed","সম্পন্ন"],["cancelled","বাতিল"]].map(([v,l]) => (
          <button key={v} onClick={() => setFilter(v)}
            className={`px-4 py-1.5 rounded-full text-sm font-bangla border transition-all ${
              filter === v ? "bg-brand-600 border-brand-500 text-white" : "glass-card border-white/10 text-gray-400 hover:border-brand-500/40"
            }`}>{l}</button>
        ))}
      </div>

      {isLoading ? <LoadingSpinner className="h-48" /> : (
        <div className="space-y-3">
          {bookings.map(b => (
            <div key={b._id} className="glass-card p-4 border border-white/10 flex items-center gap-4 flex-wrap">
              <img src={b.service?.image || "https://placehold.co/60x60/1a1a2e/8b5cf6?text=S"}
                alt="" className="w-12 h-12 rounded-xl object-cover shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-semibold">{b.service?.title}</p>
                <p className="text-gray-400 text-xs font-bangla">{b.user?.name} → {b.provider?.userId?.name || "প্রোভাইডার নেই"}</p>
                <div className="flex gap-3 text-xs text-gray-500 mt-0.5">
                  <span className="flex items-center gap-1 font-bangla"><Calendar size={10} />{new Date(b.scheduledDate).toLocaleDateString("bn-BD")}</span>
                  <span className="flex items-center gap-1 font-bangla"><MapPin size={10} />{b.address?.slice(0,30)}...</span>
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0 flex-wrap">
                <span className="text-brand-400 font-bold text-sm">৳{b.price?.toLocaleString()}</span>
                <span className={`badge text-xs ${STATUS_CONFIG[b.status]?.color}`}>{STATUS_CONFIG[b.status]?.label}</span>
                {b.status !== "completed" && b.status !== "cancelled" && (
                  <select value={b.status}
                    onChange={e => statusMut.mutate({ id: b._id, status: e.target.value })}
                    className="bg-dark-400 border border-white/10 rounded-lg text-xs text-gray-300 px-2 py-1.5 font-bangla">
                    <option value="pending">অপেক্ষমাণ</option>
                    <option value="accepted">গৃহীত</option>
                    <option value="in_progress">চলমান</option>
                    <option value="completed">সম্পন্ন</option>
                    <option value="cancelled">বাতিল</option>
                  </select>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminBookings;

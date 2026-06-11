import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { CheckCircle, XCircle, MapPin, Clock } from "lucide-react";
import toast from "react-hot-toast";
import api from "../../../utils/api";
import LoadingSpinner from "../../../components/common/LoadingSpinner";
import StarRating from "../../../components/common/StarRating";
import { useState } from "react";

const AdminProviders = () => {
  const qc = useQueryClient();
  const [filter, setFilter] = useState("pending");

  const { data, isLoading } = useQuery({
    queryKey: ["admin-providers", filter],
    queryFn: () => api.get(`/api/providers?status=${filter}`).then(r => r.data),
  });

  const statusMut = useMutation({
    mutationFn: ({ id, status, rejectionReason }) => api.patch(`/api/providers/${id}/status`, { status, rejectionReason }),
    onSuccess: (_, vars) => {
      toast.success(vars.status === "approved" ? "প্রোভাইডার অনুমোদিত!" : "প্রোভাইডার প্রত্যাখ্যাত");
      qc.invalidateQueries(["admin-providers"]);
    },
  });

  const providers = data?.providers || [];

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-white mb-1">প্রোভাইডার ম্যানেজমেন্ট</h1>
        <p className="text-gray-400 font-bangla text-sm">প্রোভাইডার আবেদন অনুমোদন করুন</p>
      </div>

      <div className="flex gap-2 mb-6">
        {[["pending","অপেক্ষমাণ"],["approved","অনুমোদিত"],["rejected","প্রত্যাখ্যাত"]].map(([v,l]) => (
          <button key={v} onClick={() => setFilter(v)}
            className={`px-4 py-1.5 rounded-full text-sm font-bangla border transition-all ${
              filter === v ? "bg-brand-600 border-brand-500 text-white" : "glass-card border-white/10 text-gray-400 hover:border-brand-500/40"
            }`}>{l}</button>
        ))}
      </div>

      {isLoading ? <LoadingSpinner className="h-48" /> : providers.length === 0 ? (
        <div className="glass-card p-16 text-center">
          <Clock size={40} className="text-gray-600 mx-auto mb-3" />
          <p className="text-gray-400 font-bangla">কোনো প্রোভাইডার নেই</p>
        </div>
      ) : (
        <div className="space-y-4">
          {providers.map(p => (
            <div key={p._id} className="glass-card p-5 border border-white/10">
              <div className="flex items-start gap-4 flex-wrap">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-brand-600 to-brand-900 flex items-center justify-center text-white text-xl font-bold shrink-0">
                  {p.userId?.name?.charAt(0) || "P"}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <h3 className="font-semibold text-white">{p.userId?.name}</h3>
                    {p.isVerified && <CheckCircle size={15} className="text-brand-400" />}
                    <span className="badge-purple text-xs">{p.category}</span>
                  </div>
                  <div className="flex flex-wrap gap-3 text-xs text-gray-400 mb-2">
                    <span>{p.userId?.email}</span>
                    <span className="flex items-center gap-1 font-bangla"><MapPin size={11} /> {p.location?.district}, {p.location?.upazila}</span>
                    <span className="font-bangla">৳{p.priceRange?.min}–{p.priceRange?.max}</span>
                  </div>
                  {p.bio && <p className="text-gray-400 text-xs font-bangla line-clamp-2 mb-3">{p.bio}</p>}
                  {p.services?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {p.services.slice(0, 4).map(s => <span key={s} className="badge-purple text-xs">{s}</span>)}
                    </div>
                  )}
                  {filter === "pending" && (
                    <div className="flex gap-2 mt-2">
                      <button onClick={() => statusMut.mutate({ id: p._id, status: "approved" })}
                        disabled={statusMut.isPending}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-green-600/20 border border-green-500/30 text-green-400 hover:bg-green-600/30 text-xs font-bangla transition-all disabled:opacity-50">
                        <CheckCircle size={13} /> অনুমোদন করুন
                      </button>
                      <button onClick={() => { const r = prompt("প্রত্যাখ্যানের কারণ লিখুন:"); if(r !== null) statusMut.mutate({ id: p._id, status: "rejected", rejectionReason: r }); }}
                        disabled={statusMut.isPending}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-red-600/20 border border-red-500/30 text-red-400 hover:bg-red-600/30 text-xs font-bangla transition-all disabled:opacity-50">
                        <XCircle size={13} /> প্রত্যাখ্যান করুন
                      </button>
                    </div>
                  )}
                  {filter === "rejected" && p.rejectionReason && (
                    <p className="text-red-400 text-xs font-bangla mt-1">কারণ: {p.rejectionReason}</p>
                  )}
                </div>
                <div className="text-right shrink-0">
                  <StarRating rating={p.rating} size={12} />
                  <p className="text-gray-500 text-xs mt-1 font-bangla">{p.totalReviews} রিভিউ</p>
                  <p className="text-gray-500 text-xs mt-1">{new Date(p.createdAt).toLocaleDateString("bn-BD")}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminProviders;

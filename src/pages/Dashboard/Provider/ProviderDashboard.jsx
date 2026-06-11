import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { ToggleLeft, ToggleRight, Star, MapPin, DollarSign } from "lucide-react";
import toast from "react-hot-toast";
import api from "../../../utils/api";
import { useAuth } from "../../../contexts/AuthContext";
import LoadingSpinner from "../../../components/common/LoadingSpinner";
import StarRating from "../../../components/common/StarRating";

const ProviderDashboard = () => {
  const { user } = useAuth();
  const qc = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ["my-provider-profile"],
    queryFn: () => api.get("/api/providers/me/profile").then(r => r.data),
  });

  const toggleMut = useMutation({
    mutationFn: () => api.patch("/api/providers/me/availability"),
    onSuccess: (d) => {
      toast.success(d.data.isAvailable ? "এখন উপলব্ধ" : "এখন অনুপলব্ধ");
      qc.invalidateQueries(["my-provider-profile"]);
    },
  });

  if (isLoading) return <LoadingSpinner className="h-48" />;

  const p = data?.provider;
  if (!p) return (
    <div className="glass-card p-16 text-center border border-white/10">
      <p className="text-gray-400 font-bangla text-lg mb-4">প্রোভাইডার প্রোফাইল পাওয়া যায়নি</p>
      <a href="/become-provider" className="btn-primary font-bangla">এখনই আবেদন করুন</a>
    </div>
  );

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-white mb-1">প্রোভাইডার ড্যাশবোর্ড</h1>
        <p className="text-gray-400 font-bangla text-sm">আপনার সার্ভিস পরিচালনা করুন</p>
      </div>

      {/* Status banner */}
      {p.status === "pending" && (
        <div className="glass-card p-4 border border-yellow-500/30 bg-yellow-500/5 mb-6">
          <p className="text-yellow-300 font-bangla text-sm">⏳ আপনার আবেদন অ্যাডমিনের অনুমোদনের অপেক্ষায় আছে।</p>
        </div>
      )}
      {p.status === "rejected" && (
        <div className="glass-card p-4 border border-red-500/30 bg-red-500/5 mb-6">
          <p className="text-red-300 font-bangla text-sm">❌ আপনার আবেদন প্রত্যাখ্যাত হয়েছে।{p.rejectionReason && ` কারণ: ${p.rejectionReason}`}</p>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "রেটিং", value: p.rating?.toFixed(1) || "০", icon: Star, color: "text-yellow-400" },
          { label: "মোট রিভিউ", value: p.totalReviews || 0, icon: Star, color: "text-brand-400" },
          { label: "মূল্য থেকে", value: `৳${p.priceRange?.min || 0}`, icon: DollarSign, color: "text-green-400" },
          { label: "মূল্য পর্যন্ত", value: `৳${p.priceRange?.max || 0}`, icon: DollarSign, color: "text-green-400" },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="glass-card p-5 border border-white/10">
            <Icon size={20} className={`${color} mb-2`} />
            <p className="font-display text-2xl font-bold text-white">{value}</p>
            <p className="text-gray-400 text-xs font-bangla mt-1">{label}</p>
          </div>
        ))}
      </div>

      {/* Profile card */}
      <div className="glass-card p-6 border border-white/10 mb-6">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-brand-600 to-brand-900 flex items-center justify-center text-white text-2xl font-bold">
              {p.userId?.name?.charAt(0) || "P"}
            </div>
            <div>
              <h3 className="font-semibold text-white text-lg">{p.userId?.name}</h3>
              <span className="badge-purple text-xs">{p.category}</span>
              <div className="flex items-center gap-1.5 mt-1.5">
                <MapPin size={13} className="text-brand-500" />
                <span className="text-gray-400 text-xs font-bangla">{p.location?.area}, {p.location?.district}</span>
              </div>
              <StarRating rating={p.rating} size={13} />
            </div>
          </div>

          {p.status === "approved" && (
            <button onClick={() => toggleMut.mutate()} disabled={toggleMut.isPending}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl border font-bangla text-sm transition-all ${
                p.isAvailable
                  ? "border-green-500/40 bg-green-500/10 text-green-400 hover:bg-green-500/20"
                  : "border-red-500/40 bg-red-500/10 text-red-400 hover:bg-red-500/20"
              }`}>
              {p.isAvailable ? <><ToggleRight size={18} /> উপলব্ধ</> : <><ToggleLeft size={18} /> অনুপলব্ধ</>}
            </button>
          )}
        </div>

        {p.bio && <p className="text-gray-400 font-bangla text-sm mt-4 leading-relaxed">{p.bio}</p>}

        {p.services?.length > 0 && (
          <div className="mt-4">
            <p className="text-gray-500 text-xs mb-2 font-bangla">সার্ভিস সমূহ:</p>
            <div className="flex flex-wrap gap-2">
              {p.services.map(s => <span key={s} className="badge-purple text-xs">{s}</span>)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProviderDashboard;

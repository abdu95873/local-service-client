import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, MapPin, CheckCircle, Phone, Mail, Star } from "lucide-react";
import api from "../../utils/api";
import StarRating from "../../components/common/StarRating";
import LoadingSpinner from "../../components/common/LoadingSpinner";

const ProviderDetail = () => {
  const { id } = useParams();

  const { data, isLoading } = useQuery({
    queryKey: ["provider", id],
    queryFn: () => api.get(`/api/providers/${id}`).then(r => r.data),
  });

  const { data: reviewData } = useQuery({
    queryKey: ["provider-reviews", id],
    queryFn: () => api.get(`/api/reviews/provider/${id}`).then(r => r.data),
  });

  if (isLoading) return <div className="min-h-screen flex items-center justify-center"><LoadingSpinner size="lg" /></div>;
  if (!data?.provider) return <div className="min-h-screen flex items-center justify-center text-gray-400 font-bangla">প্রোভাইডার পাওয়া যায়নি</div>;

  const p = data.provider;
  const reviews = reviewData?.reviews || [];

  return (
    <div className="min-h-screen bg-dark-500 pt-28 pb-20 px-4">
      <div className="max-w-5xl mx-auto">
        <Link to="/providers" className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors font-bangla text-sm">
          <ArrowLeft size={16} /> সব প্রোভাইডার
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-5">
            <div className="glass-card p-6 text-center">
              <div className="relative inline-block mb-4">
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-brand-600 to-brand-900 flex items-center justify-center text-white text-4xl font-bold mx-auto">
                  {p.userId?.name?.charAt(0) || "P"}
                </div>
                <span className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-dark-400 ${p.isAvailable ? "bg-green-500" : "bg-gray-500"}`} />
              </div>
              <h1 className="font-display text-xl font-bold text-white mb-1">{p.userId?.name}</h1>
              <div className="flex items-center justify-center gap-1.5 mb-3">
                {p.isVerified && <><CheckCircle size={14} className="text-brand-400" /><span className="text-brand-400 text-xs font-bangla">যাচাইকৃত</span></>}
              </div>
              <span className="badge-purple text-sm">{p.category}</span>
              <div className="mt-4 flex items-center justify-center gap-2">
                <StarRating rating={p.rating} />
                <span className="text-gray-400 text-sm">({p.totalReviews} রিভিউ)</span>
              </div>
            </div>

            <div className="glass-card p-5 space-y-3">
              <h3 className="font-semibold text-white text-sm font-bangla mb-3">যোগাযোগ তথ্য</h3>
              {p.userId?.phone && (
                <div className="flex items-center gap-3 text-gray-300 text-sm">
                  <Phone size={15} className="text-brand-500" />
                  <span>{p.userId.phone}</span>
                </div>
              )}
              {p.userId?.email && (
                <div className="flex items-center gap-3 text-gray-300 text-sm">
                  <Mail size={15} className="text-brand-500" />
                  <span className="truncate">{p.userId.email}</span>
                </div>
              )}
              {p.location && (
                <div className="flex items-start gap-3 text-gray-300 text-sm">
                  <MapPin size={15} className="text-brand-500 mt-0.5 shrink-0" />
                  <span className="font-bangla">{p.location.area}, {p.location.upazila}, {p.location.district}</span>
                </div>
              )}
            </div>

            <div className="glass-card p-5">
              <h3 className="font-semibold text-white text-sm font-bangla mb-3">মূল্য পরিসর</h3>
              <p className="text-brand-400 font-bold text-xl">৳{p.priceRange?.min || 0} – ৳{p.priceRange?.max || 0}</p>
              <p className="text-gray-500 text-xs font-bangla mt-1">প্রতি সার্ভিস অনুযায়ী ভিন্ন হতে পারে</p>
            </div>

            <Link to="/services" className="btn-primary w-full text-center font-bangla py-3.5 block">
              সার্ভিস বুক করুন
            </Link>
          </div>

          {/* Main */}
          <div className="lg:col-span-2 space-y-6">
            {p.bio && (
              <div className="glass-card p-6">
                <h3 className="font-semibold text-white mb-3 font-bangla">পরিচিতি</h3>
                <p className="text-gray-300 font-bangla leading-relaxed">{p.bio}</p>
              </div>
            )}

            {p.services?.length > 0 && (
              <div className="glass-card p-6">
                <h3 className="font-semibold text-white mb-4 font-bangla">সার্ভিস তালিকা</h3>
                <div className="flex flex-wrap gap-2">
                  {p.services.map(s => (
                    <span key={s} className="badge-purple text-sm">{s}</span>
                  ))}
                </div>
              </div>
            )}

            {reviews.length > 0 && (
              <div className="glass-card p-6">
                <h3 className="font-semibold text-white mb-5 font-bangla">রিভিউ ({reviews.length})</h3>
                <div className="space-y-4">
                  {reviews.map(r => (
                    <div key={r._id} className="border-b border-white/5 pb-4 last:border-0 last:pb-0">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-9 h-9 rounded-full bg-brand-600/20 border border-brand-500/30 flex items-center justify-center text-sm font-bold text-brand-400">
                          {r.user?.name?.charAt(0)}
                        </div>
                        <div>
                          <p className="text-white text-sm font-medium">{r.user?.name}</p>
                          <StarRating rating={r.rating} size={12} />
                        </div>
                        <span className="ml-auto text-gray-600 text-xs">{new Date(r.createdAt).toLocaleDateString("bn-BD")}</span>
                      </div>
                      {r.comment && <p className="text-gray-400 text-sm font-bangla ml-12">{r.comment}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {reviews.length === 0 && (
              <div className="glass-card p-10 text-center">
                <Star size={32} className="text-gray-600 mx-auto mb-3" />
                <p className="text-gray-400 font-bangla">এখনো কোনো রিভিউ নেই</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProviderDetail;

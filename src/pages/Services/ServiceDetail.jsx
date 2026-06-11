import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Star, MapPin, CheckCircle, Calendar, Wrench } from "lucide-react";
import api from "../../utils/api";
import StarRating from "../../components/common/StarRating";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import { useAuth } from "../../contexts/AuthContext";

const ServiceDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();

  const { data, isLoading } = useQuery({
    queryKey: ["service", id],
    queryFn: () => api.get(`/api/services/${id}`).then(r => r.data),
  });

  const { data: reviewData } = useQuery({
    queryKey: ["service-reviews", id],
    queryFn: () => api.get(`/api/reviews/service/${id}`).then(r => r.data),
  });

  if (isLoading) return <div className="min-h-screen flex items-center justify-center"><LoadingSpinner size="lg" /></div>;
  if (!data?.service) return <div className="min-h-screen flex items-center justify-center text-gray-400 font-bangla">সার্ভিস পাওয়া যায়নি</div>;

  const s = data.service;
  const reviews = reviewData?.reviews || [];

  return (
    <div className="min-h-screen bg-dark-500 pt-28 pb-20 px-4">
      <div className="max-w-5xl mx-auto">
        <Link to="/services" className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors font-bangla text-sm">
          <ArrowLeft size={16} /> সব সার্ভিস
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image */}
            <div className="glass-card overflow-hidden rounded-2xl">
              <img src={s.image || "https://placehold.co/800x400/1a1a2e/8b5cf6?text=Service"}
                alt={s.title} className="w-full h-72 object-cover" />
            </div>

            {/* Info */}
            <div className="glass-card p-6">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  {s.category?.name && <span className="badge-purple text-xs mb-2 inline-block">{s.category.name}</span>}
                  <h1 className="font-display text-2xl md:text-3xl font-bold text-white">{s.title}</h1>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-3xl font-bold text-brand-400">৳{s.price?.toLocaleString()}</p>
                  <div className="flex items-center gap-1.5 justify-end mt-1">
                    <StarRating rating={s.rating} />
                    <span className="text-xs text-gray-500">({s.totalReviews})</span>
                  </div>
                </div>
              </div>
              <p className="text-gray-300 font-bangla leading-relaxed">{s.description}</p>
            </div>

            {/* Provider info */}
            {s.provider && (
              <div className="glass-card p-6">
                <h3 className="font-semibold text-white mb-4 font-bangla">সার্ভিস প্রোভাইডার</h3>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-brand-600 to-brand-900 flex items-center justify-center text-white text-xl font-bold">
                    {s.provider.userId?.name?.charAt(0) || "P"}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-white">{s.provider.userId?.name}</span>
                      {s.provider.isVerified && <CheckCircle size={15} className="text-brand-400" />}
                    </div>
                    <span className="badge-purple text-xs mt-1 inline-block">{s.provider.category}</span>
                    {s.provider.location && (
                      <div className="flex items-center gap-1 text-gray-400 text-xs mt-1">
                        <MapPin size={11} className="text-brand-500" />
                        <span className="font-bangla">{s.provider.location.district}, {s.provider.location.upazila}</span>
                      </div>
                    )}
                  </div>
                  <Link to={`/providers/${s.provider._id}`} className="ml-auto btn-outline text-xs py-2 font-bangla">
                    প্রোফাইল দেখুন
                  </Link>
                </div>
              </div>
            )}

            {/* Reviews */}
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
                      </div>
                      {r.comment && <p className="text-gray-400 text-sm font-bangla ml-12">{r.comment}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar — Booking */}
          <div className="lg:col-span-1">
            <div className="glass-card p-6 sticky top-28">
              <h3 className="font-semibold text-white mb-4 font-bangla">বুকিং করুন</h3>
              <div className="space-y-3 mb-6">
                {[
                  { icon: CheckCircle, text: "যাচাইকৃত প্রোভাইডার" },
                  { icon: Calendar, text: "সময়মতো সার্ভিস" },
                  { icon: Star, text: "সন্তুষ্টির গ্যারান্টি" },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-3 text-gray-300 text-sm font-bangla">
                    <Icon size={16} className="text-brand-400 shrink-0" />
                    {text}
                  </div>
                ))}
              </div>
              <div className="border-t border-white/10 pt-5 mb-5">
                <div className="flex justify-between text-sm font-bangla mb-1">
                  <span className="text-gray-400">সার্ভিস মূল্য</span>
                  <span className="text-white font-semibold">৳{s.price?.toLocaleString()}</span>
                </div>
              </div>
              {user ? (
                <Link to={`/book/${s._id}`} className="btn-primary w-full text-center font-bangla py-3.5 block">
                  এখনই বুক করুন
                </Link>
              ) : (
                <Link to="/login" state={{ from: `/services/${id}` }}
                  className="btn-primary w-full text-center font-bangla py-3.5 block">
                  লগইন করে বুক করুন
                </Link>
              )}
              <p className="text-xs text-gray-500 font-bangla text-center mt-3">
                কোনো অগ্রিম পেমেন্ট নেই
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;

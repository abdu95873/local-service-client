import { Link } from "react-router-dom";
import { MapPin, Star, CheckCircle, ArrowRight } from "lucide-react";
import StarRating from "../common/StarRating";

const ProviderCard = ({ provider }) => {
  const { _id, userId, category, location, rating, totalReviews, isAvailable, isVerified, priceRange } = provider;
  return (
    <Link to={`/providers/${_id}`}
      className="glass-card-hover block p-5 transition-all duration-300">
      <div className="flex items-start gap-4">
        {/* Avatar */}
        <div className="relative shrink-0">
          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-brand-600 to-brand-900 flex items-center justify-center text-white text-xl font-bold">
            {userId?.name?.charAt(0) || "P"}
          </div>
          <span className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-dark-400 ${isAvailable ? "bg-green-500" : "bg-gray-500"}`} />
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold text-white text-base truncate">{userId?.name}</h3>
            {isVerified && <CheckCircle size={15} className="text-brand-400 shrink-0" />}
          </div>
          <span className="badge-purple text-xs mb-2 inline-block">{category}</span>
          <div className="flex items-center gap-1 text-gray-400 text-xs mb-2">
            <MapPin size={11} className="text-brand-500" />
            <span className="font-bangla">{location?.district}, {location?.upazila}</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <StarRating rating={rating} size={12} />
              <span className="text-xs text-gray-500">({totalReviews || 0})</span>
            </div>
            <span className="text-brand-400 text-sm font-semibold">
              ৳{priceRange?.min || 0}–{priceRange?.max || 0}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <span className={`badge ${isAvailable ? "badge-green" : "badge bg-gray-700/30 text-gray-400 border border-gray-600/30"}`}>
          {isAvailable ? "✓ উপলব্ধ" : "অনুপলব্ধ"}
        </span>
        <span className="flex items-center gap-1 text-brand-400 text-xs font-medium">
          বিস্তারিত <ArrowRight size={12} />
        </span>
      </div>
    </Link>
  );
};

export default ProviderCard;

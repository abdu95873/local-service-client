import { Link } from "react-router-dom";
import { Star, ArrowRight } from "lucide-react";
import StarRating from "../common/StarRating";

const ServiceCard = ({ service }) => {
  const { _id, title, description, price, image, category, rating, totalReviews } = service;
  return (
    <Link to={`/services/${_id}`}
      className="service-card glass-card group block overflow-hidden transition-all duration-300 hover:-translate-y-1">
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img src={image || "https://placehold.co/400x200/1a1a2e/8b5cf6?text=Service"}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-400/80 to-transparent" />
        {category?.name && (
          <span className="absolute top-3 left-3 badge-purple text-xs">
            {category.name}
          </span>
        )}
      </div>

      {/* Body */}
      <div className="p-5">
        <h3 className="font-semibold text-white text-lg mb-2 group-hover:text-brand-300 transition-colors line-clamp-1">
          {title}
        </h3>
        <p className="text-gray-400 text-sm font-bangla line-clamp-2 mb-4">{description}</p>

        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-1.5 mb-1">
              <StarRating rating={rating} size={13} />
              <span className="text-xs text-gray-500">({totalReviews || 0})</span>
            </div>
            <p className="text-brand-400 font-bold text-lg">৳{price?.toLocaleString()}</p>
          </div>
          <div className="w-9 h-9 rounded-full bg-brand-600/20 border border-brand-500/30 flex items-center justify-center group-hover:bg-brand-600 group-hover:border-brand-500 transition-all duration-300">
            <ArrowRight size={16} className="text-brand-400 group-hover:text-white" />
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ServiceCard;

import { Star } from "lucide-react";

const StarRating = ({ rating = 0, size = 14 }) => (
  <div className="flex items-center gap-0.5">
    {[1,2,3,4,5].map(i => (
      <Star key={i} size={size}
        className={i <= Math.round(rating) ? "star-filled fill-amber-400" : "star-empty fill-gray-700 text-gray-700"} />
    ))}
  </div>
);

export default StarRating;

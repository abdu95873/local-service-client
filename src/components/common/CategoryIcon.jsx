const isImageUrl = (value) =>
  typeof value === "string" && (value.startsWith("http://") || value.startsWith("https://"));

const CategoryIcon = ({ icon, className = "", imgClassName = "w-5 h-5 rounded-full object-cover" }) => {
  if (!icon) return null;

  if (isImageUrl(icon)) {
    return <img src={icon} alt="" className={`${imgClassName} ${className}`} />;
  }

  return <span className={className}>{icon}</span>;
};

export default CategoryIcon;

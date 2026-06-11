import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, SlidersHorizontal, X } from "lucide-react";
import api from "../../utils/api";
import ServiceCard from "../../components/common/ServiceCard";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import CategoryIcon from "../../components/common/CategoryIcon";

const Services = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [showFilter, setShowFilter] = useState(false);

  const { data: catData } = useQuery({
    queryKey: ["categories"],
    queryFn: () => api.get("/api/categories").then(r => r.data),
  });

  const { data, isLoading } = useQuery({
    queryKey: ["services", search, category, minPrice, maxPrice],
    queryFn: () => {
      const params = new URLSearchParams({ isActive: true });
      if (search) params.append("search", search);
      if (category) params.append("category", category);
      if (minPrice) params.append("minPrice", minPrice);
      if (maxPrice) params.append("maxPrice", maxPrice);
      return api.get(`/api/services?${params}`).then(r => r.data);
    },
    debounce: 300,
  });

  const services = data?.services || [];
  const categories = catData?.categories || [];

  const clearFilters = () => { setSearch(""); setCategory(""); setMinPrice(""); setMaxPrice(""); };
  const hasFilters = search || category || minPrice || maxPrice;

  return (
    <div className="min-h-screen bg-dark-500 pt-28 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <span className="badge-purple px-4 py-1.5 mb-4 inline-block font-bangla text-sm">সব সার্ভিস</span>
          <h1 className="section-title mb-2">আপনার দরকারি সার্ভিস খুঁজুন</h1>
          <p className="text-gray-400 font-bangla">যাচাইকৃত প্রোভাইডারদের সর্বোত্তম সার্ভিস</p>
        </div>

        {/* Search + Filter bar */}
        <div className="flex gap-3 mb-6">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="সার্ভিস খুঁজুন..."
              className="input-field pl-12 h-12 font-bangla" />
          </div>
          <button onClick={() => setShowFilter(!showFilter)}
            className={`glass-card px-4 h-12 flex items-center gap-2 border transition-all duration-200 ${showFilter ? "border-brand-500 text-brand-400" : "border-white/10 text-gray-300 hover:border-brand-500/50"}`}>
            <SlidersHorizontal size={18} />
            <span className="hidden sm:inline font-bangla text-sm">ফিল্টার</span>
          </button>
          {hasFilters && (
            <button onClick={clearFilters}
              className="glass-card px-4 h-12 flex items-center gap-2 border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-all">
              <X size={16} />
            </button>
          )}
        </div>

        {/* Filter panel */}
        {showFilter && (
          <div className="glass-card p-5 mb-6 grid grid-cols-1 sm:grid-cols-3 gap-4 animate-slide-up border border-white/10">
            <div>
              <label className="block text-xs text-gray-400 font-bangla mb-2">ক্যাটাগরি</label>
              <select value={category} onChange={e => setCategory(e.target.value)}
                className="input-field text-sm font-bangla">
                <option value="">সব ক্যাটাগরি</option>
                {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs text-gray-400 font-bangla mb-2">সর্বনিম্ন মূল্য (৳)</label>
              <input type="number" value={minPrice} onChange={e => setMinPrice(e.target.value)}
                placeholder="০" className="input-field text-sm" />
            </div>
            <div>
              <label className="block text-xs text-gray-400 font-bangla mb-2">সর্বোচ্চ মূল্য (৳)</label>
              <input type="number" value={maxPrice} onChange={e => setMaxPrice(e.target.value)}
                placeholder="৫০০০" className="input-field text-sm" />
            </div>
          </div>
        )}

        {/* Category pills */}
        <div className="flex gap-2 flex-wrap mb-8">
          <button onClick={() => setCategory("")}
            className={`px-4 py-1.5 rounded-full text-sm font-bangla border transition-all duration-200 ${!category ? "bg-brand-600 border-brand-500 text-white" : "glass-card border-white/10 text-gray-400 hover:border-brand-500/50"}`}>
            সব
          </button>
          {categories.map(c => (
            <button key={c._id} onClick={() => setCategory(c._id)}
              className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-bangla border transition-all duration-200 ${category === c._id ? "bg-brand-600 border-brand-500 text-white" : "glass-card border-white/10 text-gray-400 hover:border-brand-500/50"}`}>
              {c.icon && <CategoryIcon icon={c.icon} />}
              {c.name}
            </button>
          ))}
        </div>

        {/* Results */}
        {isLoading ? (
          <LoadingSpinner className="h-64" />
        ) : services.length === 0 ? (
          <div className="glass-card p-20 text-center">
            <Search size={48} className="text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400 font-bangla text-lg mb-2">কোনো সার্ভিস পাওয়া যায়নি</p>
            <button onClick={clearFilters} className="text-brand-400 hover:text-brand-300 font-bangla text-sm transition-colors">ফিল্টার সরান</button>
          </div>
        ) : (
          <>
            <p className="text-gray-500 text-sm font-bangla mb-6">{services.length}টি সার্ভিস পাওয়া গেছে</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map(s => <ServiceCard key={s._id} service={s} />)}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Services;

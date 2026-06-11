import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, SlidersHorizontal, X, Users } from "lucide-react";
import api from "../../utils/api";
import ProviderCard from "../../components/common/ProviderCard";
import LoadingSpinner from "../../components/common/LoadingSpinner";

const CATEGORIES = ["Plumber","Electrician","Carpenter","AC Service","Painting","Cleaning"];

const Providers = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [district, setDistrict] = useState("");
  const [available, setAvailable] = useState("");

  const { data: locData } = useQuery({
    queryKey: ["districts"],
    queryFn: () => api.get("/api/locations/districts").then(r => r.data),
  });

  const { data, isLoading } = useQuery({
    queryKey: ["providers", category, district, available],
    queryFn: () => {
      const params = new URLSearchParams({ status: "approved" });
      if (category) params.append("category", category);
      if (district) params.append("district", district);
      if (available) params.append("isAvailable", available);
      return api.get(`/api/providers?${params}`).then(r => r.data);
    },
  });

  const allProviders = data?.providers || [];
  const providers = search
    ? allProviders.filter(p => p.userId?.name?.toLowerCase().includes(search.toLowerCase()) || p.category?.toLowerCase().includes(search.toLowerCase()))
    : allProviders;

  const clearFilters = () => { setSearch(""); setCategory(""); setDistrict(""); setAvailable(""); };
  const hasFilters = search || category || district || available;

  return (
    <div className="min-h-screen bg-dark-500 pt-28 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10">
          <span className="badge-purple px-4 py-1.5 mb-4 inline-block font-bangla text-sm">প্রোভাইডার</span>
          <h1 className="section-title mb-2">বিশ্বস্ত প্রোভাইডার খুঁজুন</h1>
          <p className="text-gray-400 font-bangla">যাচাইকৃত ও অভিজ্ঞ সার্ভিস প্রোভাইডার</p>
        </div>

        {/* Search bar */}
        <div className="flex gap-3 mb-6">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="নাম বা ক্যাটাগরি দিয়ে খুঁজুন..." className="input-field pl-12 h-12 font-bangla" />
          </div>
          {hasFilters && (
            <button onClick={clearFilters}
              className="glass-card px-4 h-12 flex items-center gap-2 border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-all">
              <X size={16} />
            </button>
          )}
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <select value={category} onChange={e => setCategory(e.target.value)} className="input-field font-bangla text-sm">
            <option value="">সব ক্যাটাগরি</option>
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <select value={district} onChange={e => setDistrict(e.target.value)} className="input-field font-bangla text-sm">
            <option value="">সব জেলা</option>
            {(locData?.districts || []).map(d => <option key={d} value={d}>{d}</option>)}
          </select>
          <select value={available} onChange={e => setAvailable(e.target.value)} className="input-field font-bangla text-sm">
            <option value="">সব প্রোভাইডার</option>
            <option value="true">শুধু উপলব্ধ</option>
            <option value="false">শুধু অনুপলব্ধ</option>
          </select>
        </div>

        {isLoading ? (
          <LoadingSpinner className="h-64" />
        ) : providers.length === 0 ? (
          <div className="glass-card p-20 text-center">
            <Users size={48} className="text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400 font-bangla text-lg mb-2">কোনো প্রোভাইডার পাওয়া যায়নি</p>
            <button onClick={clearFilters} className="text-brand-400 hover:text-brand-300 font-bangla text-sm">ফিল্টার সরান</button>
          </div>
        ) : (
          <>
            <p className="text-gray-500 text-sm font-bangla mb-6">{providers.length}জন প্রোভাইডার পাওয়া গেছে</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {providers.map(p => <ProviderCard key={p._id} provider={p} />)}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Providers;

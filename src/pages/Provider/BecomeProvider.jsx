import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { CheckCircle, Wrench } from "lucide-react";
import toast from "react-hot-toast";
import api from "../../utils/api";
import { useQuery } from "@tanstack/react-query";

const CATEGORIES = ["Plumber","Electrician","Carpenter","AC Service","Painting","Cleaning","Gardening","Security","Catering","Other"];

const BecomeProvider = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [services, setServices] = useState([""]);

  const { data: locData } = useQuery({
    queryKey: ["locations"],
    queryFn: () => api.get("/api/locations").then(r => r.data),
  });

  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const selectedDistrict = watch("district");

  const locations = locData?.locations || [];
  const districts = [...new Set(locations.map(l => l.district))];
  const upazilas = [...new Set(locations.filter(l => l.district === selectedDistrict).map(l => l.upazila))];

  const addService = () => setServices([...services, ""]);
  const updateService = (i, val) => { const s = [...services]; s[i] = val; setServices(s); };
  const removeService = (i) => setServices(services.filter((_, idx) => idx !== i));

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await api.post("/api/providers/apply", {
        nid: data.nid,
        bio: data.bio,
        category: data.category,
        services: services.filter(Boolean),
        location: {
          division: data.division || "Dhaka",
          district: data.district,
          upazila: data.upazila,
          area: data.area,
          address: data.address,
        },
        priceRange: { min: Number(data.minPrice), max: Number(data.maxPrice) },
      });
      toast.success("আবেদন সফলভাবে জমা হয়েছে! অ্যাডমিন অনুমোদনের পর সক্রিয় হবে।");
      navigate("/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message || "আবেদন ব্যর্থ হয়েছে");
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-dark-500 pt-28 pb-20 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-600 to-brand-900 flex items-center justify-center mx-auto mb-4 shadow-purple-lg">
            <Wrench size={28} className="text-white" />
          </div>
          <h1 className="font-display text-3xl font-bold text-white mb-2">প্রোভাইডার হিসেবে যোগ দিন</h1>
          <p className="text-gray-400 font-bangla">আপনার দক্ষতাকে আয়ে পরিণত করুন</p>
        </div>

        {/* Benefits */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {["বিনামূল্যে নিবন্ধন","হাজার গ্রাহক","সহজ পেমেন্ট"].map(t => (
            <div key={t} className="glass-card p-4 text-center">
              <CheckCircle size={20} className="text-brand-400 mx-auto mb-2" />
              <p className="text-gray-300 text-xs font-bangla">{t}</p>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="glass-card p-8 space-y-6 border border-white/10">
          {/* Personal */}
          <div>
            <h3 className="font-semibold text-white mb-4 font-bangla text-lg border-b border-white/10 pb-3">ব্যক্তিগত তথ্য</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-300 font-bangla mb-2">NID নম্বর *</label>
                <input placeholder="জাতীয় পরিচয়পত্র নম্বর" className="input-field font-bangla"
                  {...register("nid", { required: "NID নম্বর দিন" })} />
                {errors.nid && <p className="text-red-400 text-xs mt-1 font-bangla">{errors.nid.message}</p>}
              </div>
              <div>
                <label className="block text-sm text-gray-300 font-bangla mb-2">পরিচিতি / বায়ো</label>
                <textarea placeholder="আপনার অভিজ্ঞতা ও দক্ষতা সম্পর্কে লিখুন..." rows={3}
                  className="input-field font-bangla resize-none"
                  {...register("bio")} />
              </div>
            </div>
          </div>

          {/* Service */}
          <div>
            <h3 className="font-semibold text-white mb-4 font-bangla text-lg border-b border-white/10 pb-3">সার্ভিস তথ্য</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-300 font-bangla mb-2">ক্যাটাগরি *</label>
                <select className="input-field font-bangla" {...register("category", { required: "ক্যাটাগরি বেছে নিন" })}>
                  <option value="">ক্যাটাগরি বেছে নিন</option>
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                {errors.category && <p className="text-red-400 text-xs mt-1 font-bangla">{errors.category.message}</p>}
              </div>

              <div>
                <label className="block text-sm text-gray-300 font-bangla mb-2">সার্ভিস তালিকা</label>
                {services.map((s, i) => (
                  <div key={i} className="flex gap-2 mb-2">
                    <input value={s} onChange={e => updateService(i, e.target.value)}
                      placeholder={`সার্ভিস ${i + 1}`} className="input-field flex-1 font-bangla text-sm" />
                    {services.length > 1 && (
                      <button type="button" onClick={() => removeService(i)}
                        className="px-3 glass-card border border-red-500/30 text-red-400 hover:bg-red-500/10 rounded-xl text-sm transition-all">×</button>
                    )}
                  </div>
                ))}
                <button type="button" onClick={addService}
                  className="text-brand-400 hover:text-brand-300 text-sm font-bangla transition-colors">+ আরেকটি যোগ করুন</button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-300 font-bangla mb-2">সর্বনিম্ন মূল্য (৳)</label>
                  <input type="number" placeholder="৩০০" className="input-field"
                    {...register("minPrice", { required: true })} />
                </div>
                <div>
                  <label className="block text-sm text-gray-300 font-bangla mb-2">সর্বোচ্চ মূল্য (৳)</label>
                  <input type="number" placeholder="২০০০" className="input-field"
                    {...register("maxPrice", { required: true })} />
                </div>
              </div>
            </div>
          </div>

          {/* Location */}
          <div>
            <h3 className="font-semibold text-white mb-4 font-bangla text-lg border-b border-white/10 pb-3">অবস্থান তথ্য</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-300 font-bangla mb-2">জেলা *</label>
                  <select className="input-field font-bangla text-sm" {...register("district", { required: "জেলা বেছে নিন" })}>
                    <option value="">জেলা বেছে নিন</option>
                    {districts.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                  {errors.district && <p className="text-red-400 text-xs mt-1 font-bangla">{errors.district.message}</p>}
                </div>
                <div>
                  <label className="block text-sm text-gray-300 font-bangla mb-2">উপজেলা *</label>
                  <select className="input-field font-bangla text-sm" {...register("upazila", { required: "উপজেলা বেছে নিন" })}>
                    <option value="">উপজেলা বেছে নিন</option>
                    {upazilas.map(u => <option key={u} value={u}>{u}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-300 font-bangla mb-2">এলাকা *</label>
                <input placeholder="যেমন: মিরপুর-১০, উত্তরা সেক্টর-৭" className="input-field font-bangla"
                  {...register("area", { required: "এলাকা দিন" })} />
                {errors.area && <p className="text-red-400 text-xs mt-1 font-bangla">{errors.area.message}</p>}
              </div>
              <div>
                <label className="block text-sm text-gray-300 font-bangla mb-2">বিস্তারিত ঠিকানা</label>
                <input placeholder="রোড নম্বর, বাড়ি নম্বর" className="input-field font-bangla"
                  {...register("address")} />
              </div>
            </div>
          </div>

          <button type="submit" disabled={loading}
            className="btn-primary w-full font-bangla text-base py-4 disabled:opacity-60">
            {loading ? "আবেদন জমা হচ্ছে..." : "আবেদন জমা দিন"}
          </button>
          <p className="text-center text-xs text-gray-500 font-bangla">
            আবেদন জমার পর অ্যাডমিন ১-২ কার্যদিবসের মধ্যে যাচাই করবেন
          </p>
        </form>
      </div>
    </div>
  );
};

export default BecomeProvider;

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus, X, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import api from "../../../utils/api";
import LoadingSpinner from "../../../components/common/LoadingSpinner";
import CategoryIcon from "../../../components/common/CategoryIcon";

const AdminCategories = () => {
  const qc = useQueryClient();
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: "", icon: "" });

  const { data, isLoading } = useQuery({
    queryKey: ["categories"],
    queryFn: () => api.get("/api/categories").then(r => r.data),
  });

  const createMut = useMutation({
    mutationFn: (d) => api.post("/api/categories", d),
    onSuccess: () => { toast.success("ক্যাটাগরি তৈরি হয়েছে"); qc.invalidateQueries(["categories"]); setShowModal(false); setForm({ name: "", icon: "" }); },
    onError: (e) => toast.error(e.response?.data?.message || "ব্যর্থ হয়েছে"),
  });

  const deleteMut = useMutation({
    mutationFn: (id) => api.delete(`/api/categories/${id}`),
    onSuccess: () => { toast.success("মুছে গেছে"); qc.invalidateQueries(["categories"]); },
  });

  const categories = data?.categories || [];

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-2xl font-bold text-white mb-1">ক্যাটাগরি ম্যানেজমেন্ট</h1>
          <p className="text-gray-400 font-bangla text-sm">{categories.length}টি ক্যাটাগরি</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary font-bangla flex items-center gap-2 py-2.5">
          <Plus size={18} /> নতুন ক্যাটাগরি
        </button>
      </div>

      {isLoading ? <LoadingSpinner className="h-32" /> : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {categories.map(c => (
            <div key={c._id} className="glass-card p-4 text-center border border-white/10 hover:border-brand-500/30 transition-all group">
              <div className="flex justify-center mb-2">
                <CategoryIcon icon={c.icon || "🔧"} imgClassName="w-12 h-12 rounded-xl object-cover" className="text-3xl" />
              </div>
              <p className="text-white text-sm font-medium mb-3 font-bangla">{c.name}</p>
              <button onClick={() => { if(confirm("মুছে ফেলবেন?")) deleteMut.mutate(c._id) }}
                className="opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-300 transition-all">
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="glass-card p-6 w-full max-w-sm border border-white/10 animate-slide-up">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-semibold text-white font-bangla">নতুন ক্যাটাগরি</h3>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-white"><X size={18} /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-xs text-gray-400 font-bangla mb-1.5">নাম *</label>
                <input value={form.name} onChange={e => setForm({...form, name: e.target.value})}
                  placeholder="যেমন: Plumber" className="input-field text-sm" />
              </div>
              <div>
                <label className="block text-xs text-gray-400 font-bangla mb-1.5">আইকন (ইমোজি)</label>
                <input value={form.icon} onChange={e => setForm({...form, icon: e.target.value})}
                  placeholder="🔧" className="input-field text-2xl text-center" />
              </div>
              <div className="flex gap-3 pt-1">
                <button onClick={() => setShowModal(false)} className="flex-1 btn-ghost border border-white/10 text-sm font-bangla py-2.5">বাতিল</button>
                <button onClick={() => createMut.mutate(form)} disabled={!form.name || createMut.isPending}
                  className="flex-1 btn-primary text-sm font-bangla py-2.5 disabled:opacity-60">তৈরি করুন</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminCategories;

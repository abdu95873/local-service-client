import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus, X, Edit2, ToggleLeft, ToggleRight, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import api from "../../../utils/api";
import LoadingSpinner from "../../../components/common/LoadingSpinner";

const AdminServices = () => {
  const qc = useQueryClient();
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState({ title: "", description: "", price: "", image: "", category: "" });

  const { data: servicesData, isLoading } = useQuery({
    queryKey: ["admin-services"],
    queryFn: () => api.get("/api/services?isActive=").then(r => r.data),
  });

  const { data: catData } = useQuery({
    queryKey: ["categories"],
    queryFn: () => api.get("/api/categories").then(r => r.data),
  });

  const createMut = useMutation({
    mutationFn: (d) => api.post("/api/services", d),
    onSuccess: () => { toast.success("সার্ভিস তৈরি হয়েছে"); qc.invalidateQueries(["admin-services"]); closeModal(); },
    onError: (e) => toast.error(e.response?.data?.message || "ব্যর্থ হয়েছে"),
  });

  const updateMut = useMutation({
    mutationFn: ({ id, ...d }) => api.patch(`/api/services/${id}`, d),
    onSuccess: () => { toast.success("আপডেট হয়েছে"); qc.invalidateQueries(["admin-services"]); closeModal(); },
  });

  const toggleMut = useMutation({
    mutationFn: (id) => api.patch(`/api/services/${id}/status`),
    onSuccess: () => qc.invalidateQueries(["admin-services"]),
  });

  const deleteMut = useMutation({
    mutationFn: (id) => api.delete(`/api/services/${id}`),
    onSuccess: () => { toast.success("সার্ভিস মুছে গেছে"); qc.invalidateQueries(["admin-services"]); },
  });

  const openCreate = () => { setEditItem(null); setForm({ title: "", description: "", price: "", image: "", category: "" }); setShowModal(true); };
  const openEdit = (s) => { setEditItem(s); setForm({ title: s.title, description: s.description, price: s.price, image: s.image, category: s.category?._id || "" }); setShowModal(true); };
  const closeModal = () => { setShowModal(false); setEditItem(null); };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editItem) updateMut.mutate({ id: editItem._id, ...form, price: Number(form.price) });
    else createMut.mutate({ ...form, price: Number(form.price) });
  };

  const services = servicesData?.services || [];
  const categories = catData?.categories || [];

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-2xl font-bold text-white mb-1">সার্ভিস ম্যানেজমেন্ট</h1>
          <p className="text-gray-400 font-bangla text-sm">{services.length}টি সার্ভিস</p>
        </div>
        <button onClick={openCreate} className="btn-primary font-bangla flex items-center gap-2 py-2.5">
          <Plus size={18} /> নতুন সার্ভিস
        </button>
      </div>

      {isLoading ? <LoadingSpinner className="h-48" /> : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map(s => (
            <div key={s._id} className="glass-card border border-white/10 overflow-hidden">
              <div className="relative h-40">
                <img src={s.image || "https://placehold.co/400x160/1a1a2e/8b5cf6?text=S"}
                  alt={s.title} className="w-full h-full object-cover" />
                <div className="absolute top-2 right-2 flex gap-1.5">
                  <span className={`badge text-xs ${s.isActive ? "badge-green" : "badge-red"}`}>{s.isActive ? "সক্রিয়" : "নিষ্ক্রিয়"}</span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-white mb-1 line-clamp-1">{s.title}</h3>
                <p className="text-gray-500 text-xs font-bangla line-clamp-2 mb-3">{s.description}</p>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-brand-400 font-bold">৳{s.price?.toLocaleString()}</span>
                  {s.category?.name && <span className="badge-purple text-xs">{s.category.name}</span>}
                </div>
                <div className="flex gap-2">
                  <button onClick={() => openEdit(s)} className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg border border-white/10 text-gray-300 hover:border-brand-500/40 hover:text-brand-300 text-xs font-bangla transition-all">
                    <Edit2 size={13} /> সম্পাদনা
                  </button>
                  <button onClick={() => toggleMut.mutate(s._id)}
                    className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg border text-xs font-bangla transition-all ${
                      s.isActive ? "border-red-500/30 text-red-400 hover:bg-red-500/10" : "border-green-500/30 text-green-400 hover:bg-green-500/10"
                    }`}>
                    {s.isActive ? <><ToggleLeft size={13} /> বন্ধ</> : <><ToggleRight size={13} /> চালু</>}
                  </button>
                  <button onClick={() => { if(confirm("মুছে ফেলবেন?")) deleteMut.mutate(s._id) }}
                    className="px-3 py-2 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-all">
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="glass-card p-6 w-full max-w-lg border border-white/10 animate-slide-up max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-semibold text-white font-bangla">{editItem ? "সার্ভিস সম্পাদনা" : "নতুন সার্ভিস"}</h3>
              <button onClick={closeModal} className="text-gray-400 hover:text-white"><X size={18} /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs text-gray-400 font-bangla mb-1.5">শিরোনাম *</label>
                <input value={form.title} onChange={e => setForm({...form, title: e.target.value})}
                  placeholder="সার্ভিসের নাম" className="input-field text-sm" required />
              </div>
              <div>
                <label className="block text-xs text-gray-400 font-bangla mb-1.5">বিবরণ *</label>
                <textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})}
                  rows={3} placeholder="বিস্তারিত বিবরণ" className="input-field text-sm font-bangla resize-none" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-400 font-bangla mb-1.5">মূল্য (৳) *</label>
                  <input type="number" value={form.price} onChange={e => setForm({...form, price: e.target.value})}
                    placeholder="500" className="input-field text-sm" required />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 font-bangla mb-1.5">ক্যাটাগরি *</label>
                  <select value={form.category} onChange={e => setForm({...form, category: e.target.value})}
                    className="input-field text-sm font-bangla" required>
                    <option value="">বেছে নিন</option>
                    {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs text-gray-400 font-bangla mb-1.5">ছবির URL *</label>
                <input value={form.image} onChange={e => setForm({...form, image: e.target.value})}
                  placeholder="https://..." className="input-field text-sm" required />
              </div>
              {form.image && <img src={form.image} alt="" className="w-full h-32 object-cover rounded-xl" onError={e => e.target.style.display = "none"} />}
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={closeModal} className="flex-1 btn-ghost border border-white/10 font-bangla text-sm py-3">বাতিল</button>
                <button type="submit" disabled={createMut.isPending || updateMut.isPending}
                  className="flex-1 btn-primary font-bangla text-sm py-3 disabled:opacity-60">
                  {editItem ? "আপডেট করুন" : "তৈরি করুন"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminServices;

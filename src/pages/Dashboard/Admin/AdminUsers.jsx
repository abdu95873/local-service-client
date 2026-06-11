import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Users, ToggleLeft, ToggleRight } from "lucide-react";
import toast from "react-hot-toast";
import api from "../../../utils/api";
import LoadingSpinner from "../../../components/common/LoadingSpinner";

const AdminUsers = () => {
  const qc = useQueryClient();
  const [filter, setFilter] = useState("");

  const { data, isLoading } = useQuery({
    queryKey: ["admin-users", filter],
    queryFn: () => api.get(`/api/admin/users${filter ? `?role=${filter}` : ""}`).then(r => r.data),
  });

  const toggleMut = useMutation({
    mutationFn: (id) => api.patch(`/api/admin/users/${id}/status`),
    onSuccess: () => { toast.success("স্ট্যাটাস পরিবর্তন হয়েছে"); qc.invalidateQueries(["admin-users"]); },
  });

  const roleMut = useMutation({
    mutationFn: ({ id, role }) => api.patch(`/api/admin/users/${id}/role`, { role }),
    onSuccess: () => { toast.success("রোল পরিবর্তন হয়েছে"); qc.invalidateQueries(["admin-users"]); },
  });

  const users = data?.users || [];

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-white mb-1">ইউজার ম্যানেজমেন্ট</h1>
        <p className="text-gray-400 font-bangla text-sm">{users.length}জন ইউজার</p>
      </div>

      <div className="flex gap-2 mb-6">
        {[["","সব"],["user","ইউজার"],["provider","প্রোভাইডার"],["admin","অ্যাডমিন"]].map(([v,l]) => (
          <button key={v} onClick={() => setFilter(v)}
            className={`px-4 py-1.5 rounded-full text-sm font-bangla border transition-all ${
              filter === v ? "bg-brand-600 border-brand-500 text-white" : "glass-card border-white/10 text-gray-400 hover:border-brand-500/40"
            }`}>{l}</button>
        ))}
      </div>

      {isLoading ? <LoadingSpinner className="h-48" /> : (
        <div className="glass-card border border-white/10 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/5">
                  {["নাম","ইমেইল","রোল","স্ট্যাটাস","যোগদান","কার্যক্রম"].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-gray-400 text-xs font-bangla font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u._id} className="border-b border-white/5 hover:bg-white/2 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-600 to-brand-900 flex items-center justify-center text-white text-xs font-bold shrink-0">
                          {u.name?.charAt(0).toUpperCase()}
                        </div>
                        <span className="text-white text-sm">{u.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-400 text-xs">{u.email}</td>
                    <td className="px-4 py-3">
                      <select value={u.role} onChange={e => roleMut.mutate({ id: u._id, role: e.target.value })}
                        className="bg-dark-400 border border-white/10 rounded-lg text-xs text-gray-300 px-2 py-1 font-bangla">
                        <option value="user">ইউজার</option>
                        <option value="provider">প্রোভাইডার</option>
                        <option value="admin">অ্যাডমিন</option>
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`badge text-xs ${u.isActive ? "badge-green" : "badge-red"}`}>
                        {u.isActive ? "সক্রিয়" : "নিষ্ক্রিয়"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-500 text-xs font-bangla">{new Date(u.createdAt).toLocaleDateString("bn-BD")}</td>
                    <td className="px-4 py-3">
                      <button onClick={() => toggleMut.mutate(u._id)}
                        className={`flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg border transition-all font-bangla ${
                          u.isActive ? "border-red-500/30 text-red-400 hover:bg-red-500/10" : "border-green-500/30 text-green-400 hover:bg-green-500/10"
                        }`}>
                        {u.isActive ? <><ToggleLeft size={12} /> বন্ধ</> : <><ToggleRight size={12} /> চালু</>}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {users.length === 0 && (
              <div className="p-16 text-center">
                <Users size={40} className="text-gray-600 mx-auto mb-3" />
                <p className="text-gray-400 font-bangla">কোনো ইউজার নেই</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminUsers;

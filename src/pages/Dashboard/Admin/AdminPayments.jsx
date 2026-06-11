import { useQuery } from "@tanstack/react-query";
import { CreditCard } from "lucide-react";
import api from "../../../utils/api";
import LoadingSpinner from "../../../components/common/LoadingSpinner";

const AdminPayments = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["admin-payments"],
    queryFn: () => api.get("/api/payments/all").then(r => r.data),
  });

  const payments = data?.payments || [];
  const total = payments.filter(p => p.status === "completed").reduce((s, p) => s + p.amount, 0);

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-white mb-1">পেমেন্ট ম্যানেজমেন্ট</h1>
        <p className="text-gray-400 font-bangla text-sm">মোট আয়: <span className="text-brand-400 font-bold">৳{total.toLocaleString()}</span></p>
      </div>

      {isLoading ? <LoadingSpinner className="h-48" /> : (
        <div className="glass-card border border-white/10 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/5">
                  {["ইউজার","পরিমাণ","পদ্ধতি","স্ট্যাটাস","তারিখ","Transaction ID"].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-gray-400 text-xs font-bangla font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {payments.map(p => (
                  <tr key={p._id} className="border-b border-white/5 hover:bg-white/2 transition-colors">
                    <td className="px-4 py-3 text-gray-300 text-xs">{p.user?.name}</td>
                    <td className="px-4 py-3 text-brand-400 font-bold">৳{p.amount?.toLocaleString()}</td>
                    <td className="px-4 py-3">
                      <span className={`badge text-xs ${p.method === "bkash" ? "badge-purple" : "badge-yellow"}`}>{p.method === "bkash" ? "bKash" : "ক্যাশ"}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`badge text-xs ${p.status === "completed" ? "badge-green" : p.status === "failed" ? "badge-red" : "badge-yellow"}`}>
                        {p.status === "completed" ? "সফল" : p.status === "failed" ? "ব্যর্থ" : "অপেক্ষমাণ"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-400 text-xs font-bangla">{new Date(p.createdAt).toLocaleDateString("bn-BD")}</td>
                    <td className="px-4 py-3 text-gray-500 text-xs font-mono">{p.bkashTrxID || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {payments.length === 0 && (
              <div className="p-16 text-center">
                <CreditCard size={40} className="text-gray-600 mx-auto mb-3" />
                <p className="text-gray-400 font-bangla">কোনো পেমেন্ট নেই</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPayments;

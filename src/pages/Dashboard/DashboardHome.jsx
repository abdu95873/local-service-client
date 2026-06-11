import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { CalendarCheck, Clock, CheckCircle, XCircle, ArrowRight, Wrench } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import api from "../../utils/api";
import LoadingSpinner from "../../components/common/LoadingSpinner";

const STATUS_CONFIG = {
  pending:     { label: "অপেক্ষমাণ",  color: "badge-yellow" },
  accepted:    { label: "গৃহীত",       color: "badge-purple" },
  in_progress: { label: "চলমান",       color: "badge-purple" },
  completed:   { label: "সম্পন্ন",    color: "badge-green"  },
  cancelled:   { label: "বাতিল",       color: "badge-red"    },
};

const DashboardHome = () => {
  const { user, isAdmin } = useAuth();

  const { data: bookingsData, isLoading } = useQuery({
    queryKey: ["my-bookings"],
    queryFn: () => api.get("/api/bookings/my").then(r => r.data),
    enabled: !isAdmin,
  });

  const { data: statsData } = useQuery({
    queryKey: ["admin-stats"],
    queryFn: () => api.get("/api/admin/stats").then(r => r.data),
    enabled: isAdmin,
  });

  const bookings = bookingsData?.bookings || [];
  const stats = statsData?.stats;

  return (
    <div>
      {/* Greeting */}
      <div className="mb-8">
        <h1 className="font-display text-2xl md:text-3xl font-bold text-white mb-1">
          স্বাগতম, <span className="gradient-text">{user?.name?.split(" ")[0]}</span>!
        </h1>
        <p className="text-gray-400 font-bangla">আজকের তারিখ: {new Date().toLocaleDateString("bn-BD", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}</p>
      </div>

      {/* Admin stats */}
      {isAdmin && stats && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: "মোট ইউজার", value: stats.totalUsers, icon: "👤", color: "from-blue-600 to-blue-900" },
            { label: "প্রোভাইডার", value: stats.totalProviders, icon: "🔧", color: "from-brand-600 to-brand-900" },
            { label: "মোট বুকিং", value: stats.totalBookings, icon: "📅", color: "from-green-600 to-green-900" },
            { label: "মোট আয়", value: `৳${(stats.totalRevenue || 0).toLocaleString()}`, icon: "💰", color: "from-yellow-600 to-yellow-900" },
          ].map(({ label, value, icon, color }) => (
            <div key={label} className="glass-card p-5 border border-white/10">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center text-xl mb-3`}>{icon}</div>
              <p className="font-display text-2xl font-bold text-white">{value}</p>
              <p className="text-gray-400 text-sm font-bangla mt-1">{label}</p>
            </div>
          ))}
        </div>
      )}

      {/* Pending providers alert (admin) */}
      {isAdmin && stats?.pendingProviders > 0 && (
        <div className="glass-card p-4 border border-yellow-500/30 bg-yellow-500/5 mb-6 flex items-center justify-between">
          <p className="text-yellow-300 font-bangla text-sm">
            ⚠️ {stats.pendingProviders}জন প্রোভাইডার অনুমোদনের অপেক্ষায়
          </p>
          <Link to="/dashboard/admin/providers" className="text-yellow-400 hover:text-yellow-300 text-xs flex items-center gap-1 font-bangla">
            দেখুন <ArrowRight size={13} />
          </Link>
        </div>
      )}

      {/* User quick stats */}
      {!isAdmin && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: "মোট বুকিং", value: bookings.length, icon: CalendarCheck, color: "text-brand-400" },
            { label: "অপেক্ষমাণ", value: bookings.filter(b => b.status === "pending").length, icon: Clock, color: "text-yellow-400" },
            { label: "সম্পন্ন", value: bookings.filter(b => b.status === "completed").length, icon: CheckCircle, color: "text-green-400" },
            { label: "বাতিল", value: bookings.filter(b => b.status === "cancelled").length, icon: XCircle, color: "text-red-400" },
          ].map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="glass-card p-5 border border-white/10">
              <Icon size={22} className={`${color} mb-3`} />
              <p className="font-display text-3xl font-bold text-white">{value}</p>
              <p className="text-gray-400 text-xs font-bangla mt-1">{label}</p>
            </div>
          ))}
        </div>
      )}

      {/* Recent bookings */}
      {!isAdmin && (
        <div className="glass-card border border-white/10">
          <div className="flex items-center justify-between p-5 border-b border-white/5">
            <h2 className="font-semibold text-white font-bangla">সাম্প্রতিক বুকিং</h2>
            <Link to="/dashboard/bookings" className="text-brand-400 hover:text-brand-300 text-xs flex items-center gap-1 font-bangla transition-colors">
              সব দেখুন <ArrowRight size={13} />
            </Link>
          </div>

          {isLoading ? (
            <LoadingSpinner className="h-32" />
          ) : bookings.length === 0 ? (
            <div className="p-12 text-center">
              <Wrench size={36} className="text-gray-600 mx-auto mb-3" />
              <p className="text-gray-400 font-bangla mb-4">এখনো কোনো বুকিং নেই</p>
              <Link to="/services" className="btn-primary font-bangla py-2.5 text-sm">সার্ভিস বুক করুন</Link>
            </div>
          ) : (
            <div className="divide-y divide-white/5">
              {bookings.slice(0, 5).map(b => (
                <div key={b._id} className="flex items-center gap-4 p-4 hover:bg-white/3 transition-colors">
                  <img src={b.service?.image || "https://placehold.co/60x60/1a1a2e/8b5cf6?text=S"}
                    alt="" className="w-12 h-12 rounded-xl object-cover shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-medium truncate">{b.service?.title}</p>
                    <p className="text-gray-500 text-xs font-bangla mt-0.5">{new Date(b.scheduledDate).toLocaleDateString("bn-BD")}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className={`badge text-xs ${STATUS_CONFIG[b.status]?.color}`}>{STATUS_CONFIG[b.status]?.label}</span>
                    <p className="text-brand-400 text-sm font-semibold mt-1">৳{b.price?.toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Admin quick links */}
      {isAdmin && (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[
            { to: "/dashboard/admin/services", label: "সার্ভিস যোগ করুন", icon: "🔧" },
            { to: "/dashboard/admin/providers", label: "প্রোভাইডার অনুমোদন", icon: "✅" },
            { to: "/dashboard/admin/bookings", label: "বুকিং দেখুন", icon: "📅" },
            { to: "/dashboard/admin/payments", label: "পেমেন্ট দেখুন", icon: "💳" },
            { to: "/dashboard/admin/users", label: "ইউজার ম্যানেজ", icon: "👥" },
            { to: "/dashboard/admin/categories", label: "ক্যাটাগরি ম্যানেজ", icon: "🏷️" },
          ].map(({ to, label, icon }) => (
            <Link key={to} to={to} className="glass-card-hover p-5 flex items-center gap-4">
              <span className="text-3xl">{icon}</span>
              <span className="text-gray-300 text-sm font-bangla font-medium">{label}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default DashboardHome;

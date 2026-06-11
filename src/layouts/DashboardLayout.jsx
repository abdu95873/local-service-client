import { useState } from "react";
import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, CalendarCheck, User, LogOut, Menu, X,
  Wrench, Users, CreditCard, ShieldCheck, Tag, ChevronRight,
  ToggleLeft, BookOpen
} from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import toast from "react-hot-toast";

const NavItem = ({ to, icon: Icon, label, onClick }) => {
  const loc = useLocation();
  const active = loc.pathname === to;
  if (onClick) return (
    <button onClick={onClick}
      className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-red-400 hover:bg-red-500/10 transition-all duration-200 text-sm font-bangla">
      <Icon size={17} /> {label}
    </button>
  );
  return (
    <Link to={to}
      className={`flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-200 text-sm font-bangla ${
        active ? "bg-brand-600/20 border border-brand-500/40 text-brand-300" : "text-gray-400 hover:text-white hover:bg-white/5"
      }`}>
      <Icon size={17} className={active ? "text-brand-400" : ""} /> {label}
      {active && <ChevronRight size={14} className="ml-auto text-brand-500" />}
    </Link>
  );
};

const DashboardLayout = () => {
  const { user, logout, isAdmin, isProvider } = useAuth();
  const [sideOpen, setSideOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    toast.success("লগআউট সফল হয়েছে");
    navigate("/");
  };

  const userLinks = [
    { to: "/dashboard", icon: LayoutDashboard, label: "ড্যাশবোর্ড" },
    { to: "/dashboard/bookings", icon: CalendarCheck, label: "আমার বুকিং" },
    { to: "/dashboard/profile", icon: User, label: "প্রোফাইল" },
  ];

  const providerLinks = [
    { to: "/dashboard/provider", icon: ToggleLeft, label: "প্রোভাইডার ড্যাশবোর্ড" },
    { to: "/dashboard/provider/bookings", icon: BookOpen, label: "সার্ভিস বুকিং" },
  ];

  const adminLinks = [
    { to: "/dashboard/admin/services", icon: Wrench, label: "সার্ভিস ম্যানেজ" },
    { to: "/dashboard/admin/providers", icon: ShieldCheck, label: "প্রোভাইডার ম্যানেজ" },
    { to: "/dashboard/admin/bookings", icon: CalendarCheck, label: "সব বুকিং" },
    { to: "/dashboard/admin/payments", icon: CreditCard, label: "পেমেন্ট" },
    { to: "/dashboard/admin/users", icon: Users, label: "ইউজার ম্যানেজ" },
    { to: "/dashboard/admin/categories", icon: Tag, label: "ক্যাটাগরি" },
  ];

  const Sidebar = () => (
    <div className="h-full flex flex-col">
      {/* Logo */}
      <Link to="/" className="flex items-center gap-3 p-6 border-b border-white/5">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-600 to-brand-900 flex items-center justify-center">
          <Wrench size={18} className="text-white" />
        </div>
        <span className="font-display font-bold text-white">Local <span className="gradient-text">Service</span></span>
      </Link>

      {/* User info */}
      <div className="p-4 mx-3 mt-3 glass-card border border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white font-bold text-sm">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="text-white text-sm font-semibold truncate">{user?.name}</p>
            <p className="text-gray-500 text-xs capitalize font-bangla">{user?.role === "admin" ? "অ্যাডমিন" : user?.role === "provider" ? "প্রোভাইডার" : "ইউজার"}</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        <p className="text-gray-600 text-xs uppercase tracking-wider px-4 mb-2 font-semibold">মেনু</p>
        {userLinks.map(l => <NavItem key={l.to} {...l} />)}

        {isProvider && (
          <>
            <p className="text-gray-600 text-xs uppercase tracking-wider px-4 mt-4 mb-2 font-semibold">প্রোভাইডার</p>
            {providerLinks.map(l => <NavItem key={l.to} {...l} />)}
          </>
        )}

        {isAdmin && (
          <>
            <p className="text-gray-600 text-xs uppercase tracking-wider px-4 mt-4 mb-2 font-semibold">অ্যাডমিন</p>
            {adminLinks.map(l => <NavItem key={l.to} {...l} />)}
          </>
        )}
      </nav>

      {/* Logout */}
      <div className="p-3 border-t border-white/5">
        <NavItem icon={LogOut} label="লগআউট" onClick={handleLogout} />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-dark-500 flex">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-64 shrink-0 bg-dark-400 border-r border-white/5 fixed top-0 left-0 h-full z-40">
        <Sidebar />
      </aside>

      {/* Mobile sidebar overlay */}
      {sideOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSideOpen(false)} />
          <aside className="relative w-72 bg-dark-400 border-r border-white/5 h-full overflow-y-auto z-10">
            <button onClick={() => setSideOpen(false)} className="absolute top-4 right-4 text-gray-400 hover:text-white glass-card p-1.5">
              <X size={18} />
            </button>
            <Sidebar />
          </aside>
        </div>
      )}

      {/* Main */}
      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
        {/* Mobile top bar */}
        <header className="lg:hidden flex items-center gap-4 px-4 py-4 bg-dark-400 border-b border-white/5">
          <button onClick={() => setSideOpen(true)} className="glass-card p-2.5">
            <Menu size={20} />
          </button>
          <Link to="/" className="flex items-center gap-2">
            <Wrench size={18} className="text-brand-400" />
            <span className="font-display font-bold text-white text-sm">Local <span className="gradient-text">Service</span></span>
          </Link>
        </header>

        <main className="flex-1 p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;

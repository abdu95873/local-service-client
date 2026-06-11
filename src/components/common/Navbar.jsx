import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, ChevronDown, LogOut, User, LayoutDashboard, Wrench } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import toast from "react-hot-toast";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); setDropOpen(false); }, [location]);

  const handleLogout = async () => {
    await logout();
    toast.success("সফলভাবে লগআউট হয়েছে");
    navigate("/");
  };

  const navLinks = [
    { to: "/services", label: "সার্ভিস" },
    { to: "/providers", label: "প্রোভাইডার" },
    { to: "/become-provider", label: "প্রোভাইডার হন" },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? "bg-dark-400/95 backdrop-blur-xl border-b border-white/5 shadow-[0_4px_30px_rgba(0,0,0,0.5)]" : "bg-transparent"
    }`}>
      <nav className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between h-20">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-600 to-brand-800 flex items-center justify-center shadow-purple-sm group-hover:shadow-purple-lg transition-all duration-300">
            <Wrench size={20} className="text-white" />
          </div>
          <div>
            <span className="font-display text-xl font-bold gradient-text">Local</span>
            <span className="font-display text-xl font-bold text-white"> Service</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <Link key={l.to} to={l.to}
              className={`font-bangla font-medium text-sm transition-colors duration-200 ${
                location.pathname === l.to ? "text-brand-400" : "text-gray-300 hover:text-white"
              }`}>
              {l.label}
            </Link>
          ))}
        </div>

        {/* Right */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <div className="relative">
              <button onClick={() => setDropOpen(!dropOpen)}
                className="flex items-center gap-2 glass-card px-3 py-2 hover:border-brand-500/50 transition-all duration-200">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white text-sm font-bold">
                  {user.name?.charAt(0).toUpperCase()}
                </div>
                <span className="text-sm text-gray-300 font-medium max-w-[100px] truncate">{user.name}</span>
                <ChevronDown size={14} className={`text-gray-400 transition-transform ${dropOpen ? "rotate-180" : ""}`} />
              </button>
              {dropOpen && (
                <div className="absolute right-0 mt-2 w-52 glass-card border border-white/10 shadow-card py-2 animate-slide-up">
                  <Link to="/dashboard" className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-colors">
                    <LayoutDashboard size={16} className="text-brand-400" /> ড্যাশবোর্ড
                  </Link>
                  <Link to="/dashboard/profile" className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-colors">
                    <User size={16} className="text-brand-400" /> প্রোফাইল
                  </Link>
                  <div className="border-t border-white/5 my-1" />
                  <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/5 transition-colors">
                    <LogOut size={16} /> লগআউট
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/login" className="btn-ghost text-sm font-bangla">লগইন</Link>
              <Link to="/register" className="btn-primary text-sm font-bangla py-2.5 px-5">
                নিবন্ধন করুন
              </Link>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden glass-card p-2.5">
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-dark-400/98 backdrop-blur-xl border-t border-white/5 px-4 py-6 space-y-4 animate-slide-up">
          {navLinks.map((l) => (
            <Link key={l.to} to={l.to} className="block font-bangla text-gray-300 hover:text-white py-2 border-b border-white/5">
              {l.label}
            </Link>
          ))}
          <div className="pt-2 flex flex-col gap-3">
            {user ? (
              <>
                <Link to="/dashboard" className="btn-outline text-center font-bangla">ড্যাশবোর্ড</Link>
                <button onClick={handleLogout} className="btn-ghost text-red-400 text-center font-bangla">লগআউট</button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-outline text-center font-bangla">লগইন</Link>
                <Link to="/register" className="btn-primary text-center font-bangla">নিবন্ধন করুন</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;

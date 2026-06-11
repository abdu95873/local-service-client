import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, KeyRound, Wrench, ArrowLeft } from "lucide-react";
import toast from "react-hot-toast";
import api from "../../utils/api";

const STEPS = ["email", "otp", "reset"];

const ForgotPassword = () => {
  const [step, setStep] = useState(0);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleEmail = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/api/auth/forgot-password", { email });
      toast.success("OTP পাঠানো হয়েছে আপনার ইমেইলে");
      setStep(1);
    } catch (err) {
      toast.error(err.response?.data?.message || "ব্যর্থ হয়েছে");
    } finally { setLoading(false); }
  };

  const handleOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/api/auth/verify-otp", { email, otp });
      toast.success("OTP সঠিক আছে");
      setStep(2);
    } catch (err) {
      toast.error(err.response?.data?.message || "OTP সঠিক নয়");
    } finally { setLoading(false); }
  };

  const handleReset = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/api/auth/reset-password", { email, otp, newPassword: password });
      toast.success("পাসওয়ার্ড পরিবর্তন সফল হয়েছে!");
      navigate("/login");
    } catch (err) {
      toast.error(err.response?.data?.message || "ব্যর্থ হয়েছে");
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-hero-gradient flex items-center justify-center px-4 pt-20">
      <div className="absolute inset-0 bg-purple-glow opacity-20" />
      <div className="relative z-10 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-600 to-brand-900 flex items-center justify-center mx-auto mb-4 shadow-purple-lg">
            {step === 0 ? <Mail size={28} className="text-white" /> : step === 1 ? <KeyRound size={28} className="text-white" /> : <Lock size={28} className="text-white" />}
          </div>
          <h1 className="font-display text-3xl font-bold text-white">
            {step === 0 ? "পাসওয়ার্ড ভুলে গেছেন?" : step === 1 ? "OTP যাচাই করুন" : "নতুন পাসওয়ার্ড"}
          </h1>
          <p className="text-gray-400 font-bangla mt-1 text-sm">
            {step === 0 ? "আপনার ইমেইল দিন, OTP পাঠানো হবে" : step === 1 ? `${email} -এ পাঠানো OTP দিন` : "নতুন পাসওয়ার্ড সেট করুন"}
          </p>
        </div>

        {/* Progress */}
        <div className="flex items-center gap-2 mb-8">
          {["ইমেইল", "OTP", "পাসওয়ার্ড"].map((s, i) => (
            <div key={s} className="flex-1 flex items-center gap-2">
              <div className={`w-full h-1.5 rounded-full transition-all duration-500 ${i <= step ? "bg-brand-500" : "bg-white/10"}`} />
            </div>
          ))}
        </div>

        <div className="glass-card p-8 border border-white/10">
          {step === 0 && (
            <form onSubmit={handleEmail} className="space-y-5">
              <div>
                <label className="block text-sm text-gray-300 font-bangla mb-2">ইমেইল ঠিকানা</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                    placeholder="example@email.com" className="input-field pl-11" required />
                </div>
              </div>
              <button type="submit" disabled={loading} className="btn-primary w-full font-bangla py-3.5 disabled:opacity-60">
                {loading ? "পাঠানো হচ্ছে..." : "OTP পাঠান"}
              </button>
            </form>
          )}

          {step === 1 && (
            <form onSubmit={handleOtp} className="space-y-5">
              <div>
                <label className="block text-sm text-gray-300 font-bangla mb-2">৬ সংখ্যার OTP</label>
                <input value={otp} onChange={e => setOtp(e.target.value)}
                  placeholder="123456" maxLength={6}
                  className="input-field text-center text-2xl tracking-[0.5em] font-bold" required />
              </div>
              <button type="submit" disabled={loading} className="btn-primary w-full font-bangla py-3.5 disabled:opacity-60">
                {loading ? "যাচাই হচ্ছে..." : "যাচাই করুন"}
              </button>
              <button type="button" onClick={() => setStep(0)} className="w-full btn-ghost text-sm font-bangla flex items-center justify-center gap-2">
                <ArrowLeft size={14} /> ইমেইল পরিবর্তন করুন
              </button>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={handleReset} className="space-y-5">
              <div>
                <label className="block text-sm text-gray-300 font-bangla mb-2">নতুন পাসওয়ার্ড</label>
                <div className="relative">
                  <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                  <input type="password" value={password} onChange={e => setPassword(e.target.value)}
                    placeholder="কমপক্ষে ৬ অক্ষর" className="input-field pl-11" minLength={6} required />
                </div>
              </div>
              <button type="submit" disabled={loading} className="btn-primary w-full font-bangla py-3.5 disabled:opacity-60">
                {loading ? "পরিবর্তন হচ্ছে..." : "পাসওয়ার্ড পরিবর্তন করুন"}
              </button>
            </form>
          )}

          <p className="text-center text-gray-400 text-sm font-bangla mt-6">
            <Link to="/login" className="text-brand-400 hover:text-brand-300 flex items-center justify-center gap-1.5 transition-colors">
              <ArrowLeft size={14} /> লগইনে ফিরুন
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;

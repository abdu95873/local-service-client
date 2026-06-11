import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { Eye, EyeOff, Mail, Lock, User, Phone, Wrench } from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "../../contexts/AuthContext";

const Register = () => {
  const { register: registerUser, googleLogin } = useAuth();
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [gLoading, setGLoading] = useState(false);
  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors }, watch } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await registerUser(data);
      toast.success("নিবন্ধন সফল হয়েছে!");
      navigate("/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message || "নিবন্ধন ব্যর্থ হয়েছে");
    } finally { setLoading(false); }
  };

  const handleGoogle = async () => {
    setGLoading(true);
    try {
      await googleLogin();
      toast.success("সফলভাবে লগইন হয়েছে!");
      navigate("/dashboard");
    } catch {
      toast.error("Google লগইন ব্যর্থ হয়েছে");
    } finally { setGLoading(false); }
  };

  return (
    <div className="min-h-screen bg-hero-gradient flex items-center justify-center px-4 pt-24 pb-12">
      <div className="absolute inset-0 bg-purple-glow opacity-20" />
      <div className="relative z-10 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-600 to-brand-900 flex items-center justify-center mx-auto mb-4 shadow-purple-lg">
            <Wrench size={28} className="text-white" />
          </div>
          <h1 className="font-display text-3xl font-bold text-white">অ্যাকাউন্ট তৈরি করুন</h1>
          <p className="text-gray-400 font-bangla mt-1">বিনামূল্যে নিবন্ধন করুন</p>
        </div>

        <div className="glass-card p-8 border border-white/10">
          <button onClick={handleGoogle} disabled={gLoading}
            className="w-full flex items-center justify-center gap-3 glass-card border border-white/15 hover:border-brand-500/50 py-3 rounded-xl mb-6 transition-all duration-300 hover:bg-white/10 disabled:opacity-60">
            <svg width="20" height="20" viewBox="0 0 48 48">
              <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.2l6.7-6.7C35.8 2.5 30.2 0 24 0 14.8 0 7 5.4 3 13.3l7.8 6.1C12.8 13.4 17.9 9.5 24 9.5z"/>
              <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17z"/>
              <path fill="#FBBC05" d="M10.8 28.6A14.5 14.5 0 0 1 9.5 24c0-1.6.3-3.2.7-4.6L2.4 13.3A23.9 23.9 0 0 0 0 24c0 3.8.9 7.4 2.4 10.7l8.4-6.1z"/>
              <path fill="#34A853" d="M24 48c6.2 0 11.4-2 15.2-5.5l-7.5-5.8c-2 1.4-4.6 2.2-7.7 2.2-6.1 0-11.2-3.9-13.1-9.3l-7.8 6.1C7 42.6 14.8 48 24 48z"/>
            </svg>
            <span className="text-gray-300 font-bangla font-medium">
              {gLoading ? "লোড হচ্ছে..." : "Google দিয়ে নিবন্ধন করুন"}
            </span>
          </button>

          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-px bg-white/10" />
            <span className="text-gray-500 text-sm font-bangla">অথবা</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-300 font-bangla mb-2">পুরো নাম</label>
              <div className="relative">
                <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                <input placeholder="আপনার নাম লিখুন" className="input-field pl-11"
                  {...register("name", { required: "নাম দিন", minLength: { value: 2, message: "নাম কমপক্ষে ২ অক্ষর হতে হবে" } })} />
              </div>
              {errors.name && <p className="text-red-400 text-xs mt-1 font-bangla">{errors.name.message}</p>}
            </div>

            <div>
              <label className="block text-sm text-gray-300 font-bangla mb-2">ইমেইল</label>
              <div className="relative">
                <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                <input type="email" placeholder="example@email.com" className="input-field pl-11"
                  {...register("email", { required: "ইমেইল দিন", pattern: { value: /\S+@\S+\.\S+/, message: "সঠিক ইমেইল দিন" } })} />
              </div>
              {errors.email && <p className="text-red-400 text-xs mt-1 font-bangla">{errors.email.message}</p>}
            </div>

            <div>
              <label className="block text-sm text-gray-300 font-bangla mb-2">ফোন নম্বর <span className="text-gray-500">(ঐচ্ছিক)</span></label>
              <div className="relative">
                <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                <input type="tel" placeholder="01XXXXXXXXX" className="input-field pl-11"
                  {...register("phone")} />
              </div>
            </div>

            <div>
              <label className="block text-sm text-gray-300 font-bangla mb-2">পাসওয়ার্ড</label>
              <div className="relative">
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                <input type={showPass ? "text" : "password"} placeholder="কমপক্ষে ৬ অক্ষর" className="input-field pl-11 pr-11"
                  {...register("password", { required: "পাসওয়ার্ড দিন", minLength: { value: 6, message: "পাসওয়ার্ড কমপক্ষে ৬ অক্ষর হতে হবে" } })} />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300">
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && <p className="text-red-400 text-xs mt-1 font-bangla">{errors.password.message}</p>}
            </div>

            <button type="submit" disabled={loading}
              className="btn-primary w-full font-bangla text-base py-3.5 disabled:opacity-60 mt-2">
              {loading ? "নিবন্ধন হচ্ছে..." : "নিবন্ধন করুন"}
            </button>
          </form>

          <p className="text-center text-gray-400 text-sm font-bangla mt-6">
            ইতিমধ্যে অ্যাকাউন্ট আছে?{" "}
            <Link to="/login" className="text-brand-400 hover:text-brand-300 font-medium transition-colors">লগইন করুন</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;

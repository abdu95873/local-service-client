import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { User, Mail, Phone, Camera } from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "../../contexts/AuthContext";
import api from "../../utils/api";

const Profile = () => {
  const { user } = useAuth();
  const qc = useQueryClient();

  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: { name: user?.name, phone: user?.phone || "", photo: user?.photo || "" },
  });

  const mut = useMutation({
    mutationFn: (data) => api.patch("/api/auth/profile", data).then(r => r.data),
    onSuccess: (data) => {
      localStorage.setItem("ls_user", JSON.stringify(data.user));
      toast.success("প্রোফাইল আপডেট হয়েছে!");
    },
    onError: () => toast.error("আপডেট ব্যর্থ হয়েছে"),
  });

  return (
    <div className="max-w-xl">
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-white mb-1">প্রোফাইল</h1>
        <p className="text-gray-400 font-bangla text-sm">আপনার ব্যক্তিগত তথ্য আপডেট করুন</p>
      </div>

      {/* Avatar */}
      <div className="glass-card p-6 border border-white/10 mb-6">
        <div className="flex items-center gap-5">
          <div className="relative">
            {user?.photo ? (
              <img src={user.photo} alt="" className="w-20 h-20 rounded-2xl object-cover" />
            ) : (
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-brand-600 to-brand-900 flex items-center justify-center text-3xl font-bold text-white">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
            )}
          </div>
          <div>
            <p className="font-semibold text-white text-lg">{user?.name}</p>
            <p className="text-gray-400 text-sm">{user?.email}</p>
            <span className="badge-purple text-xs mt-1 inline-block font-bangla capitalize">
              {user?.role === "admin" ? "অ্যাডমিন" : user?.role === "provider" ? "প্রোভাইডার" : "ইউজার"}
            </span>
          </div>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(d => mut.mutate(d))} className="glass-card p-6 border border-white/10 space-y-5">
        <div>
          <label className="block text-sm text-gray-300 font-bangla mb-2">পুরো নাম</label>
          <div className="relative">
            <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
            <input className="input-field pl-11" {...register("name", { required: "নাম দিন" })} />
          </div>
          {errors.name && <p className="text-red-400 text-xs mt-1 font-bangla">{errors.name.message}</p>}
        </div>

        <div>
          <label className="block text-sm text-gray-300 font-bangla mb-2">ইমেইল <span className="text-gray-500">(পরিবর্তন করা যাবে না)</span></label>
          <div className="relative">
            <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
            <input value={user?.email || ""} disabled className="input-field pl-11 opacity-50 cursor-not-allowed" />
          </div>
        </div>

        <div>
          <label className="block text-sm text-gray-300 font-bangla mb-2">ফোন নম্বর</label>
          <div className="relative">
            <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
            <input type="tel" placeholder="01XXXXXXXXX" className="input-field pl-11" {...register("phone")} />
          </div>
        </div>

        <div>
          <label className="block text-sm text-gray-300 font-bangla mb-2">প্রোফাইল ছবির URL <span className="text-gray-500">(ঐচ্ছিক)</span></label>
          <div className="relative">
            <Camera size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
            <input placeholder="https://..." className="input-field pl-11" {...register("photo")} />
          </div>
        </div>

        <button type="submit" disabled={mut.isPending}
          className="btn-primary w-full font-bangla py-3.5 disabled:opacity-60">
          {mut.isPending ? "আপডেট হচ্ছে..." : "প্রোফাইল আপডেট করুন"}
        </button>
      </form>
    </div>
  );
};

export default Profile;

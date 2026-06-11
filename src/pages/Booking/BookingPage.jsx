import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { Calendar, MapPin, CreditCard, Banknote, Smartphone, CheckCircle } from "lucide-react";
import toast from "react-hot-toast";
import api from "../../utils/api";
import LoadingSpinner from "../../components/common/LoadingSpinner";

const PAYMENT_METHODS = [
  { id: "cash", icon: Banknote, label: "ক্যাশ পেমেন্ট", desc: "সার্ভিস সম্পন্ন হলে দিন" },
  { id: "bkash", icon: Smartphone, label: "bKash", desc: "অনলাইনে পেমেন্ট করুন" },
];

const BookingPage = () => {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState("cash");

  const { data, isLoading } = useQuery({
    queryKey: ["service-book", serviceId],
    queryFn: () => api.get(`/api/services/${serviceId}`).then(r => r.data),
  });

  const { register, handleSubmit, formState: { errors } } = useForm();

  const mutation = useMutation({
    mutationFn: (body) => api.post("/api/bookings", body).then(r => r.data),
    onSuccess: (data) => {
      toast.success("বুকিং সফল হয়েছে!");
      if (paymentMethod === "bkash") {
        navigate(`/payment/${data.booking._id}`);
      } else {
        navigate("/dashboard/bookings");
      }
    },
    onError: (err) => toast.error(err.response?.data?.message || "বুকিং ব্যর্থ হয়েছে"),
  });

  const onSubmit = (formData) => {
    mutation.mutate({
      serviceId,
      address: formData.address,
      scheduledDate: formData.scheduledDate,
      notes: formData.notes,
      paymentMethod,
    });
  };

  if (isLoading) return <div className="min-h-screen flex items-center justify-center"><LoadingSpinner size="lg" /></div>;

  const service = data?.service;
  if (!service) return <div className="min-h-screen flex items-center justify-center text-gray-400 font-bangla">সার্ভিস পাওয়া যায়নি</div>;

  // Min date = tomorrow
  const tomorrow = new Date(); tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().slice(0, 16);

  return (
    <div className="min-h-screen bg-dark-500 pt-28 pb-20 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <span className="badge-purple px-4 py-1.5 mb-4 inline-block font-bangla text-sm">বুকিং</span>
          <h1 className="section-title">সার্ভিস বুক করুন</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Form */}
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Date & Time */}
              <div className="glass-card p-6 border border-white/10">
                <h3 className="font-semibold text-white mb-4 font-bangla flex items-center gap-2">
                  <Calendar size={18} className="text-brand-400" /> তারিখ ও সময়
                </h3>
                <div>
                  <label className="block text-sm text-gray-300 font-bangla mb-2">পছন্দের তারিখ ও সময় *</label>
                  <input type="datetime-local" min={minDate} className="input-field"
                    {...register("scheduledDate", { required: "তারিখ বেছে নিন" })} />
                  {errors.scheduledDate && <p className="text-red-400 text-xs mt-1 font-bangla">{errors.scheduledDate.message}</p>}
                </div>
              </div>

              {/* Address */}
              <div className="glass-card p-6 border border-white/10">
                <h3 className="font-semibold text-white mb-4 font-bangla flex items-center gap-2">
                  <MapPin size={18} className="text-brand-400" /> সার্ভিস ঠিকানা
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-300 font-bangla mb-2">পূর্ণ ঠিকানা *</label>
                    <textarea placeholder="বাড়ি নম্বর, রোড, এলাকা, জেলা লিখুন" rows={3}
                      className="input-field font-bangla resize-none"
                      {...register("address", { required: "ঠিকানা দিন" })} />
                    {errors.address && <p className="text-red-400 text-xs mt-1 font-bangla">{errors.address.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm text-gray-300 font-bangla mb-2">বিশেষ নির্দেশনা <span className="text-gray-500">(ঐচ্ছিক)</span></label>
                    <input placeholder="যেমন: সকাল ১০টার পরে আসবেন" className="input-field font-bangla"
                      {...register("notes")} />
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="glass-card p-6 border border-white/10">
                <h3 className="font-semibold text-white mb-4 font-bangla flex items-center gap-2">
                  <CreditCard size={18} className="text-brand-400" /> পেমেন্ট পদ্ধতি
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {PAYMENT_METHODS.map(({ id, icon: Icon, label, desc }) => (
                    <button key={id} type="button" onClick={() => setPaymentMethod(id)}
                      className={`p-4 rounded-xl border transition-all duration-200 text-left ${
                        paymentMethod === id
                          ? "border-brand-500 bg-brand-600/20"
                          : "glass-card border-white/10 hover:border-brand-500/40"
                      }`}>
                      <Icon size={22} className={paymentMethod === id ? "text-brand-400" : "text-gray-400"} />
                      <p className="font-semibold text-white text-sm mt-2 font-bangla">{label}</p>
                      <p className="text-gray-400 text-xs font-bangla mt-0.5">{desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              <button type="submit" disabled={mutation.isPending}
                className="btn-primary w-full font-bangla text-base py-4 disabled:opacity-60">
                {mutation.isPending ? "বুকিং হচ্ছে..." : paymentMethod === "bkash" ? "বুক করুন ও পেমেন্ট করুন" : "বুকিং নিশ্চিত করুন"}
              </button>
            </form>
          </div>

          {/* Summary */}
          <div className="lg:col-span-2">
            <div className="glass-card p-6 border border-white/10 sticky top-28">
              <h3 className="font-semibold text-white mb-4 font-bangla">অর্ডার সারসংক্ষেপ</h3>
              <img src={service.image || "https://placehold.co/400x200/1a1a2e/8b5cf6?text=Service"}
                alt={service.title} className="w-full h-36 object-cover rounded-xl mb-4" />
              <h4 className="font-semibold text-white mb-1">{service.title}</h4>
              {service.category?.name && <span className="badge-purple text-xs mb-3 inline-block">{service.category.name}</span>}
              <div className="border-t border-white/10 pt-4 mt-3 space-y-2">
                <div className="flex justify-between text-sm font-bangla">
                  <span className="text-gray-400">সার্ভিস মূল্য</span>
                  <span className="text-white">৳{service.price?.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm font-bangla">
                  <span className="text-gray-400">পেমেন্ট পদ্ধতি</span>
                  <span className="text-brand-400">{paymentMethod === "cash" ? "ক্যাশ" : "bKash"}</span>
                </div>
                <div className="flex justify-between font-bold text-base border-t border-white/10 pt-2 mt-2 font-bangla">
                  <span className="text-white">মোট</span>
                  <span className="text-brand-400">৳{service.price?.toLocaleString()}</span>
                </div>
              </div>
              <div className="mt-4 flex items-start gap-2 glass-card p-3 border-brand-500/20">
                <CheckCircle size={15} className="text-brand-400 mt-0.5 shrink-0" />
                <p className="text-xs text-gray-400 font-bangla">সার্ভিস না পেলে সম্পূর্ণ অর্থ ফেরত দেওয়া হবে</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;

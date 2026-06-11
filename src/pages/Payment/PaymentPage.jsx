import { useParams, useNavigate } from "react-router-dom";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Smartphone, ArrowRight, CheckCircle } from "lucide-react";
import toast from "react-hot-toast";
import api from "../../utils/api";
import LoadingSpinner from "../../components/common/LoadingSpinner";

const PaymentPage = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();

  const { data, isLoading } = useQuery({
    queryKey: ["booking-pay", bookingId],
    queryFn: () => api.get(`/api/bookings/${bookingId}`).then(r => r.data),
  });

  const mutation = useMutation({
    mutationFn: () => api.post("/api/payments/bkash/initiate", { bookingId }).then(r => r.data),
    onSuccess: (data) => {
      if (data.bkashURL) window.location.href = data.bkashURL;
      else toast.error("bKash URL পাওয়া যায়নি");
    },
    onError: (err) => toast.error(err.response?.data?.message || "পেমেন্ট শুরু করতে পারেনি"),
  });

  if (isLoading) return <div className="min-h-screen flex items-center justify-center"><LoadingSpinner size="lg" /></div>;

  const booking = data?.booking;
  if (!booking) return <div className="min-h-screen flex items-center justify-center text-gray-400 font-bangla">বুকিং পাওয়া যায়নি</div>;

  return (
    <div className="min-h-screen bg-dark-500 pt-28 pb-20 px-4 flex items-center justify-center">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-pink-600 to-pink-900 flex items-center justify-center mx-auto mb-4 shadow-[0_10px_30px_rgba(236,72,153,0.4)]">
            <Smartphone size={36} className="text-white" />
          </div>
          <h1 className="font-display text-2xl font-bold text-white">bKash পেমেন্ট</h1>
          <p className="text-gray-400 font-bangla mt-1 text-sm">নিরাপদ অনলাইন পেমেন্ট</p>
        </div>

        <div className="glass-card p-6 border border-white/10 space-y-4 mb-6">
          <div className="flex justify-between text-sm font-bangla">
            <span className="text-gray-400">সার্ভিস</span>
            <span className="text-white font-medium">{booking.service?.title}</span>
          </div>
          <div className="flex justify-between text-sm font-bangla">
            <span className="text-gray-400">বুকিং ID</span>
            <span className="text-gray-300 text-xs font-mono">{booking._id?.slice(-8)}</span>
          </div>
          <div className="border-t border-white/10 pt-3 flex justify-between font-bold font-bangla">
            <span className="text-white">পরিশোধযোগ্য</span>
            <span className="text-pink-400 text-xl">৳{booking.price?.toLocaleString()}</span>
          </div>
        </div>

        <button onClick={() => mutation.mutate()} disabled={mutation.isPending}
          className="w-full bg-gradient-to-r from-pink-600 to-pink-700 hover:from-pink-500 hover:to-pink-600 text-white font-bangla font-semibold py-4 rounded-xl flex items-center justify-center gap-3 transition-all duration-300 shadow-[0_8px_25px_rgba(236,72,153,0.4)] disabled:opacity-60">
          <Smartphone size={20} />
          {mutation.isPending ? "রিডাইরেক্ট হচ্ছে..." : "bKash দিয়ে পেমেন্ট করুন"}
          {!mutation.isPending && <ArrowRight size={20} />}
        </button>

        <p className="text-center text-xs text-gray-500 font-bangla mt-4">
          আপনাকে bKash-এর নিরাপদ পেমেন্ট পেইজে নিয়ে যাওয়া হবে
        </p>
      </div>
    </div>
  );
};

export default PaymentPage;

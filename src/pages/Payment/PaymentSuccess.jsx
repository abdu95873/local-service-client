import { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CheckCircle, XCircle } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import api from "../../utils/api";

const PaymentSuccess = () => {
  const [params] = useSearchParams();
  const paymentID = params.get("paymentID");
  const status = params.get("status");

  const mutation = useMutation({
    mutationFn: () => api.post("/api/payments/bkash/execute", { paymentID, status }).then(r => r.data),
  });

  useEffect(() => {
    if (paymentID) mutation.mutate();
  }, [paymentID]);

  const success = status !== "cancel" && status !== "failure" && mutation.data?.success;

  return (
    <div className="min-h-screen bg-dark-500 flex items-center justify-center px-4 pt-20">
      <div className="max-w-md w-full text-center">
        {mutation.isPending ? (
          <div className="glass-card p-12">
            <div className="w-16 h-16 border-4 border-brand-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-gray-300 font-bangla">পেমেন্ট যাচাই হচ্ছে...</p>
          </div>
        ) : success ? (
          <div className="glass-card p-12 border border-green-500/30">
            <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={40} className="text-green-400" />
            </div>
            <h1 className="font-display text-3xl font-bold text-white mb-3">পেমেন্ট সফল!</h1>
            <p className="text-gray-400 font-bangla mb-6">আপনার পেমেন্ট সফলভাবে সম্পন্ন হয়েছে।</p>
            {mutation.data?.trxID && (
              <div className="glass-card p-3 mb-6">
                <p className="text-xs text-gray-500 font-bangla">Transaction ID</p>
                <p className="text-brand-400 font-mono font-semibold">{mutation.data.trxID}</p>
              </div>
            )}
            <Link to="/dashboard/bookings" className="btn-primary font-bangla px-8 py-3.5">আমার বুকিং দেখুন</Link>
          </div>
        ) : (
          <div className="glass-card p-12 border border-red-500/30">
            <div className="w-20 h-20 rounded-full bg-red-500/20 flex items-center justify-center mx-auto mb-6">
              <XCircle size={40} className="text-red-400" />
            </div>
            <h1 className="font-display text-3xl font-bold text-white mb-3">পেমেন্ট ব্যর্থ</h1>
            <p className="text-gray-400 font-bangla mb-6">পেমেন্ট বাতিল হয়েছে বা ব্যর্থ হয়েছে।</p>
            <div className="flex gap-3 justify-center">
              <Link to="/dashboard/bookings" className="btn-outline font-bangla">বুকিং দেখুন</Link>
              <Link to="/" className="btn-primary font-bangla">হোমে যান</Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentSuccess;

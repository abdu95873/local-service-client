import { Link } from "react-router-dom";
import { Home, ArrowLeft } from "lucide-react";

const NotFound = () => (
  <div className="min-h-screen bg-hero-gradient flex items-center justify-center px-4">
    <div className="absolute inset-0 bg-purple-glow opacity-20" />
    <div className="relative z-10 text-center">
      <div className="font-display text-[10rem] font-black leading-none gradient-text opacity-20 select-none mb-4">
        404
      </div>
      <h1 className="font-display text-3xl font-bold text-white mb-3 -mt-8">পেজ পাওয়া যায়নি</h1>
      <p className="text-gray-400 font-bangla text-lg mb-8 max-w-md mx-auto">
        আপনি যে পেজটি খুঁজছেন সেটি সরানো হয়েছে বা আর নেই।
      </p>
      <div className="flex gap-4 justify-center">
        <button onClick={() => window.history.back()}
          className="btn-outline font-bangla flex items-center gap-2">
          <ArrowLeft size={18} /> পেছনে যান
        </button>
        <Link to="/" className="btn-primary font-bangla flex items-center gap-2">
          <Home size={18} /> হোমে যান
        </Link>
      </div>
    </div>
  </div>
);

export default NotFound;

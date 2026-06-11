import { Link } from "react-router-dom";
import { Wrench, Phone, Mail, MapPin, Facebook, Twitter, Instagram } from "lucide-react";

const Footer = () => (
  <footer className="bg-dark-400 border-t border-white/5">
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="lg:col-span-1">
          <Link to="/" className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-600 to-brand-800 flex items-center justify-center">
              <Wrench size={20} className="text-white" />
            </div>
            <span className="font-display text-xl font-bold">
              <span className="gradient-text">Local</span>
              <span className="text-white"> Service</span>
            </span>
          </Link>
          <p className="text-gray-400 text-sm font-bangla leading-relaxed mb-6">
            বাড়িতে বসে বুক করুন বিশ্বস্ত সার্ভিস প্রোভাইডার। দ্রুত, নির্ভরযোগ্য এবং সাশ্রয়ী।
          </p>
          <div className="flex gap-3">
            {[Facebook, Twitter, Instagram].map((Icon, i) => (
              <a key={i} href="#" className="w-9 h-9 glass-card flex items-center justify-center hover:border-brand-500/50 hover:text-brand-400 transition-all duration-200">
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-semibold text-white mb-5 font-bangla">সার্ভিস সমূহ</h4>
          <ul className="space-y-3">
            {["প্লাম্বিং", "ইলেকট্রিক্যাল", "কার্পেন্টার", "এসি সার্ভিস", "পেইন্টিং", "ক্লিনিং"].map((s) => (
              <li key={s}>
                <Link to="/services" className="text-gray-400 hover:text-brand-400 transition-colors text-sm font-bangla">
                  {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Links */}
        <div>
          <h4 className="font-semibold text-white mb-5 font-bangla">দরকারী লিংক</h4>
          <ul className="space-y-3">
            {[
              { to: "/providers", label: "প্রোভাইডার খুঁজুন" },
              { to: "/become-provider", label: "প্রোভাইডার হন" },
              { to: "/register", label: "নিবন্ধন করুন" },
              { to: "/login", label: "লগইন করুন" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-gray-400 hover:text-brand-400 transition-colors text-sm font-bangla">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-semibold text-white mb-5 font-bangla">যোগাযোগ</h4>
          <ul className="space-y-4">
            {[
              { Icon: Phone, text: "+880 1800-000000" },
              { Icon: Mail, text: "support@localservice.com.bd" },
              { Icon: MapPin, text: "ঢাকা, বাংলাদেশ" },
            ].map(({ Icon, text }, i) => (
              <li key={i} className="flex items-center gap-3 text-gray-400 text-sm">
                <Icon size={16} className="text-brand-500 shrink-0" />
                <span className="font-bangla">{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-gray-500 text-sm font-bangla">
          © {new Date().getFullYear()} Local Service। সর্বস্বত্ব সংরক্ষিত।
        </p>
        <div className="flex gap-6">
          {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((t) => (
            <a key={t} href="#" className="text-gray-500 hover:text-gray-300 text-xs transition-colors">{t}</a>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;

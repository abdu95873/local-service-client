import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import {
  Zap, Shield, Star, ArrowRight, ChevronRight,
  Wrench, Lightbulb, Droplets, Wind, Paintbrush, Hammer,
  CheckCircle, Users, Award, Clock
} from "lucide-react";
import api from "../../utils/api";
import ServiceCard from "../../components/common/ServiceCard";
import ProviderCard from "../../components/common/ProviderCard";
import LoadingSpinner from "../../components/common/LoadingSpinner";

/* ── Category icons ── */
const CATEGORIES = [
  { icon: Droplets,   label: "প্লাম্বার",        color: "from-blue-600 to-blue-900",    slug: "Plumber" },
  { icon: Lightbulb,  label: "ইলেকট্রিশিয়ান",  color: "from-yellow-500 to-orange-700", slug: "Electrician" },
  { icon: Hammer,     label: "কার্পেন্টার",       color: "from-amber-600 to-amber-900",  slug: "Carpenter" },
  { icon: Wind,       label: "এসি সার্ভিস",       color: "from-cyan-600 to-cyan-900",    slug: "AC Service" },
  { icon: Paintbrush, label: "পেইন্টিং",          color: "from-pink-600 to-pink-900",    slug: "Painting" },
  { icon: Wrench,     label: "অন্যান্য",           color: "from-brand-600 to-brand-900",  slug: "" },
];

const STATS = [
  { icon: Users,  value: "৫০০+", label: "নিবন্ধিত প্রোভাইডার" },
  { icon: Star,   value: "৪.৮",  label: "গড় রেটিং" },
  { icon: Clock,  value: "২৪/৭", label: "সার্ভিস সাপোর্ট" },
  { icon: Award,  value: "১০০০+",label: "সফল বুকিং" },
];

const HOW_STEPS = [
  { n: "০১", title: "সার্ভিস বেছে নিন", desc: "আপনার প্রয়োজনীয় সার্ভিস ক্যাটাগরি থেকে সহজেই বেছে নিন।" },
  { n: "০২", title: "প্রোভাইডার নির্বাচন", desc: "কাছের যাচাইকৃত ও রেটিং-সম্পন্ন প্রোভাইডার বেছে বুক করুন।" },
  { n: "০৩", title: "পেমেন্ট ও নিশ্চিতকরণ", desc: "bKash বা ক্যাশে পেমেন্ট করুন এবং কনফার্মেশন পান।" },
  { n: "০৪", title: "সার্ভিস উপভোগ করুন", desc: "নির্ধারিত সময়ে প্রোভাইডার আসবে এবং কাজ সম্পন্ন করবে।" },
];

/* ── Floating particle ── */
const Particle = ({ style }) => <div className="particle" style={style} />;

const Home = () => {
  const heroRef = useRef(null);

  /* Parallax on hero */
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const onMove = (e) => {
      const { clientX, clientY } = e;
      const x = (clientX / window.innerWidth - 0.5) * 20;
      const y = (clientY / window.innerHeight - 0.5) * 20;
      el.style.transform = `translate(${x}px, ${y}px)`;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  const { data: servicesData, isLoading: servicesLoading } = useQuery({
    queryKey: ["home-services"],
    queryFn: () => api.get("/api/services?isActive=true").then(r => r.data),
  });

  const { data: providersData, isLoading: providersLoading } = useQuery({
    queryKey: ["home-providers"],
    queryFn: () => api.get("/api/providers?status=approved&isAvailable=true").then(r => r.data),
  });

  const services = servicesData?.services?.slice(0, 6) || [];
  const providers = providersData?.providers?.slice(0, 4) || [];

  return (
    <div className="bg-dark-500 overflow-x-hidden">

      {/* ═══════════════ HERO ═══════════════ */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className="absolute inset-0 bg-purple-glow opacity-40" />

        {/* Particles */}
        {[
          { width: 300, height: 300, top: "10%", left: "5%",  opacity: 0.08, animationDelay: "0s" },
          { width: 200, height: 200, top: "60%", right: "8%", opacity: 0.12, animationDelay: "2s" },
          { width: 150, height: 150, top: "30%", right: "20%",opacity: 0.07, animationDelay: "4s" },
        ].map((s, i) => <Particle key={i} style={s} />)}

        {/* Grid overlay */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />

        {/* Glowing orb */}
        <div ref={heroRef}
          className="absolute w-96 h-96 rounded-full blur-3xl opacity-20 transition-transform duration-700 ease-out"
          style={{ background: "radial-gradient(circle, #7c3aed, #4c1d95)", top: "20%", left: "50%", transform: "translateX(-50%)" }} />

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center pt-24">
          <div className="inline-flex items-center gap-2 badge-purple px-4 py-2 mb-8 animate-fade-in">
            <span className="glow-dot" />
            <span className="font-bangla text-sm">বাংলাদেশের ১ নম্বর লোকাল সার্ভিস প্ল্যাটফর্ম</span>
          </div>

          <h1 className="font-display text-5xl md:text-7xl font-black mb-6 leading-tight animate-slide-up">
            <span className="text-white">বিশ্বস্ত </span>
            <span className="gradient-text">সার্ভিস</span>
            <br />
            <span className="text-white">আপনার দরজায়</span>
          </h1>

          <p className="text-gray-400 text-lg md:text-xl font-bangla max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in">
            প্লাম্বার, ইলেকট্রিশিয়ান, কার্পেন্টার সহ যেকোনো সার্ভিস বুক করুন মাত্র কয়েক সেকেন্ডে।
            যাচাইকৃত প্রোভাইডার, সেরা দাম, নির্ভরযোগ্য সেবা।
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-slide-up">
            <Link to="/services"
              className="btn-primary text-lg px-8 py-4 font-bangla flex items-center justify-center gap-2">
              সার্ভিস খুঁজুন <ArrowRight size={20} />
            </Link>
            <Link to="/become-provider"
              className="btn-outline text-lg px-8 py-4 font-bangla flex items-center justify-center gap-2">
              প্রোভাইডার হন <ChevronRight size={20} />
            </Link>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap justify-center gap-6 animate-fade-in">
            {[
              { icon: Shield,   text: "১০০% যাচাইকৃত প্রোভাইডার" },
              { icon: Zap,      text: "দ্রুত বুকিং কনফার্মেশন" },
              { icon: CheckCircle, text: "সন্তুষ্টির গ্যারান্টি" },
            ].map(({ icon: Icon, text }, i) => (
              <div key={i} className="flex items-center gap-2 text-gray-400 text-sm font-bangla">
                <Icon size={16} className="text-brand-400" />
                {text}
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-pulse-slow">
          <div className="w-px h-12 bg-gradient-to-b from-brand-500 to-transparent" />
        </div>
      </section>

      {/* ═══════════════ STATS ═══════════════ */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map(({ icon: Icon, value, label }) => (
            <div key={label} className="glass-card p-6 text-center group hover:border-brand-500/40 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-brand-600/20 border border-brand-500/30 flex items-center justify-center mx-auto mb-3 group-hover:bg-brand-600/30 transition-colors">
                <Icon size={22} className="text-brand-400" />
              </div>
              <div className="font-display text-3xl font-bold gradient-text mb-1">{value}</div>
              <div className="text-gray-400 text-xs font-bangla">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════ CATEGORIES ═══════════════ */}
      <section className="section-pad">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <span className="badge-purple px-4 py-1.5 mb-4 inline-block font-bangla text-sm">ক্যাটাগরি</span>
            <h2 className="section-title mb-3">যা দরকার, তাই পাবেন</h2>
            <p className="section-subtitle max-w-xl mx-auto">
              ঘরের যেকোনো সমস্যার সমাধান এখন হাতের মুঠোয়
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {CATEGORIES.map(({ icon: Icon, label, color, slug }) => (
              <Link key={label}
                to={slug ? `/services?category=${slug}` : "/services"}
                className="glass-card-hover p-6 flex flex-col items-center gap-3 text-center group">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={26} className="text-white" />
                </div>
                <span className="text-gray-300 text-sm font-bangla font-medium group-hover:text-white transition-colors">
                  {label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ SERVICES ═══════════════ */}
      <section className="section-pad bg-gradient-to-b from-transparent via-dark-100/30 to-transparent">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="badge-purple px-4 py-1.5 mb-4 inline-block font-bangla text-sm">জনপ্রিয়</span>
              <h2 className="section-title">জনপ্রিয় সার্ভিস</h2>
            </div>
            <Link to="/services" className="hidden md:flex items-center gap-1.5 text-brand-400 hover:text-brand-300 transition-colors text-sm font-semibold">
              সব দেখুন <ArrowRight size={16} />
            </Link>
          </div>

          {servicesLoading ? (
            <LoadingSpinner className="h-48" />
          ) : services.length === 0 ? (
            <div className="glass-card p-16 text-center">
              <Wrench size={40} className="text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400 font-bangla">কোনো সার্ভিস পাওয়া যায়নি</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map(s => <ServiceCard key={s._id} service={s} />)}
            </div>
          )}

          <div className="text-center mt-10 md:hidden">
            <Link to="/services" className="btn-outline font-bangla">সব সার্ভিস দেখুন</Link>
          </div>
        </div>
      </section>

      {/* ═══════════════ HOW IT WORKS ═══════════════ */}
      <section className="section-pad">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="badge-purple px-4 py-1.5 mb-4 inline-block font-bangla text-sm">প্রক্রিয়া</span>
            <h2 className="section-title mb-3">কীভাবে কাজ করে</h2>
            <p className="section-subtitle">মাত্র ৪টি সহজ ধাপে পান আপনার কাঙ্ক্ষিত সার্ভিস</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_STEPS.map(({ n, title, desc }, i) => (
              <div key={n} className="relative glass-card p-6 hover:border-brand-500/40 transition-all duration-300 group">
                {/* Connector line */}
                {i < HOW_STEPS.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-full w-full h-px bg-gradient-to-r from-brand-500/40 to-transparent z-10 -translate-y-1/2" style={{ width: "calc(100% - 2rem)", left: "calc(100% - 0.5rem)" }} />
                )}
                <div className="font-display text-5xl font-black gradient-text opacity-40 mb-4 leading-none">{n}</div>
                <div className="w-10 h-10 rounded-xl bg-brand-600/20 border border-brand-500/30 flex items-center justify-center mb-4 group-hover:bg-brand-600/40 transition-colors">
                  <CheckCircle size={20} className="text-brand-400" />
                </div>
                <h3 className="font-semibold text-white mb-2 font-bangla">{title}</h3>
                <p className="text-gray-400 text-sm font-bangla leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ TOP PROVIDERS ═══════════════ */}
      <section className="section-pad bg-gradient-to-b from-transparent via-dark-100/20 to-transparent">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="badge-purple px-4 py-1.5 mb-4 inline-block font-bangla text-sm">টপ রেটেড</span>
              <h2 className="section-title">বিশ্বস্ত প্রোভাইডার</h2>
            </div>
            <Link to="/providers" className="hidden md:flex items-center gap-1.5 text-brand-400 hover:text-brand-300 transition-colors text-sm font-semibold">
              সব দেখুন <ArrowRight size={16} />
            </Link>
          </div>

          {providersLoading ? (
            <LoadingSpinner className="h-48" />
          ) : providers.length === 0 ? (
            <div className="glass-card p-16 text-center">
              <Users size={40} className="text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400 font-bangla">কোনো প্রোভাইডার পাওয়া যায়নি</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {providers.map(p => <ProviderCard key={p._id} provider={p} />)}
            </div>
          )}
        </div>
      </section>

      {/* ═══════════════ CTA ═══════════════ */}
      <section className="section-pad px-4">
        <div className="max-w-4xl mx-auto">
          <div className="gradient-border">
            <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-brand-900/60 to-dark-200/60 p-12 text-center">
              <div className="absolute inset-0 bg-purple-glow opacity-20" />
              <div className="relative z-10">
                <h2 className="font-display text-4xl font-bold text-white mb-4">
                  প্রোভাইডার হিসেবে যোগ দিন
                </h2>
                <p className="text-gray-300 font-bangla text-lg mb-8 max-w-xl mx-auto leading-relaxed">
                  আপনার দক্ষতাকে আয়ে পরিণত করুন। হাজার হাজার গ্রাহকের কাছে পৌঁছান এবং আপনার ব্যবসা বাড়ান।
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/become-provider" className="btn-primary text-lg px-10 py-4 font-bangla">
                    এখনই আবেদন করুন
                  </Link>
                  <Link to="/providers" className="btn-outline text-lg px-10 py-4 font-bangla">
                    আরও জানুন
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;

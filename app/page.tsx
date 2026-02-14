"use client";
import React, { useState, useEffect } from "react";

/* ───────────────── DATA ───────────────── */
const juices = [
  {
    name: "Sunrise Mango",
    emoji: "🥭",
    color: "from-amber-400 to-orange-500",
    bg: "bg-amber-50",
    border: "border-amber-200",
    price: "$6.99",
    desc: "Ripe Alphonso mango blended with a hint of cardamom & lime.",
    tag: "Best Seller",
  },
  {
    name: "Berry Bliss",
    emoji: "🫐",
    color: "from-purple-500 to-pink-500",
    bg: "bg-purple-50",
    border: "border-purple-200",
    price: "$7.49",
    desc: "Wild blueberries, strawberries & açaí — pure antioxidant power.",
    tag: "Fan Favorite",
  },
  {
    name: "Green Detox",
    emoji: "🥝",
    color: "from-emerald-400 to-lime-500",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    price: "$7.99",
    desc: "Kale, spinach, kiwi, apple & ginger. The ultimate reset.",
    tag: "Healthy",
  },
  {
    name: "Citrus Splash",
    emoji: "🍊",
    color: "from-orange-400 to-yellow-400",
    bg: "bg-orange-50",
    border: "border-orange-200",
    price: "$5.99",
    desc: "Freshly squeezed orange, grapefruit & a twist of mint.",
    tag: "Refreshing",
  },
  {
    name: "Tropical Wave",
    emoji: "🍍",
    color: "from-yellow-400 to-emerald-400",
    bg: "bg-yellow-50",
    border: "border-yellow-200",
    price: "$7.49",
    desc: "Pineapple, coconut water & passion fruit. Island vibes.",
    tag: "Exotic",
  },
  {
    name: "Watermelon Chill",
    emoji: "🍉",
    color: "from-rose-400 to-pink-500",
    bg: "bg-rose-50",
    border: "border-rose-200",
    price: "$5.49",
    desc: "Chilled watermelon with fresh basil & a pinch of sea salt.",
    tag: "Summer Hit",
  },
];

const features = [
  {
    icon: "🌱",
    title: "100% Organic",
    desc: "Every fruit sourced from certified organic farms. No pesticides, just pure nature.",
  },
  {
    icon: "❄️",
    title: "Cold-Pressed",
    desc: "Hydraulic cold-press technology preserves vitamins & enzymes at peak freshness.",
  },
  {
    icon: "🚫",
    title: "No Added Sugar",
    desc: "Zero refined sugar. Just the natural sweetness of real, ripe fruit.",
  },
  {
    icon: "♻️",
    title: "Eco-Friendly",
    desc: "Served in compostable cups. Straws are made from sugarcane fiber.",
  },
];

const testimonials = [
  {
    name: "Sarah M.",
    text: "The Green Detox changed my mornings! I feel so energized all day. Absolutely love this place.",
    avatar: "🧑‍🦰",
    rating: 5,
  },
  {
    name: "James L.",
    text: "Best juice bar in town, hands down. The Sunrise Mango is genuinely out of this world!",
    avatar: "👨‍🦱",
    rating: 5,
  },
  {
    name: "Priya K.",
    text: "Finally a juice bar that cares about quality AND the planet. I'm a customer for life.",
    avatar: "👩",
    rating: 5,
  },
];

/* ───────────────── COMPONENT ───────────────── */
export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#fffdf7] text-gray-800 font-sans selection:bg-orange-200">
      {/* ====== NAVBAR ====== */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "glass shadow-lg shadow-orange-100/50 py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <span className="text-3xl group-hover:rotate-12 transition-transform duration-300">
              🍹
            </span>
            <span className="text-2xl font-black tracking-tight">
              <span className="text-gradient-warm">Frūt</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {["Menu", "About", "Process", "Reviews", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm font-semibold text-gray-600 hover:text-orange-500 transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-orange-400 after:transition-all hover:after:w-full"
              >
                {item}
              </a>
            ))}
            <a
              href="#menu"
              className="bg-gradient-to-r from-orange-500 to-amber-500 text-white text-sm font-bold px-6 py-2.5 rounded-full hover:shadow-lg hover:shadow-orange-300/40 hover:-translate-y-0.5 transition-all duration-300"
            >
              Order Now
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
          >
            <span
              className={`w-6 h-0.5 bg-gray-700 transition-all duration-300 ${
                menuOpen ? "rotate-45 translate-y-2" : ""
              }`}
            />
            <span
              className={`w-6 h-0.5 bg-gray-700 transition-all duration-300 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`w-6 h-0.5 bg-gray-700 transition-all duration-300 ${
                menuOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            />
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-500 ${
            menuOpen ? "max-h-80" : "max-h-0"
          }`}
        >
          <div className="px-6 py-4 glass mt-2 mx-4 rounded-2xl space-y-3">
            {["Menu", "About", "Process", "Reviews", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="block text-sm font-semibold text-gray-600 hover:text-orange-500 py-2"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* ====== HERO SECTION ====== */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background Blobs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-20 -right-20 w-[600px] h-[600px] bg-gradient-to-br from-orange-200/60 to-yellow-100/40 rounded-full blur-3xl animate-blob" />
          <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-gradient-to-tr from-emerald-200/40 to-lime-100/30 rounded-full blur-3xl animate-blob delay-300" />
          <div className="absolute top-1/3 right-1/4 w-[300px] h-[300px] bg-gradient-to-br from-pink-200/30 to-rose-100/20 rounded-full blur-3xl animate-blob delay-600" />
        </div>

        {/* Floating Fruit Accents */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <span className="absolute text-7xl top-[15%] left-[8%] animate-float opacity-20">
            🍊
          </span>
          <span className="absolute text-6xl top-[60%] left-[5%] animate-float-reverse delay-200 opacity-15">
            🍓
          </span>
          <span className="absolute text-8xl top-[20%] right-[8%] animate-float delay-400 opacity-20">
            🥭
          </span>
          <span className="absolute text-5xl top-[70%] right-[12%] animate-float-reverse delay-100 opacity-15">
            🍋
          </span>
          <span className="absolute text-6xl bottom-[15%] left-[40%] animate-float delay-300 opacity-15">
            🫐
          </span>
          <span className="absolute text-5xl top-[10%] left-[45%] animate-float-reverse delay-500 opacity-10">
            🍍
          </span>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20 grid lg:grid-cols-2 gap-12 items-center">
          {/* Left — Copy */}
          <div className="space-y-8 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 bg-orange-100/80 text-orange-600 text-sm font-bold px-4 py-2 rounded-full">
              <span className="animate-pulse-soft">🔥</span> Fresh &
              Cold-Pressed Daily
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight">
              Nature&apos;s Best{" "}
              <span className="text-gradient">Juice</span>
              <br />
              In Every Sip.
            </h1>

            <p className="text-lg text-gray-500 max-w-lg leading-relaxed">
              We squeeze the sunshine out of hand-picked, organic fruits and
              deliver pure, vibrant flavors — with{" "}
              <strong className="text-gray-700">zero added sugar</strong> and{" "}
              <strong className="text-gray-700">zero compromise</strong>.
            </p>

            <div className="flex flex-wrap gap-4 items-center">
              <a
                href="#menu"
                className="group bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold px-8 py-4 rounded-full text-lg hover:shadow-xl hover:shadow-orange-300/40 hover:-translate-y-1 transition-all duration-300"
              >
                Explore Menu
                <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </a>
              <a
                href="#process"
                className="flex items-center gap-3 text-gray-600 font-semibold hover:text-orange-500 transition-colors group"
              >
                <span className="flex items-center justify-center w-12 h-12 rounded-full border-2 border-gray-300 group-hover:border-orange-400 group-hover:bg-orange-50 transition-all">
                  ▶
                </span>
                Our Process
              </a>
            </div>

            {/* Social Proof */}
            <div className="flex items-center gap-4 pt-4">
              <div className="flex -space-x-3">
                {["🧑‍🦰", "👨‍🦱", "👩", "🧑‍🦲"].map((e, i) => (
                  <span
                    key={i}
                    className="flex items-center justify-center w-10 h-10 rounded-full bg-orange-100 border-2 border-white text-lg"
                  >
                    {e}
                  </span>
                ))}
              </div>
              <div>
                <p className="text-sm font-bold text-gray-800">
                  2,400+ Happy Customers
                </p>
                <div className="flex gap-0.5 text-amber-400 text-sm">
                  {"★★★★★"}
                </div>
              </div>
            </div>
          </div>

          {/* Right — Hero Visual */}
          <div className="relative flex items-center justify-center animate-scale-in delay-300">
            {/* Spinning circle */}
            <div className="absolute w-[380px] h-[380px] sm:w-[440px] sm:h-[440px] rounded-full border-2 border-dashed border-orange-200/60 animate-spin-slow" />
            <div className="absolute w-[300px] h-[300px] sm:w-[360px] sm:h-[360px] rounded-full bg-gradient-to-br from-orange-100 to-amber-50 opacity-60" />

            {/* Center juice emoji */}
            <div className="relative z-10 text-[10rem] sm:text-[12rem] animate-float drop-shadow-2xl">
              🧃
            </div>

            {/* Orbiting fruit cards */}
            <div className="absolute top-4 right-16 bg-white/80 backdrop-blur-sm rounded-2xl p-3 shadow-lg shadow-orange-100/30 animate-float delay-200">
              <span className="text-3xl">🍊</span>
            </div>
            <div className="absolute bottom-8 left-12 bg-white/80 backdrop-blur-sm rounded-2xl p-3 shadow-lg shadow-green-100/30 animate-float-reverse delay-400">
              <span className="text-3xl">🥝</span>
            </div>
            <div className="absolute top-20 left-4 bg-white/80 backdrop-blur-sm rounded-2xl p-3 shadow-lg shadow-purple-100/30 animate-float delay-600">
              <span className="text-3xl">🫐</span>
            </div>
            <div className="absolute bottom-16 right-8 bg-white/80 backdrop-blur-sm rounded-2xl p-3 shadow-lg shadow-rose-100/30 animate-float-reverse">
              <span className="text-3xl">🍓</span>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in-up delay-700">
          <span className="text-xs font-semibold text-gray-400 tracking-widest uppercase">
            Scroll
          </span>
          <div className="w-5 h-9 border-2 border-gray-300 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-orange-400 rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* ====== FEATURES RIBBON ====== */}
      <section id="about" className="relative py-20 bg-white/60">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <div
                key={i}
                className="group glass rounded-3xl p-8 text-center hover:shadow-xl hover:shadow-orange-100/40 hover:-translate-y-2 transition-all duration-500 cursor-default"
              >
                <span className="text-5xl block mb-4 group-hover:scale-110 transition-transform duration-300">
                  {f.icon}
                </span>
                <h3 className="text-lg font-bold mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====== MENU SECTION ====== */}
      <section id="menu" className="relative py-24 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-br from-orange-100/30 to-yellow-50/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-sm font-bold text-orange-500 uppercase tracking-widest">
              Our Menu
            </span>
            <h2 className="text-4xl sm:text-5xl font-black mt-3 tracking-tight">
              Fresh Picks of the{" "}
              <span className="text-gradient-warm">Day</span>
            </h2>
            <p className="text-gray-500 mt-4 max-w-xl mx-auto">
              Every juice is made to order using the freshest seasonal fruits.
              Pick your flavor — we&apos;ll do the rest.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {juices.map((juice, i) => (
              <div
                key={i}
                className={`group relative ${juice.bg} ${juice.border} border rounded-[2rem] p-8 hover:shadow-2xl hover:shadow-orange-100/40 hover:-translate-y-2 transition-all duration-500 cursor-pointer overflow-hidden`}
              >
                {/* Tag */}
                <span
                  className={`absolute top-6 right-6 text-xs font-bold text-white bg-gradient-to-r ${juice.color} px-3 py-1 rounded-full`}
                >
                  {juice.tag}
                </span>

                {/* Emoji */}
                <div className="text-7xl mb-6 group-hover:scale-110 transition-transform duration-500">
                  {juice.emoji}
                </div>

                <h3 className="text-xl font-black mb-2">{juice.name}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-6">
                  {juice.desc}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-2xl font-black text-gradient-warm">
                    {juice.price}
                  </span>
                  <button
                    className={`bg-gradient-to-r ${juice.color} text-white font-bold text-sm px-5 py-2.5 rounded-full opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:shadow-lg`}
                  >
                    Add to Cart
                  </button>
                </div>

                {/* Hover bg glow */}
                <div
                  className={`absolute -bottom-10 -right-10 w-40 h-40 bg-gradient-to-br ${juice.color} rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====== PROCESS SECTION ====== */}
      <section
        id="process"
        className="relative py-24 bg-gradient-to-b from-white/0 via-orange-50/40 to-white/0"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-sm font-bold text-emerald-500 uppercase tracking-widest">
              Our Process
            </span>
            <h2 className="text-4xl sm:text-5xl font-black mt-3 tracking-tight">
              From Farm to{" "}
              <span className="text-gradient">Your Glass</span>
            </h2>
            <p className="text-gray-500 mt-4 max-w-xl mx-auto">
              Transparency is our promise. Here&apos;s how every sip is crafted.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-16 left-[12%] right-[12%] h-[2px] bg-gradient-to-r from-orange-300 via-amber-300 to-emerald-300 opacity-40" />

            {[
              {
                step: "01",
                icon: "🌿",
                title: "Sourced Fresh",
                desc: "Hand-picked from local organic farms every single morning.",
              },
              {
                step: "02",
                icon: "🧼",
                title: "Washed & Prepped",
                desc: "Triple-washed and prepped in our spotless kitchen.",
              },
              {
                step: "03",
                icon: "🧊",
                title: "Cold-Pressed",
                desc: "Hydraulic press extracts maximum nutrition, zero heat.",
              },
              {
                step: "04",
                icon: "🥤",
                title: "Served Fresh",
                desc: "Poured into eco-cups and delivered to your hands!",
              },
            ].map((s, i) => (
              <div key={i} className="relative text-center group">
                <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-white shadow-lg shadow-orange-100/40 mb-6 group-hover:shadow-xl group-hover:-translate-y-2 transition-all duration-500">
                  <span className="text-4xl">{s.icon}</span>
                </div>
                <div className="text-xs font-black text-orange-400 mb-2">
                  STEP {s.step}
                </div>
                <h3 className="text-lg font-bold mb-2">{s.title}</h3>
                <p className="text-sm text-gray-500">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====== STATS BANNER ====== */}
      <section className="py-16 bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
          {[
            { value: "15K+", label: "Juices Served" },
            { value: "100%", label: "Organic" },
            { value: "12", label: "Fresh Flavors" },
            { value: "4.9★", label: "Average Rating" },
          ].map((stat, i) => (
            <div key={i}>
              <div className="text-4xl sm:text-5xl font-black mb-1">
                {stat.value}
              </div>
              <div className="text-sm font-semibold text-white/80">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ====== TESTIMONIALS ====== */}
      <section id="reviews" className="relative py-24 overflow-hidden">
        <div className="absolute -top-40 right-0 w-[400px] h-[400px] bg-gradient-to-br from-amber-100/40 to-orange-50/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-sm font-bold text-amber-500 uppercase tracking-widest">
              Testimonials
            </span>
            <h2 className="text-4xl sm:text-5xl font-black mt-3 tracking-tight">
              What Our Customers{" "}
              <span className="text-gradient-warm">Say</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="glass rounded-3xl p-8 hover:shadow-xl hover:shadow-orange-100/30 hover:-translate-y-2 transition-all duration-500"
              >
                {/* Stars */}
                <div className="text-amber-400 text-lg mb-4">
                  {"★".repeat(t.rating)}
                </div>
                <p className="text-gray-600 leading-relaxed mb-6 italic">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-12 h-12 rounded-full bg-orange-100 text-2xl">
                    {t.avatar}
                  </span>
                  <span className="font-bold text-gray-800">{t.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====== CTA SECTION ====== */}
      <section className="relative py-24">
        <div className="max-w-4xl mx-auto px-6">
          <div className="relative bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 rounded-[2.5rem] p-12 sm:p-16 text-center text-white overflow-hidden">
            {/* Decorative circles */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/10 rounded-full blur-xl" />
            <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-white/10 rounded-full blur-xl" />

            <div className="relative z-10">
              <span className="text-6xl mb-6 block">🍹</span>
              <h2 className="text-3xl sm:text-5xl font-black mb-4 leading-tight">
                Ready to Taste
                <br />
                Something Amazing?
              </h2>
              <p className="text-white/80 text-lg mb-8 max-w-lg mx-auto">
                Visit us today or order online. First-timers get 15% off with
                code <strong className="text-white">FRESHSTART</strong>.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href="#menu"
                  className="bg-white text-orange-600 font-bold px-8 py-4 rounded-full text-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  Order Online
                </a>
                <a
                  href="#contact"
                  className="border-2 border-white/40 text-white font-bold px-8 py-4 rounded-full text-lg hover:bg-white/10 hover:-translate-y-1 transition-all duration-300"
                >
                  Find Our Store
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====== NEWSLETTER ====== */}
      <section id="contact" className="py-16 bg-orange-50/50">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h3 className="text-2xl font-black mb-3">Stay Juicy 🍊</h3>
          <p className="text-gray-500 mb-8">
            Get weekly recipes, exclusive deals & new flavor alerts straight to
            your inbox.
          </p>
          <form
            className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="you@email.com"
              className="flex-1 bg-white border-2 border-orange-200 rounded-full px-6 py-3 text-sm font-medium focus:border-orange-400 focus:outline-none transition-colors"
            />
            <button
              type="submit"
              className="bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold px-8 py-3 rounded-full hover:shadow-lg hover:shadow-orange-300/40 hover:-translate-y-0.5 transition-all duration-300 text-sm"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>

      {/* ====== FOOTER ====== */}
      <footer className="bg-gray-900 text-gray-400 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">🍹</span>
                <span className="text-xl font-black text-white">Frūt</span>
              </div>
              <p className="text-sm leading-relaxed">
                Cold-pressed, organic fruit juices crafted with love. Pure
                taste, zero compromise.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-widest">
                Quick Links
              </h4>
              <ul className="space-y-3 text-sm">
                {["Our Menu", "About Us", "Locations", "Careers"].map(
                  (link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="hover:text-orange-400 transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-widest">
                Support
              </h4>
              <ul className="space-y-3 text-sm">
                {["FAQs", "Shipping", "Returns", "Contact Us"].map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="hover:text-orange-400 transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-widest">
                Visit Us
              </h4>
              <div className="space-y-3 text-sm">
                <p>📍 123 Orchard Lane, Freshville</p>
                <p>📞 (555) 123-JUIC</p>
                <p>✉️ hello@frut.co</p>
                <div className="flex gap-4 pt-2 text-lg">
                  {["📸", "🐦", "📘"].map((social, i) => (
                    <a
                      key={i}
                      href="#"
                      className="hover:scale-125 transition-transform"
                    >
                      {social}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <p>© 2026 Frūt Juice Bar. Made with 🧡 and real fruit.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-orange-400 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-orange-400 transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

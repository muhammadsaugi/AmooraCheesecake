import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Play,
  ShoppingBag,
  Sparkles,
} from "lucide-react";

import Cheesecake3D from "./components/Cheesecake3D";
import Navbar from "./components/Navbar";
import PreOrderModal from "./components/PreOrderModal";
import ArticleModal from "./components/ArticleModal";
import {
  ABOUT_MISSIONS,
  BRAND,
  NEWS_ARTICLES,
  PREORDER_STEPS,
  PRODUCTS,
  REASONS,
  SERVICES,
  VIDEOS,
} from "./data/amooraData";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const rootRef = useRef(null);
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeArticle, setActiveArticle] = useState(null);
  const [playYoutube, setPlayYoutube] = useState(false);
  const [playYoutube2, setPlayYoutube2] = useState(false);

  const openOrderModal = (product = null) => {
    setSelectedProduct(product);
    setOrderModalOpen(true);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero entrance stagger
      gsap.from(".hero-stagger", {
        y: 32,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform",
      });

      // Hero 3D container entrance
      gsap.from(".hero-3d-wrap", {
        scale: 0.9,
        opacity: 0,
        duration: 1.1,
        delay: 0.2,
        ease: "power3.out",
        clearProps: "transform",
      });

      // Scroll-triggered item reveals (batch prevents any card getting stuck at opacity: 0 on fast/anchor scroll)
      gsap.set(".reveal-item", { y: 28, opacity: 0 });
      ScrollTrigger.batch(".reveal-item", {
        start: "top 94%",
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.08,
            ease: "power2.out",
            overwrite: true,
            clearProps: "transform",
          }),
        onEnterBack: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.05,
            ease: "power2.out",
            overwrite: true,
            clearProps: "transform",
          }),
      });

      // Refresh ScrollTrigger once images finish loading
      window.addEventListener("load", () => ScrollTrigger.refresh());

      // Subtle parallax on About photo
      gsap.to(".about-parallax", {
        y: -24,
        ease: "none",
        scrollTrigger: {
          trigger: "#about",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="min-h-screen bg-[#160D08] text-[#F7EFE6]">
      <Navbar onOpenOrder={openOrderModal} />

      {/* ==================== 1. HOME / HERO ==================== */}
      <section
        id="home"
        className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28"
      >
        {/* Warm radial glow */}
        <div className="pointer-events-none absolute -top-32 left-1/2 h-[540px] w-[780px] -translate-x-1/2 rounded-full bg-[#C89B6E]/12 blur-[130px]" />
        <div className="pointer-events-none absolute right-0 bottom-0 h-[380px] w-[380px] rounded-full bg-[#5C311B]/25 blur-[110px]" />

        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
          <div className="lg:col-span-6">
            <div className="hero-stagger inline-flex items-center gap-2 rounded-full border border-[#C89B6E]/30 bg-[#22140D]/80 px-4 py-1.5 text-xs font-medium tracking-widest text-[#DFB78C] uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#C89B6E]" />
              Freshly Baked in Pekalongan • Tanpa Pengawet
            </div>

            <h1 className="hero-stagger font-display mt-6 text-4xl leading-[1.06] font-bold tracking-tight text-[#F7EFE6] sm:text-6xl lg:text-[64px]">
              Can&apos;t choose between{" "}
              <span className="text-gradient-gold italic">chocolate</span> and{" "}
              <span className="text-gradient-gold italic">cheese</span>? Don&apos;t.
            </h1>

            <p className="hero-stagger mt-4 text-base font-medium text-[#DFB78C] sm:text-lg">
              {BRAND.taglineId}
            </p>

            <p className="hero-stagger mt-4 max-w-xl text-sm leading-relaxed text-[#EADBC8]/80 sm:text-base">
              Amoora Chocolava Cheesecake menghadirkan cheesecake panggang lembut
              dengan lapisan ganache dark chocolate tebal dan taburan kakao.
              Dipanggang segar setelah pesanan masuk—tersedia dalam{" "}
              <strong className="text-[#F7EFE6]">Box</strong>,{" "}
              <strong className="text-[#F7EFE6]">Whole Cake</strong>, dan{" "}
              <strong className="text-[#F7EFE6]">Hampers</strong> spesial.
            </p>

            <div className="hero-stagger mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={() => openOrderModal(null)}
                className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-gradient-to-r from-[#C89B6E] to-[#DFB78C] px-7 py-3.5 text-sm font-bold text-[#160D08] shadow-lg shadow-[#C89B6E]/25 transition hover:scale-[1.03]"
              >
                <ShoppingBag className="h-4 w-4" />
                Pre-Order Sekarang
              </button>
              <a
                href="#product"
                className="inline-flex items-center gap-2 rounded-full border border-[#C89B6E]/35 bg-[#22140D]/60 px-6 py-3.5 text-sm font-semibold text-[#F7EFE6] transition hover:border-[#DFB78C] hover:bg-[#331F14]"
              >
                Lihat Katalog Produk
                <ArrowRight className="h-4 w-4 text-[#DFB78C]" />
              </a>
            </div>
          </div>

          {/* 3D Interactive Cheesecake Showcase */}
          <div className="hero-3d-wrap lg:col-span-6">
            <div className="shimmer-border relative mx-auto aspect-square w-full max-w-[520px] overflow-hidden rounded-[2rem] bg-gradient-to-b from-[#2A1810]/90 via-[#1C100A]/95 to-[#160D08] shadow-2xl">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(223,183,140,0.16),transparent_65%)]" />
              <Cheesecake3D className="h-full w-full" />
            </div>
          </div>
        </div>

        {/* Kenapa Harus Membeli Produk Kami? */}
        <div className="reveal-section mx-auto mt-24 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="reveal-item text-center">
            <span className="text-xs font-semibold tracking-[0.22em] text-[#C89B6E] uppercase">
              Keunggulan Amoora
            </span>
            <h2 className="font-display mt-2 text-3xl font-bold text-[#F7EFE6] sm:text-4xl">
              Kenapa Harus Memilih Amoora?
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {REASONS.map((item) => (
              <div
                key={item.id}
                className="reveal-item glass-cocoa group rounded-3xl p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#DFB78C]/40"
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl bg-[#FCF8F3] p-1.5 shadow-inner">
                  <img
                    src={item.icon}
                    alt={item.title}
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                <h3 className="font-display text-xl font-bold text-[#DFB78C]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#EADBC8]/75">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 2. PRODUCT ==================== */}
      <section
        id="product"
        className="reveal-section relative border-t border-[#C89B6E]/15 bg-[#1C100A] py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="reveal-item flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-semibold tracking-[0.22em] text-[#C89B6E] uppercase">
                Koleksi Terbaru Amoora
              </span>
              <h2 className="font-display mt-2 text-4xl font-bold text-[#F7EFE6] sm:text-5xl">
                Katalog Produk
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#EADBC8]/75">
              Semua varian dipanggang segar setelah pesanan masuk dan dikemas
              rapi dengan stiker segel Amoora. Simpan di kulkas (2°C–5°C).
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {PRODUCTS.map((product) => (
              <article
                key={product.id}
                className="reveal-item shimmer-border group flex flex-col overflow-hidden rounded-3xl bg-[#22140D] transition-all duration-300 hover:-translate-y-1.5"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#160D08]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#22140D] via-transparent to-transparent opacity-70" />
                  <span className="absolute top-4 left-4 rounded-full border border-[#DFB78C]/40 bg-[#160D08]/80 px-3.5 py-1 text-xs font-semibold text-[#DFB78C] backdrop-blur-md">
                    {product.badge}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-2xl font-bold text-[#F7EFE6]">
                      {product.name}
                    </h3>
                  </div>

                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="font-display text-3xl font-bold text-[#DFB78C]">
                      {product.priceFormatted}
                    </span>
                    <span className="text-xs text-[#EADBC8]/65">
                      / {product.unit}
                    </span>
                  </div>

                  <p className="mt-1 text-xs font-medium text-[#C89B6E]">
                    Ukuran: {product.size}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[#EADBC8]/80">
                    {product.shortDesc}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#EADBC8]/65">
                    {product.fullDesc}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-[#C89B6E]/15 pt-4">
                    {product.highlights.map((hl, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-2 text-xs text-[#EADBC8]/85"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#C89B6E]" />
                        {hl}
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => openOrderModal(product)}
                    className="mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#C89B6E] to-[#DFB78C] px-5 py-3 text-sm font-bold text-[#160D08] transition hover:brightness-105"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Pesan {product.name.split(" ")[1] || "Sekarang"}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 3. SERVICE & CARA PRE-ORDER ==================== */}
      <section
        id="service"
        className="reveal-section relative border-t border-[#C89B6E]/15 py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="reveal-item text-center">
            <span className="text-xs font-semibold tracking-[0.22em] text-[#C89B6E] uppercase">
              Layanan Kami
            </span>
            <h2 className="font-display mt-2 text-4xl font-bold text-[#F7EFE6] sm:text-5xl">
              Layanan yang Ditawarkan
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-[#EADBC8]/75">
              Amoora tidak hanya menghadirkan kue, tetapi juga layanan yang
              memudahkan pelanggan—baik untuk individu, keluarga, komunitas,
              maupun pemberi hadiah.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((srv) => (
              <div
                key={srv.id}
                className="reveal-item glass-cocoa rounded-3xl p-6 transition hover:border-[#DFB78C]/40"
              >
                <div className="mb-5 flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl bg-[#FCF8F3] p-2">
                  <img
                    src={srv.icon}
                    alt={srv.title}
                    className="h-full w-full object-contain"
                  />
                </div>
                <h3 className="font-display text-xl font-bold text-[#F7EFE6]">
                  {srv.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#EADBC8]/75 sm:text-sm">
                  {srv.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Cara Pre-Order */}
          <div className="reveal-item shimmer-border mt-16 rounded-3xl bg-[#22140D]/90 p-6 sm:p-10">
            <div className="flex flex-col justify-between gap-4 border-b border-[#C89B6E]/20 pb-6 md:flex-row md:items-center">
              <div>
                <span className="text-xs font-semibold tracking-[0.2em] text-[#C89B6E] uppercase">
                  Alur Pemesanan
                </span>
                <h3 className="font-display mt-1 text-3xl font-bold text-[#F7EFE6]">
                  Cara Pre-Order di Amoora
                </h3>
              </div>
              <button
                onClick={() => openOrderModal(null)}
                className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-full border border-[#DFB78C]/40 bg-[#331F14] px-5 py-2.5 text-xs font-semibold text-[#DFB78C] transition hover:bg-[#4A2E1F]"
              >
                <MessageCircle className="h-4 w-4" />
                Hubungi Admin ({BRAND.whatsappDisplay})
              </button>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PREORDER_STEPS.map((st) => (
                <div key={st.step} className="relative">
                  <div className="font-display text-4xl font-bold text-[#C89B6E]/40">
                    {st.step}
                  </div>
                  <h4 className="mt-2 text-base font-bold text-[#DFB78C]">
                    {st.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#EADBC8]/75 sm:text-sm">
                    {st.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 4. ABOUT ==================== */}
      <section
        id="about"
        className="reveal-section relative overflow-hidden border-t border-[#C89B6E]/15 bg-[#1C100A] py-24"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="reveal-item relative lg:col-span-5">
            <div className="shimmer-border overflow-hidden rounded-3xl bg-[#22140D]">
              <img
                src="/images/hero-cheesecake.jpg"
                alt="Amoora Chocolava Cheesecake"
                className="about-parallax h-[420px] w-full scale-105 object-cover"
              />
            </div>
            <div className="glass-cocoa absolute -right-3 -bottom-5 max-w-[260px] rounded-2xl p-4 shadow-xl sm:right-4">
              <div className="text-[11px] font-semibold tracking-widest text-[#C89B6E] uppercase">
                Our Philosophy
              </div>
              <div className="font-display mt-1 text-xl font-bold text-[#F7EFE6]">
                {BRAND.philosophyTitle}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#EADBC8]/80">
                {BRAND.philosophyDesc}
              </p>
            </div>
          </div>

          <div className="reveal-item lg:col-span-7">
            <span className="text-xs font-semibold tracking-[0.22em] text-[#C89B6E] uppercase">
              Tentang Kami
            </span>
            <h2 className="font-display mt-2 text-4xl font-bold text-[#F7EFE6] sm:text-5xl">
              Mengenal Amoora
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#EADBC8]/85 sm:text-base">
              Amoora hadir dengan semangat menghadirkan dessert yang jujur
              bahannya dan menyenangkan dinikmati. Ide kami sederhana: kenapa
              harus memilih antara cokelat dan keju kalau keduanya bisa menyatu?
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#EADBC8]/75 sm:text-base">
              Cheesecake panggang yang lembut kami padukan dengan ganache cokelat
              tebal dan sedikit kakao, lalu dibuat segar setelah ada pesanan,
              tanpa pengawet. Amoora dirintis oleh{" "}
              <strong className="text-[#DFB78C]">{BRAND.owner}</strong> sebagai
              usaha kuliner berbasis Pre-Order melalui Instagram dan WhatsApp.
            </p>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#C89B6E]/20 bg-[#22140D]/70 p-5">
                <h3 className="font-display text-2xl font-bold text-[#DFB78C]">
                  Our Vision
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#EADBC8]/80 sm:text-sm">
                  Menjadi brand dessert pilihan anak muda dan keluarga yang
                  dikenal karena rasa, kesegaran, dan tampilan kuenya.
                </p>
              </div>

              <div className="rounded-2xl border border-[#C89B6E]/20 bg-[#22140D]/70 p-5">
                <h3 className="font-display text-2xl font-bold text-[#DFB78C]">
                  Our Mission
                </h3>
                <ul className="mt-2 space-y-1.5 text-xs text-[#EADBC8]/80">
                  {ABOUT_MISSIONS.map((m, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C89B6E]" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 5. VIDEO ==================== */}
      <section
        id="video"
        className="reveal-section relative border-t border-[#C89B6E]/15 py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="reveal-item text-center">
            <span className="text-xs font-semibold tracking-[0.22em] text-[#C89B6E] uppercase">
              Watch Our Stories
            </span>
            <h2 className="font-display mt-2 text-4xl font-bold text-[#F7EFE6] sm:text-5xl">
              Taste the Layers Through Videos
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-[#EADBC8]/75">
              Saksikan dua lapis Amoora lewat video proses pembuatan cheesecake
              dan review dari pelanggan. Discover, Taste, and Enjoy Amoora!
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {/* Video 1: YouTube Embed */}
            <div className="reveal-item shimmer-border overflow-hidden rounded-3xl bg-[#22140D]">
              <div className="relative aspect-video bg-[#160D08]">
                {playYoutube ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${VIDEOS[0].embedId}?autoplay=1`}
                    title={VIDEOS[0].title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                ) : (
                  <button
                    onClick={() => setPlayYoutube(true)}
                    className="group relative h-full w-full cursor-pointer overflow-hidden text-left"
                  >
                    <img
                      src={VIDEOS[0].thumbnail}
                      alt={VIDEOS[0].title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/45 transition group-hover:bg-black/30">
                      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-[#C89B6E] to-[#DFB78C] text-[#160D08] shadow-xl transition group-hover:scale-110">
                        <Play className="ml-1 h-7 w-7 fill-current" />
                      </span>
                    </div>
                  </button>
                )}
              </div>
              <div className="p-6">
                <span className="text-xs font-semibold tracking-wider text-[#C89B6E] uppercase">
                  {VIDEOS[0].label}
                </span>
                <h3 className="font-display mt-1 text-2xl font-bold text-[#F7EFE6]">
                  {VIDEOS[0].title}
                </h3>
                <p className="mt-2 text-sm text-[#EADBC8]/75">
                  {VIDEOS[0].desc}
                </p>
                <a
                  href={VIDEOS[0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#DFB78C] hover:underline"
                >
                  Buka di YouTube <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Video 2: YouTube Embed */}
            <div className="reveal-item shimmer-border flex flex-col overflow-hidden rounded-3xl bg-[#22140D]">
              <div className="relative aspect-video overflow-hidden bg-[#160D08]">
                {playYoutube2 ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${VIDEOS[1].embedId}?autoplay=1`}
                    title={VIDEOS[1].title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                ) : (
                  <button
                    onClick={() => setPlayYoutube2(true)}
                    className="group relative h-full w-full cursor-pointer overflow-hidden text-left"
                  >
                    <img
                      src={VIDEOS[1].thumbnail}
                      alt={VIDEOS[1].title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/45 transition group-hover:bg-black/30">
                      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-[#C89B6E] to-[#DFB78C] text-[#160D08] shadow-xl transition group-hover:scale-110">
                        <Play className="ml-1 h-7 w-7 fill-current" />
                      </span>
                    </div>
                  </button>
                )}
              </div>
              <div className="p-6">
                <span className="text-xs font-semibold tracking-wider text-[#C89B6E] uppercase">
                  {VIDEOS[1].label}
                </span>
                <h3 className="font-display mt-1 text-2xl font-bold text-[#F7EFE6]">
                  {VIDEOS[1].title}
                </h3>
                <p className="mt-2 text-sm text-[#EADBC8]/75">
                  {VIDEOS[1].desc}
                </p>
                <a
                  href={VIDEOS[1].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#DFB78C] hover:underline"
                >
                  Buka di YouTube <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 6. NEWS ==================== */}
      <section
        id="news"
        className="reveal-section relative border-t border-[#C89B6E]/15 bg-[#1C100A] py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="reveal-item flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-semibold tracking-[0.22em] text-[#C89B6E] uppercase">
                Amoora Journal
              </span>
              <h2 className="font-display mt-2 text-4xl font-bold text-[#F7EFE6] sm:text-5xl">
                News &amp; Artikel
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#EADBC8]/75">
              Panduan menikmati cheesecake agar selalu segar dan cerita di balik
              perpaduan cokelat dan keju.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {NEWS_ARTICLES.map((article) => (
              <article
                key={article.id}
                className="reveal-item shimmer-border group flex flex-col overflow-hidden rounded-3xl bg-[#22140D]"
              >
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#22140D] via-transparent to-transparent" />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <div className="flex items-center justify-between text-xs text-[#C89B6E]">
                    <span className="font-semibold tracking-wider uppercase">
                      {article.tag}
                    </span>
                    <span className="flex items-center gap-1 text-[#EADBC8]/65">
                      <Clock className="h-3.5 w-3.5" />
                      {article.readTime}
                    </span>
                  </div>
                  <h3 className="font-display mt-3 text-2xl font-bold leading-snug text-[#F7EFE6] sm:text-3xl">
                    {article.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#EADBC8]/75">
                    {article.excerpt}
                  </p>
                  <button
                    onClick={() => setActiveArticle(article)}
                    className="mt-6 inline-flex w-fit cursor-pointer items-center gap-2 text-sm font-semibold text-[#DFB78C] transition hover:gap-3"
                  >
                    Baca Selengkapnya <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 7. CONTACT ==================== */}
      <section
        id="contact"
        className="reveal-section relative border-t border-[#C89B6E]/15 py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="reveal-item shimmer-border grid gap-10 rounded-3xl bg-[#22140D] p-8 sm:p-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="text-xs font-semibold tracking-[0.22em] text-[#C89B6E] uppercase">
                Get In Touch
              </span>
              <h2 className="font-display mt-2 text-4xl font-bold text-[#F7EFE6] sm:text-5xl">
                Hubungi Tim Amoora
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#EADBC8]/80 sm:text-base">
                Kami senang dapat terhubung dengan Anda. Untuk informasi produk,
                pemesanan Pre-Order, hampers, kerja sama, maupun pertanyaan
                lainnya, silakan hubungi kami melalui kontak berikut.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  onClick={() => openOrderModal(null)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#C89B6E] to-[#DFB78C] px-6 py-3 text-sm font-bold text-[#160D08] transition hover:brightness-105"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat WhatsApp
                </button>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#C89B6E]/35 bg-[#160D08]/60 px-5 py-3 text-sm font-semibold text-[#F7EFE6] transition hover:border-[#DFB78C]"
                >
                  <Instagram className="h-4 w-4 text-[#DFB78C]" />
                  {BRAND.instagramHandle}
                </a>
                <a
                  href={BRAND.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#C89B6E]/35 bg-[#160D08]/60 px-5 py-3 text-sm font-semibold text-[#F7EFE6] transition hover:border-[#DFB78C]"
                >
                  <ExternalLink className="h-4 w-4 text-[#DFB78C]" />
                  TikTok {BRAND.tiktokHandle}
                </a>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
              <div className="rounded-2xl border border-[#C89B6E]/20 bg-[#160D08]/75 p-5">
                <MapPin className="h-5 w-5 text-[#DFB78C]" />
                <div className="mt-3 text-xs font-semibold tracking-wider text-[#C89B6E] uppercase">
                  Alamat
                </div>
                <p className="mt-1 text-sm text-[#EADBC8]/85">{BRAND.address}</p>
                <a
                  href={BRAND.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#DFB78C] hover:underline"
                >
                  Buka Google Maps <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              <div className="rounded-2xl border border-[#C89B6E]/20 bg-[#160D08]/75 p-5">
                <Clock className="h-5 w-5 text-[#DFB78C]" />
                <div className="mt-3 text-xs font-semibold tracking-wider text-[#C89B6E] uppercase">
                  Jam Layanan Admin
                </div>
                <p className="mt-1 text-sm text-[#EADBC8]/85">
                  {BRAND.adminHours}
                </p>
                <p className="mt-2 text-xs text-[#EADBC8]/60">
                  WhatsApp: {BRAND.whatsappDisplay}
                </p>
              </div>

              <div className="rounded-2xl border border-[#C89B6E]/20 bg-[#160D08]/75 p-5">
                <Mail className="h-5 w-5 text-[#DFB78C]" />
                <div className="mt-3 text-xs font-semibold tracking-wider text-[#C89B6E] uppercase">
                  Email
                </div>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="mt-1 block text-sm text-[#EADBC8]/85 hover:text-[#DFB78C]"
                >
                  {BRAND.email}
                </a>
              </div>

              <div className="rounded-2xl border border-[#C89B6E]/20 bg-[#160D08]/75 p-5">
                <Instagram className="h-5 w-5 text-[#DFB78C]" />
                <div className="mt-3 text-xs font-semibold tracking-wider text-[#C89B6E] uppercase">
                  Media Sosial
                </div>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 flex items-center gap-1.5 text-sm text-[#EADBC8]/85 hover:text-[#DFB78C]"
                >
                  Instagram: {BRAND.instagramHandle}
                  <ExternalLink className="h-3 w-3 shrink-0" />
                </a>
                <a
                  href={BRAND.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 flex items-center gap-1.5 text-sm text-[#EADBC8]/85 hover:text-[#DFB78C]"
                >
                  TikTok: {BRAND.tiktokHandle}
                  <ExternalLink className="h-3 w-3 shrink-0" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== FOOTER ==================== */}
      <footer className="border-t border-[#C89B6E]/15 bg-[#120A06] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div className="flex items-center gap-3">
            <img
              src="/images/logo-amoora.png"
              alt={BRAND.name}
              className="h-9 w-9 rounded-full border border-[#C89B6E]/30 object-cover"
            />
            <div>
              <div className="font-display text-base font-bold text-[#F7EFE6]">
                {BRAND.name}
              </div>
              <div className="text-xs text-[#EADBC8]/60">
                {BRAND.philosophyTitle}
              </div>
            </div>
          </div>

          <div className="text-xs text-[#EADBC8]/60">
            © {new Date().getFullYear()} {BRAND.name} • Oleh{" "}
            <span className="text-[#DFB78C]">{BRAND.owner}</span>
          </div>
        </div>
      </footer>

      <PreOrderModal
        isOpen={orderModalOpen}
        initialProduct={selectedProduct}
        onClose={() => setOrderModalOpen(false)}
      />

      <ArticleModal
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
      />
    </div>
  );
}


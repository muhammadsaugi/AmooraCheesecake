import { useState, useEffect } from "react";
import { Menu, X, ShoppingBag } from "lucide-react";
import { BRAND, NAV_LINKS } from "../data/amooraData";

export default function Navbar({ onOpenOrder }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      const offsets = NAV_LINKS.map((link) => {
        const el = document.getElementById(link.id);
        if (!el) return { id: link.id, top: Infinity };
        return { id: link.id, top: Math.abs(el.getBoundingClientRect().top - 120) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0]) setActiveId(offsets[0].id);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-[#C89B6E]/20 bg-[#160D08]/88 py-3 backdrop-blur-xl shadow-lg shadow-black/30"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#home" className="group flex items-center gap-3">
          <img
            src="/images/logo-amoora.png"
            alt={BRAND.name}
            className="h-11 w-11 rounded-full border border-[#C89B6E]/40 object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div>
            <span className="font-display block text-xl font-bold tracking-wide text-[#F7EFE6]">
              AMOORA
            </span>
            <span className="block text-[10px] font-medium tracking-[0.22em] text-[#C89B6E] uppercase">
              Chocolava Cheesecake
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-[#DFB78C]"
                    : "text-[#EADBC8]/80 hover:text-[#F7EFE6]"
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute inset-x-4 bottom-1 h-0.5 rounded-full bg-[#C89B6E]" />
                )}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            onClick={() => onOpenOrder(null)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#C89B6E] to-[#DFB78C] px-5 py-2.5 text-sm font-semibold text-[#160D08] shadow-md shadow-[#C89B6E]/20 transition-all hover:scale-[1.03] hover:shadow-lg hover:shadow-[#C89B6E]/30"
          >
            <ShoppingBag className="h-4 w-4" />
            Pre-Order PO
          </button>
        </div>

        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-[#C89B6E]/30 bg-[#22140D]/80 p-2 text-[#F7EFE6] lg:hidden"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#C89B6E]/20 bg-[#160D08]/95 px-4 py-4 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMobileOpen(false)}
                className={`rounded-xl px-4 py-2.5 text-sm font-medium ${
                  activeId === link.id
                    ? "bg-[#331F14] text-[#DFB78C]"
                    : "text-[#EADBC8]"
                }`}
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={() => {
                setMobileOpen(false);
                onOpenOrder(null);
              }}
              className="mt-2 inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#C89B6E] to-[#DFB78C] px-4 py-3 text-sm font-semibold text-[#160D08]"
            >
              <ShoppingBag className="h-4 w-4" />
              Pre-Order via WhatsApp
            </button>
          </div>
        </div>
      )}
    </header>
  );
}


"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useRegistration } from "./RegistrationContext";

const NAV_LINKS = [
  { href: "/events", label: "EVENTS" },
  { href: "/schedule", label: "SCHEDULE" },
  { href: "/#passes", label: "PASSES" },
  { href: "/#faq", label: "FAQ" },
];

function NstLogoBadge() {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <span
        aria-label="Newton School of Technology"
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/20 bg-white/[0.08] backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]"
      >
        <svg viewBox="0 0 32 32" className="h-5 w-5" aria-hidden="true">
          <path
            d="M7 24V8h3.4l8.2 10.6V8H22v16h-3.2L10.4 13.1V24H7Z"
            fill="#F5F3EF"
          />
          <circle cx="24.5" cy="9.5" r="2.6" fill="#E50914" />
        </svg>
      </span>
    );
  }

  return (
    <img
      src="/nst-logo.png"
      alt="Newton School of Technology"
      width={32}
      height={32}
      onError={() => setImgFailed(true)}
      className="h-8 w-8 shrink-0 rounded-lg object-contain border border-white/15 bg-white/[0.06] backdrop-blur-md p-0.5"
    />
  );
}

export function Header() {
  const pathname = usePathname();
  const { openRegistration } = useRegistration();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [drawerOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? "bg-[#0B0910]/70 backdrop-blur-2xl border-b border-white/[0.12] shadow-[inset_0_-1px_0_rgba(255,255,255,0.06),0_12px_36px_rgba(0,0,0,0.45)]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        {/* Top storm-cloud mist gradient blending seamlessly into hero (fades out when solid scrolled) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 h-28 overflow-hidden transition-opacity duration-500 ${
            scrolled ? "opacity-0" : "opacity-100"
          }`}
          style={{
            background:
              "linear-gradient(to bottom, rgba(6,5,10,0.92) 0%, rgba(16,8,14,0.45) 55%, transparent 100%)",
          }}
        >
          {/* Drifting storm-cloud wisps across very top edge */}
          <div
            className="animate-nav-cloud-a absolute -left-[12%] -top-4 h-20 w-[56vw] rounded-full blur-2xl opacity-55"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(32, 12, 22, 0.9) 0%, rgba(14, 8, 18, 0.45) 55%, transparent 80%)",
            }}
          />
          <div
            className="animate-nav-cloud-b absolute -right-[10%] -top-3 h-18 w-[50vw] rounded-full blur-2xl opacity-50"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(46, 10, 18, 0.85) 0%, rgba(10, 8, 16, 0.4) 58%, transparent 82%)",
            }}
          />
          {/* Ultra-faint crackling crimson bottom mist edge pulsing with distant lightning */}
          <div
            className="animate-nav-lightning-edge absolute inset-x-[12%] bottom-9 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(229, 9, 20, 0.55) 36%, rgba(255, 228, 230, 0.65) 50%, rgba(229, 9, 20, 0.55) 64%, transparent 100%)",
              boxShadow: "0 0 18px rgba(229, 9, 20, 0.55)",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto flex h-16 sm:h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
          {/* Left NST Logo + Wordmark */}
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 whitespace-nowrap"
            aria-label="NST Events Home"
          >
            <NstLogoBadge />
            <span className="font-sans text-[12px] sm:text-[13px] font-semibold tracking-[0.22em] uppercase text-[#F5F3EF]">
              NST EVENTS
            </span>
          </Link>

          {/* Centered Tracked Mono Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-9"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="hover-nav-link font-mono text-[11px] tracking-[0.24em] uppercase text-white/75"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Minimal Register Button with Lightning-Glint Hover Sweep */}
          <div className="hidden md:flex items-center shrink-0">
            <button
              type="button"
              onClick={() => openRegistration()}
              className="btn-nav-glint relative overflow-hidden rounded-full border border-white/20 px-5 py-2 font-mono text-[11px] font-medium tracking-[0.22em] uppercase text-[#F5F3EF] cursor-pointer"
            >
              <span className="relative z-10">REGISTER</span>
            </button>
          </div>

          {/* Mobile Menu Toggle (min 44x44px) */}
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open menu"
            aria-expanded={drawerOpen}
            aria-controls="mobile-fullscreen-drawer"
            className="md:hidden inline-flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-[#F5F3EF] cursor-pointer"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Full-Screen Dark Slide Drawer (< 768px) */}
      <div
        id="mobile-fullscreen-drawer"
        aria-hidden={!drawerOpen}
        className={`md:hidden fixed inset-0 z-[70] flex flex-col bg-[#0B0910]/70 backdrop-blur-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          drawerOpen
            ? "translate-x-0 pointer-events-auto"
            : "translate-x-full pointer-events-none"
        }`}
      >
        <div className="flex h-20 items-center justify-between px-6 border-b border-white/10">
          <span className="flex items-center gap-2.5">
            <NstLogoBadge />
            <span className="font-sans text-[13px] font-semibold tracking-[0.2em] uppercase text-[#F5F3EF]">
              NST EVENTS
            </span>
          </span>

          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close menu"
            className="inline-flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[#F5F3EF] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav
          aria-label="Mobile navigation"
          className="flex flex-1 flex-col justify-center px-6 space-y-3"
        >
          {[...NAV_LINKS, { href: "/merch", label: "MERCH" }].map((link, idx) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setDrawerOpen(false)}
              className="glass-panel flex items-baseline gap-4 rounded-3xl px-6 py-5 text-[#F5F3EF]"
            >
              <span className="font-mono text-[11px] tracking-[0.2em] text-white/45">
                0{idx + 1}
              </span>
              <span className="text-2xl font-medium tracking-[-0.02em]">
                {link.label.charAt(0) + link.label.slice(1).toLowerCase()}
              </span>
            </Link>
          ))}
        </nav>

        <div className="p-6 border-t border-white/10">
          <button
            type="button"
            onClick={() => {
              setDrawerOpen(false);
              openRegistration();
            }}
            className="btn-editorial-primary w-full min-h-[52px] rounded-full font-mono text-xs font-semibold tracking-[0.22em] uppercase cursor-pointer"
          >
            REGISTER
          </button>
          <p className="mt-4 text-center font-mono text-[10px] tracking-[0.2em] uppercase text-white/45">
            NEWTON SCHOOL OF TECHNOLOGY • PUNE
          </p>
        </div>
      </div>
    </>
  );
}

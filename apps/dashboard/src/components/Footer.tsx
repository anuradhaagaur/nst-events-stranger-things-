import Link from "next/link";

export function Footer() {
  return (
    <footer className="relative overflow-x-clip bg-[#101016] text-[#F5F3EF]">
      {/* Animated crimson top horizon glow line */}
      <div className="mx-auto max-w-6xl px-8">
        <div className="footer-horizon-glow w-full" aria-hidden="true" />
      </div>

      {/* Ambient glow bleeding behind footer card */}
      <div
        aria-hidden="true"
        className="animate-orb-a pointer-events-none absolute left-1/2 bottom-0 h-[280px] w-[640px] -translate-x-1/2 rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(155, 22, 42, 0.22) 0%, rgba(88, 70, 140, 0.14) 55%, transparent 78%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 pt-10 pb-14 sm:pt-12 sm:pb-16">
        <div className="glass-panel rounded-3xl p-8 sm:p-10">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-6 space-y-4">
              <Link href="/" className="inline-flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="animate-open-dot h-2 w-2 rounded-full bg-[#E50914] shadow-[0_0_10px_rgba(229,9,20,0.85)]"
                />
                <span className="text-[13px] font-semibold tracking-[0.2em] uppercase text-[#F5F3EF]">
                  NST EVENTS
                </span>
              </Link>
              <p className="max-w-sm text-sm leading-relaxed text-white/65">
                Year-round hackathons, cultural nights, sports, and campus
                stories hosted by students at Newton School of Technology, Pune
                Campus.
              </p>
            </div>

            <div className="md:col-span-2 space-y-3">
              <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-white/48">
                INDEX
              </p>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link href="/events" className="hover-nav-link text-white/75">
                    Events
                  </Link>
                </li>
                <li>
                  <Link href="/schedule" className="hover-nav-link text-white/75">
                    Schedule
                  </Link>
                </li>
                <li>
                  <Link href="/#passes" className="hover-nav-link text-white/75">
                    Passes
                  </Link>
                </li>
                <li>
                  <Link href="/merch" className="hover-nav-link text-white/75">
                    Merch
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-white/48">
                PUNE CAMPUS
              </p>
              <p className="text-sm text-white/75 leading-relaxed">
                Newton School of Technology
                <br />
                Pune, Maharashtra, India
              </p>
              <p className="font-mono text-xs tracking-[0.12em] text-white/60">
                events@nstevents.in
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-white/12 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-white/48">
              © 2027 NST EVENTS • PUNE CAMPUS
            </p>
            <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-white/42">
              18.5204° N, 73.8567° E
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

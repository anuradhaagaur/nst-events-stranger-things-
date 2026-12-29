import type { CampusEvent } from "@/lib/events";

interface EventArtworkProps {
  artworkKey: CampusEvent["artworkKey"];
  className?: string;
}

const GRAIN_BG =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 220 220' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='fg'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23fg)'/%3E%3C/svg%3E\")";

const HACKATHON_CODE_ROWS = [
  { w: "42%", c: "rgba(255, 86, 94, 0.42)", indent: "0%" },
  { w: "68%", c: "rgba(245, 243, 239, 0.24)", indent: "6%" },
  { w: "54%", c: "rgba(34, 211, 238, 0.34)", indent: "12%" },
  { w: "76%", c: "rgba(245, 243, 239, 0.18)", indent: "12%" },
  { w: "36%", c: "rgba(229, 9, 20, 0.48)", indent: "6%" },
  { w: "62%", c: "rgba(245, 243, 239, 0.22)", indent: "0%" },
  { w: "48%", c: "rgba(34, 211, 238, 0.28)", indent: "6%" },
  { w: "70%", c: "rgba(255, 92, 98, 0.36)", indent: "12%" },
  { w: "32%", c: "rgba(245, 243, 239, 0.16)", indent: "6%" },
  { w: "58%", c: "rgba(229, 9, 20, 0.32)", indent: "0%" },
];

export function EventArtwork({ artworkKey, className = "" }: EventArtworkProps) {
  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-[#09060D] select-none ${className}`}
      aria-hidden="true"
    >
      {artworkKey === "hackathon" && (
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 92% 76% at 50% 34%, #281532 0%, #130B1B 48%, #07050B 100%)",
          }}
        >
          {/* Soft crimson & indigo terminal depth glow */}
          <div
            className="absolute left-[18%] top-[18%] h-[62%] w-[72%] rounded-full blur-[56px] opacity-65"
            style={{
              background:
                "radial-gradient(circle, rgba(229, 9, 20, 0.56) 0%, rgba(120, 22, 48, 0.24) 55%, transparent 78%)",
            }}
          />
          <div
            className="absolute right-[-6%] top-[6%] h-[50%] w-[56%] rounded-full blur-[60px] opacity-52"
            style={{ background: "radial-gradient(circle, #4338ca 0%, transparent 74%)" }}
          />

          {/* Moody angled terminal / glowing code texture in soft depth-of-field */}
          <div
            className="absolute inset-x-[8%] top-[14%] bottom-[30%] overflow-hidden opacity-78"
            style={{
              transform: "perspective(520px) rotateY(-12deg) rotateX(6deg)",
              filter: "blur(0.45px)",
            }}
          >
            <div className="space-y-2.5 px-2 pt-3">
              {HACKATHON_CODE_ROWS.map((row, idx) => (
                <div
                  key={idx}
                  className="h-[3px] rounded-full"
                  style={{
                    width: row.w,
                    marginLeft: row.indent,
                    backgroundColor: row.c,
                    boxShadow: idx % 3 === 0 ? `0 0 8px ${row.c}` : undefined,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Crisp terminal light horizon bars */}
          <div
            className="absolute inset-x-[10%] top-[44%] h-px opacity-38"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(229, 9, 20, 0.85) 36%, rgba(34, 211, 238, 0.6) 68%, transparent 100%)",
            }}
          />

          {/* Pinpoint warm amber & cyan bokeh */}
          <div className="absolute left-[14%] top-[24%] h-2.5 w-2.5 rounded-full bg-[#22D3EE]/80 blur-[2px]" />
          <div className="absolute right-[18%] top-[36%] h-3.5 w-3.5 rounded-full bg-[#FF4D58]/70 blur-[3px]" />
          <div className="absolute left-[72%] top-[20%] h-2 w-2 rounded-full bg-[#FBBF24]/65 blur-[2px]" />
        </div>
      )}

      {artworkKey === "cultural" && (
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 95% 82% at 50% 60%, #4A0F1C 0%, #200A1D 52%, #08060D 100%)",
          }}
        >
          {/* Warm crimson & amber volumetric spotlight cones cutting through haze */}
          <div
            className="absolute -top-10 left-[8%] h-[116%] w-28 -rotate-[18deg] blur-[22px] opacity-68"
            style={{
              background:
                "linear-gradient(180deg, rgba(255, 214, 168, 0.9) 0%, rgba(229, 9, 20, 0.44) 48%, transparent 90%)",
            }}
          />
          <div
            className="absolute -top-14 left-[39%] h-[120%] w-36 rotate-[2deg] blur-[24px] opacity-65"
            style={{
              background:
                "linear-gradient(180deg, rgba(255, 118, 102, 0.92) 0%, rgba(168, 15, 24, 0.45) 50%, transparent 90%)",
            }}
          />
          <div
            className="absolute -top-10 right-[6%] h-[116%] w-28 rotate-[19deg] blur-[22px] opacity-60"
            style={{
              background:
                "linear-gradient(180deg, rgba(216, 158, 255, 0.78) 0%, rgba(184, 16, 26, 0.38) 46%, transparent 90%)",
            }}
          />

          {/* Stage truss pinpoint fixtures */}
          <div className="absolute inset-x-[12%] top-[10%] flex items-center justify-between opacity-75">
            {["#FFE2BE", "#FF545E", "#FFD6B0", "#FF3B47", "#E9D5FF"].map((col, i) => (
              <span
                key={i}
                className="h-2.5 w-2.5 rounded-full blur-[2px]"
                style={{ backgroundColor: col, boxShadow: `0 0 18px ${col}` }}
              />
            ))}
          </div>

          {/* Warm concert bokeh flares & silhouetted crowd horizon */}
          <div className="absolute left-[22%] top-[44%] h-12 w-12 rounded-full bg-[#FF6E62]/30 blur-[12px]" />
          <div className="absolute right-[26%] top-[36%] h-16 w-16 rounded-full bg-[#FBBF24]/24 blur-[16px]" />
          <div className="absolute left-[48%] top-[46%] h-20 w-20 -translate-x-1/2 rounded-full bg-[#E50914]/38 blur-[18px]" />

          <div
            className="absolute inset-x-[-6%] bottom-[28%] h-14 opacity-72 blur-[1.2px]"
            style={{
              background:
                "radial-gradient(ellipse 14px 20px at 8% 100%, #09050B 95%, transparent 100%), radial-gradient(ellipse 18px 26px at 18% 100%, #09050B 95%, transparent 100%), radial-gradient(ellipse 15px 22px at 29% 100%, #09050B 95%, transparent 100%), radial-gradient(ellipse 20px 30px at 42% 100%, #09050B 95%, transparent 100%), radial-gradient(ellipse 16px 24px at 54% 100%, #09050B 95%, transparent 100%), radial-gradient(ellipse 19px 28px at 67% 100%, #09050B 95%, transparent 100%), radial-gradient(ellipse 15px 22px at 78% 100%, #09050B 95%, transparent 100%), radial-gradient(ellipse 18px 25px at 90% 100%, #09050B 95%, transparent 100%)",
            }}
          />
        </div>
      )}

      {artworkKey === "esports" && (
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 92% 76% at 50% 42%, #24101C 0%, #100D1E 54%, #07060B 100%)",
          }}
        >
          {/* High-contrast arena crimson left + icy cyan right rim glow */}
          <div
            className="absolute -left-10 top-[18%] h-[62%] w-[78%] rounded-full blur-[54px] opacity-72"
            style={{ background: "radial-gradient(circle, rgba(229, 9, 20, 0.78) 0%, transparent 72%)" }}
          />
          <div
            className="absolute -right-10 top-[24%] h-[54%] w-[68%] rounded-full blur-[58px] opacity-48"
            style={{ background: "radial-gradient(circle, rgba(34, 211, 238, 0.48) 0%, transparent 72%)" }}
          />

          {/* Glowing laser-red horizon lines spanning arena depth */}
          <div className="absolute inset-x-0 top-[34%] space-y-3.5 opacity-78">
            <div
              className="mx-auto h-px w-[92%]"
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, rgba(255, 58, 68, 0.75) 35%, rgba(255, 232, 224, 0.9) 50%, rgba(34, 211, 238, 0.65) 68%, transparent 100%)",
                boxShadow: "0 0 14px rgba(229, 9, 20, 0.75)",
              }}
            />
            <div
              className="mx-auto h-px w-[74%] opacity-65"
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, rgba(229, 9, 20, 0.9) 50%, transparent 100%)",
              }}
            />
            <div
              className="mx-auto h-px w-[52%] opacity-48"
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, rgba(255, 72, 82, 0.85) 50%, transparent 100%)",
              }}
            />
          </div>

          {/* Perspective receding floor reflections */}
          <div
            className="absolute inset-x-[-20%] top-[46%] bottom-[16%] opacity-38"
            style={{
              transform: "perspective(360px) rotateX(62deg)",
              backgroundImage:
                "linear-gradient(to right, rgba(229, 9, 20, 0.48) 1px, transparent 1px), linear-gradient(to bottom, rgba(229, 9, 20, 0.35) 1px, transparent 1px)",
              backgroundSize: "44px 32px",
              maskImage:
                "linear-gradient(to bottom, transparent 0%, black 42%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, transparent 0%, black 42%, transparent 100%)",
            }}
          />

          {/* Twin anamorphic station glares */}
          <div className="absolute left-[22%] top-[33%] h-3 w-3 rounded-full bg-white/85 blur-[3px]" />
          <div className="absolute right-[24%] top-[33%] h-3 w-3 rounded-full bg-[#22D3EE]/85 blur-[3px]" />
        </div>
      )}

      {artworkKey === "sports" && (
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 92% 76% at 50% 42%, #18233A 0%, #0F101E 54%, #07060B 100%)",
          }}
        >
          {/* Silhouetted stadium floodlight masts */}
          <div className="absolute left-[14%] top-[8%] h-[46%] w-[3px] bg-[#06060A]/85">
            <span className="absolute -left-3 -top-1 h-2.5 w-7 rounded-sm bg-[#E6F4FF] shadow-[0_0_26px_rgba(220,242,255,0.95)]" />
          </div>
          <div className="absolute right-[14%] top-[8%] h-[46%] w-[3px] bg-[#06060A]/85">
            <span className="absolute -left-3 -top-1 h-2.5 w-7 rounded-sm bg-[#FFDCD6] shadow-[0_0_26px_rgba(229,9,20,0.9)]" />
          </div>

          {/* Piercing diagonal stadium light beams through dark night mist */}
          <div
            className="absolute -top-12 -left-4 h-[118%] w-36 -rotate-[24deg] blur-[24px] opacity-68"
            style={{
              background:
                "linear-gradient(180deg, rgba(232, 245, 255, 0.92) 0%, rgba(56, 189, 248, 0.28) 44%, transparent 90%)",
            }}
          />
          <div
            className="absolute -top-12 -right-4 h-[118%] w-36 rotate-[24deg] blur-[24px] opacity-64"
            style={{
              background:
                "linear-gradient(180deg, rgba(255, 224, 214, 0.88) 0%, rgba(229, 9, 20, 0.42) 46%, transparent 90%)",
            }}
          />

          {/* Damp court mist glow & horizon rim line */}
          <div
            className="absolute inset-x-0 bottom-[32%] h-px opacity-38"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(226, 238, 255, 0.65) 35%, rgba(229, 9, 20, 0.72) 70%, transparent 100%)",
            }}
          />
          <div
            className="absolute inset-x-0 bottom-[20%] h-40 blur-[40px] opacity-72"
            style={{
              background:
                "radial-gradient(ellipse 80% 62% at 50% 60%, rgba(229, 9, 20, 0.4) 0%, rgba(180, 216, 255, 0.24) 48%, transparent 82%)",
            }}
          />
        </div>
      )}

      {artworkKey === "design" && (
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 90% 80% at 44% 38%, #470E18 0%, #1A0A14 52%, #08060B 100%)",
          }}
        >
          {/* Darkroom enlarger soft crimson bloom */}
          <div
            className="absolute left-1/2 top-[28%] h-64 w-64 -translate-x-1/2 rounded-full blur-[54px] opacity-78"
            style={{
              background:
                "radial-gradient(circle, rgba(255, 58, 66, 0.78) 0%, rgba(168, 15, 24, 0.35) 52%, transparent 78%)",
            }}
          />
          {/* Tilted translucent contact-sheet frames */}
          <div className="absolute left-[18%] top-[20%] h-24 w-32 -rotate-[12deg] rounded-lg border border-white/18 bg-white/[0.04] backdrop-blur-sm" />
          <div className="absolute right-[16%] top-[30%] h-20 w-28 rotate-[10deg] rounded-lg border border-red-400/28 bg-[#E50914]/12 backdrop-blur-sm" />
          {/* Prism spectral caustic bokeh */}
          <div
            className="absolute right-[14%] top-[44%] h-32 w-32 rounded-full blur-[30px] opacity-48"
            style={{ background: "radial-gradient(circle, #22d3ee 0%, transparent 72%)" }}
          />
          <div
            className="absolute left-[18%] bottom-[32%] h-28 w-28 rounded-full blur-[28px] opacity-42"
            style={{ background: "radial-gradient(circle, #fbbf24 0%, transparent 72%)" }}
          />
        </div>
      )}

      {artworkKey === "robotics" && (
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 92% 76% at 54% 44%, #1A1426 0%, #0E0E1C 52%, #07060B 100%)",
          }}
        >
          {/* Piercing crimson optical flare through cool lab mist */}
          <div
            className="absolute left-[56%] top-[36%] h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[40px] opacity-84"
            style={{
              background:
                "radial-gradient(circle, rgba(255, 42, 54, 0.94) 0%, rgba(168, 15, 24, 0.42) 48%, transparent 76%)",
            }}
          />
          <div
            className="absolute inset-x-0 top-[36%] h-[2px] -translate-y-1/2 opacity-75"
            style={{
              background:
                "linear-gradient(90deg, transparent 8%, rgba(229, 9, 20, 0.85) 54%, rgba(255, 232, 224, 0.95) 56%, transparent 94%)",
              boxShadow: "0 0 18px rgba(229, 9, 20, 0.72)",
            }}
          />
          {/* Soft concentric optical aperture halo */}
          <div className="absolute left-[56%] top-[36%] h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full border border-red-400/25" />
          <div className="absolute left-[56%] top-[36%] h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />
          <div
            className="absolute -left-10 bottom-[26%] h-44 w-52 rounded-full blur-[50px] opacity-52"
            style={{ background: "radial-gradient(circle, #38bdf8 0%, transparent 72%)" }}
          />
        </div>
      )}

      {/* Subtle 35mm analog film grain texture */}
      <div
        className="absolute inset-0 opacity-[0.18] mix-blend-overlay"
        style={{
          backgroundImage: GRAIN_BG,
          backgroundSize: "190px 190px",
        }}
      />

      {/* Soft cinematic perimeter vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 84% 78% at 50% 42%, transparent 30%, rgba(6, 4, 10, 0.65) 100%)",
        }}
      />
    </div>
  );
}

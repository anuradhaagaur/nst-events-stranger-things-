"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CheckCircle2, X } from "lucide-react";
import { CAMPUS_EVENTS } from "@/lib/events";
import { useRegistration } from "./RegistrationContext";

export function RegistrationModal() {
  const { isOpen, selection, closeRegistration } = useRegistration();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [studentId, setStudentId] = useState("");
  const [track, setTrack] = useState(selection.label);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTrack(selection.label);
      setSubmittedRef(null);
      const timer = window.setTimeout(() => nameInputRef.current?.focus(), 60);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen, selection.label]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeRegistration();
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, closeRegistration]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const randomCode = Math.floor(1000 + Math.random() * 8999);
    setSubmittedRef(`NST-PNQ-27-${randomCode}`);
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-[#060606]/85 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="registration-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeRegistration();
      }}
    >
      <div className="relative w-full max-w-lg rounded-3xl glass-card text-[#F5F3EF] overflow-hidden">
        <div className="h-[2px] w-full bg-[#B8101A]" aria-hidden="true" />

        <button
          type="button"
          onClick={closeRegistration}
          aria-label="Close registration modal"
          className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white/80 hover-square-btn cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="p-6 sm:p-8">
          <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-white/50">
            {selection.type === "pass"
              ? "SEASON PASS // CHECKOUT"
              : "NST EVENTS // REGISTRATION"}
          </p>
          <h2
            id="registration-modal-title"
            className="mt-2 text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-[#F5F3EF]"
          >
            {submittedRef ? "Entry Logged" : "Reserve Your Spot"}
          </h2>

          {submittedRef ? (
            <div className="mt-6 space-y-5">
              <div className="rounded-2xl border border-[#22D3EE]/35 bg-[#22D3EE]/10 p-4 flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-[#22D3EE] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#22D3EE]">
                    CONFIRMATION // {submittedRef}
                  </p>
                  <p className="text-sm text-white/85 leading-relaxed">
                    Registration preview saved for{" "}
                    <span className="font-semibold text-white">{name}</span> ({track}).
                    Official campus dispatch confirmation is sent to{" "}
                    <span className="font-mono text-xs text-white">{email}</span>.
                  </p>
                </div>
              </div>
              <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-white/55">
                DEMO MODE — NO PAYMENT OR EXTERNAL DATA TRANSMITTED.
              </p>
              <button
                type="button"
                onClick={closeRegistration}
                className="btn-editorial-primary w-full min-h-[48px] rounded-full px-6 py-3.5 font-mono text-xs font-semibold tracking-[0.2em] uppercase cursor-pointer"
              >
                <span className="relative z-10">DONE</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="reg-track"
                  className="block font-mono text-[11px] tracking-[0.18em] uppercase text-white/75 mb-1.5"
                >
                  Program / Pass
                </label>
                <select
                  id="reg-track"
                  value={track}
                  onChange={(e) => setTrack(e.target.value)}
                  className="w-full rounded-2xl border border-white/15 bg-[#060606]/80 px-4 py-2.5 text-sm text-[#F5F3EF] focus:border-white/50"
                >
                  <option value="NST Events 2027 — Pune Campus">
                    NST Events 2027 — General Registration
                  </option>
                  <option value="All-Access Pass (₹599)">
                    All-Access Pass — ₹599 (-25% OFF)
                  </option>
                  {CAMPUS_EVENTS.map((ev) => (
                    <option key={ev.slug} value={ev.title}>
                      {ev.title} ({ev.category})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="reg-name"
                  className="block font-mono text-[11px] tracking-[0.18em] uppercase text-white/75 mb-1.5"
                >
                  Full Name
                </label>
                <input
                  ref={nameInputRef}
                  id="reg-name"
                  required
                  type="text"
                  placeholder="Aarav Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-2xl border border-white/15 bg-[#060606]/80 px-4 py-2.5 text-sm text-[#F5F3EF] placeholder:text-white/32 focus:border-white/50"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="reg-email"
                    className="block font-mono text-[11px] tracking-[0.18em] uppercase text-white/75 mb-1.5"
                  >
                    Campus Email
                  </label>
                  <input
                    id="reg-email"
                    required
                    type="email"
                    placeholder="you@nst.edu.in"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-2xl border border-white/15 bg-[#060606]/80 px-4 py-2.5 text-sm text-[#F5F3EF] placeholder:text-white/32 focus:border-white/50"
                  />
                </div>
                <div>
                  <label
                    htmlFor="reg-id"
                    className="block font-mono text-[11px] tracking-[0.18em] uppercase text-white/75 mb-1.5"
                  >
                    Student ID
                  </label>
                  <input
                    id="reg-id"
                    required
                    type="text"
                    placeholder="NST-PNQ-2027"
                    value={studentId}
                    onChange={(e) => setStudentId(e.target.value)}
                    className="w-full rounded-2xl border border-white/15 bg-[#060606]/80 px-4 py-2.5 text-sm font-mono text-[#F5F3EF] placeholder:text-white/32 focus:border-white/50"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="btn-editorial-primary mt-2 w-full min-h-[48px] rounded-full px-6 py-3.5 font-mono text-xs font-semibold tracking-[0.2em] uppercase cursor-pointer"
              >
                CONFIRM REGISTRATION
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

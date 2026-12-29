"use client";

import { useRegistration } from "./RegistrationContext";

interface EventRegisterButtonProps {
  eventTitle: string;
  label?: string;
  className?: string;
}

export function EventRegisterButton({
  eventTitle,
  label = "REGISTER NOW",
  className = "",
}: EventRegisterButtonProps) {
  const { openRegistration } = useRegistration();

  return (
    <button
      type="button"
      onClick={() => openRegistration({ type: "event", label: eventTitle })}
      className={`btn-crimson-solid w-full min-h-[48px] rounded-full px-6 py-3.5 font-mono text-[11px] font-semibold tracking-[0.2em] uppercase cursor-pointer ${className}`}
    >
      <span className="relative z-10">{label}</span>
    </button>
  );
}

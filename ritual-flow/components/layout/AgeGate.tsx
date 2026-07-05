"use client";

import { useState } from "react";

const storageKey = "ritual-flow-age-confirmed";

export function AgeGate() {
  const [confirmed, setConfirmed] = useState(() => {
    if (typeof window === "undefined") return true;
    return window.localStorage.getItem(storageKey) === "yes";
  });

  if (confirmed) return null;

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-forest/80 p-6 backdrop-blur-sm">
      <div className="max-w-lg rounded-[2rem] bg-cream p-8 text-center ritual-card-shadow">
        <p className="font-serif text-4xl text-forest">Adult Wellness Content</p>
        <p className="mt-4 text-sm leading-6 text-forest/75">
          This site includes cannabis education for adults of legal age. Please confirm you are legally permitted to view cannabis content where you live.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            className="rounded-full bg-forest px-6 py-3 text-sm font-semibold text-cream"
            onClick={() => {
              window.localStorage.setItem(storageKey, "yes");
              setConfirmed(true);
            }}
          >
            I am of legal age
          </button>
          <a className="rounded-full border border-forest/20 px-6 py-3 text-sm font-semibold text-forest" href="https://www.google.com">
            Leave site
          </a>
        </div>
      </div>
    </div>
  );
}

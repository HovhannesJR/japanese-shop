"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/router";
import { Globe } from "lucide-react";

type Locale = "ru" | "en" | "hy";

const LOCALES: Array<{ code: Locale; label: string; flag: string }> = [
  { code: "ru", label: "Русский",  flag: "🇷🇺" },
  { code: "en", label: "English",  flag: "🇬🇧" },
  { code: "hy", label: "Հայերեն",  flag: "🇦🇲" },
];

const LanguageToggle: React.FC = () => {
  const router = useRouter();
  const current = (router.locale as Locale) || ("ru" as Locale);
  const [open, setOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const active = LOCALES.find((l) => l.code === current) ?? LOCALES[0];

  const changeLocale = async (code: Locale) => {
    setOpen(false);
    // остаёмся на той же странице, меняем только locale
    await router.push(router.asPath, undefined, { locale: code, scroll: false });
  };

  // закрытие по клику вне/esc
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!open) return;
      if (
        menuRef.current &&
        btnRef.current &&
        !menuRef.current.contains(e.target as Node) &&
        !btnRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="relative">
      <button
        ref={btnRef}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-3 py-1.5 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-japanese-red"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Change language"
      >
        <Globe size={18} className="opacity-80" />
        <span className="text-sm font-medium">{active.flag} {active.code.toUpperCase()}</span>
      </button>

      {open && (
        <div
          ref={menuRef}
          role="menu"
          className="absolute right-0 z-50 mt-2 w-44 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg"
        >
          {LOCALES.map((loc) => {
            const isActive = loc.code === current;
            return (
              <button
                key={loc.code}
                role="menuitem"
                onClick={() => changeLocale(loc.code)}
                className={`flex w-full items-center gap-2 px-3 py-2 text-left text-sm hover:bg-gray-50 ${
                  isActive ? "bg-gray-100 font-semibold" : "font-normal"
                }`}
              >
                <span className="text-base">{loc.flag}</span>
                <span className="flex-1">{loc.label}</span>
                {isActive && (
                  <span className="text-xs text-japanese-red">●</span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default LanguageToggle;

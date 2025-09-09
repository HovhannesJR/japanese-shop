import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/router";
import { Globe } from "lucide-react";
import { useTranslation } from "next-i18next";

const LANGS = [
  { code: "ru", labelKey: "language.ru", flag: "🇷🇺" },
  { code: "en", labelKey: "language.en", flag: "🇬🇧" },
  { code: "hy", labelKey: "language.hy", flag: "🇦🇲" },
];

export default function LanguageToggle() {
  const router = useRouter();
  const { locale, pathname, asPath, query } = router;
  const { t } = useTranslation("common");

  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // close on outside click / Esc
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!ref.current) return;
      if (!ref.current.contains(e.target as Node)) setOpen(false);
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
  }, []);

  const changeLanguage = (lng: string) => {
    setOpen(false);
    router.push({ pathname, query }, asPath, { locale: lng });
  };

  const current = LANGS.find(l => l.code === locale) || LANGS[0];

  return (
    <div ref={ref} className="relative">
      <button
        aria-label="Change language"
        className="flex items-center gap-2 rounded-xl border px-3 py-1.5 hover:bg-gray-50 transition-colors"
        onClick={() => setOpen(o => !o)}
      >
        <Globe className="w-4 h-4" />
        <span className="text-lg leading-none">{current.flag}</span>
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-44 rounded-xl border bg-white shadow-lg p-1 z-50"
        >
          {LANGS.map(l => (
            <button
              key={l.code}
              role="menuitem"
              onClick={() => changeLanguage(l.code)}
              className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-left hover:bg-gray-100 transition-colors ${
                locale === l.code ? "bg-gray-100 font-medium" : ""
              }`}
            >
              <span className="text-lg">{l.flag}</span>
              <span>{t(l.labelKey)}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// lib/i18n.ts
import { useTranslation } from "next-i18next";

export function useT() {
  const { t } = useTranslation("common");
  /** Safe translator: fallback prevents raw key on screen */
  const tr = (key: string, fallback?: string) => {
    const val = t(key) as string;
    return val === key ? (fallback ?? "") : val;
  };
  return { t, tr };
}

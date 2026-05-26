import Head from "next/head";
import { useTranslation } from "next-i18next";

export default function Seo({ titleKey, fallback }: { titleKey?: string; fallback?: string }) {
  const { t } = useTranslation("common");
  const title = titleKey ? (t(titleKey) as string) : (t("defaultTitle") as string);
  const finalTitle = title && title !== titleKey ? title : (fallback || (t("defaultTitle") as string));
  return (
    <Head>
      <title>{finalTitle}</title>
      <meta name="og:title" content={finalTitle} />
    </Head>
  );
}


















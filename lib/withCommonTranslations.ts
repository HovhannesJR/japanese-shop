import { GetStaticProps, GetStaticPropsContext, GetServerSideProps, GetServerSidePropsContext } from "next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

export function withCommonGSP(gsp?: GetStaticProps) : GetStaticProps {
  return async (ctx: GetStaticPropsContext) => {
    const locale = ctx.locale || "ru";
    const base = await serverSideTranslations(locale, ["common"]);
    const res = gsp ? await gsp(ctx) : { props: {} as any };
    return "props" in res ? { ...res, props: { ...(res.props||{}), ...base } } : res as any;
  };
}

export function withCommonGSSP(gssp?: GetServerSideProps): GetServerSideProps {
  return async (ctx: GetServerSidePropsContext) => {
    const locale = ctx.locale || "ru";
    const base = await serverSideTranslations(locale, ["common"]);
    const res = gssp ? await gssp(ctx) : { props: {} as any };
    return "props" in res ? { ...res, props: { ...(res.props||{}), ...base } } : res as any;
  };
}

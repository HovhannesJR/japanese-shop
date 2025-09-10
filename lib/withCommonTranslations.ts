// lib/withCommonTranslations.ts
import type {
  GetStaticProps,
  GetStaticPropsContext,
  GetStaticPropsResult,
  GetServerSideProps,
  GetServerSidePropsContext,
  GetServerSidePropsResult,
} from 'next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';

type WithCommonOpts = {
  namespaces?: string[];
};

function resolveLocale(
  ctx: Partial<GetStaticPropsContext & GetServerSidePropsContext>
): string {
  const anyCtx = ctx as any;
  return anyCtx?.locale || anyCtx?.defaultLocale || 'ru';
}

/**
 * SSG (build-time)
 * Перегрузки:
 * 1) withCommonGSP(opts) -> GetStaticProps (только i18n)
 * 2) withCommonGSP(handler, opts) -> GetStaticProps (оборачивает handler и мёрджит props)
 */
export function withCommonGSP<P extends Record<string, any> = Record<string, any>>(
  opts?: WithCommonOpts
): GetStaticProps<P>;
export function withCommonGSP<P extends Record<string, any> = Record<string, any>>(
  handler: GetStaticProps<P>,
  opts?: WithCommonOpts
): GetStaticProps<P>;
export function withCommonGSP<P extends Record<string, any> = Record<string, any>>(
  handlerOrOpts?: GetStaticProps<P> | WithCommonOpts,
  maybeOpts: WithCommonOpts = {}
): GetStaticProps<P> {
  const handler: GetStaticProps<P> | null =
    typeof handlerOrOpts === 'function' ? handlerOrOpts : null;

  const opts: WithCommonOpts =
    (typeof handlerOrOpts === 'object' && handlerOrOpts) || maybeOpts || {};

  const namespaces = opts.namespaces ?? ['common'];

  return async (ctx: GetStaticPropsContext): Promise<GetStaticPropsResult<P>> => {
    const locale = resolveLocale(ctx);
    const i18nProps = await serverSideTranslations(locale, namespaces);

    if (!handler) {
      return {
        props: {
          ...(i18nProps as any),
        } as P,
      };
    }

    const result = await handler(ctx);

    if ('props' in result) {
      return {
        ...result,
        props: {
          ...(i18nProps as any),
          ...(result.props as any),
        },
      };
    }

    return result as GetStaticPropsResult<P>;
  };
}

/**
 * SSR (runtime)
 * Перегрузки:
 * 1) withCommonGSSP(opts) -> GetServerSideProps (только i18n)
 * 2) withCommonGSSP(handler, opts) -> GetServerSideProps (оборачивает handler и мёрджит props)
 */
export function withCommonGSSP<P extends Record<string, any> = Record<string, any>>(
  opts?: WithCommonOpts
): GetServerSideProps<P>;
export function withCommonGSSP<P extends Record<string, any> = Record<string, any>>(
  handler: GetServerSideProps<P>,
  opts?: WithCommonOpts
): GetServerSideProps<P>;
export function withCommonGSSP<P extends Record<string, any> = Record<string, any>>(
  handlerOrOpts?: GetServerSideProps<P> | WithCommonOpts,
  maybeOpts: WithCommonOpts = {}
): GetServerSideProps<P> {
  const handler: GetServerSideProps<P> | null =
    typeof handlerOrOpts === 'function' ? handlerOrOpts : null;

  const opts: WithCommonOpts =
    (typeof handlerOrOpts === 'object' && handlerOrOpts) || maybeOpts || {};

  const namespaces = opts.namespaces ?? ['common'];

  return async (ctx: GetServerSidePropsContext): Promise<GetServerSidePropsResult<P>> => {
    const locale = resolveLocale(ctx);
    const i18nProps = await serverSideTranslations(locale, namespaces);

    if (!handler) {
      return {
        props: {
          ...(i18nProps as any),
        } as P,
      };
    }

    const result = await handler(ctx);

    if ('props' in result) {
      return {
        ...result,
        props: {
          ...(i18nProps as any),
          ...(result.props as any),
        },
      };
    }

    return result as GetServerSidePropsResult<P>;
  };
}

import * as React from 'react';
import { Metadata } from 'next';
import { BackToLink } from '@/app/_components/back-to-link';
import { FloorPlan } from '@/app/_components/floor-plan';
import { ThemeImage } from '@/app/_components/theme-image';
import { VisuallyHiddenRoot } from '@/app/_components/visually-hidden';
import { PATHS } from '@/app/_utils/constants/paths.constants';
import { css } from 'ds/css';
import { stack } from 'ds/patterns';
import { getTranslations, setRequestLocale } from 'next-intl/server';

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'planos' });
  return { title: t('title') };
}

export default async function PlanosPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('planos');
  const nav = await getTranslations('navigation');

  return (
    <div>
      <VisuallyHiddenRoot>
        <h1>{t('title')}</h1>
      </VisuallyHiddenRoot>
      <BackToLink href={`/${locale}${PATHS.home}`}>{nav('back.gallery')}</BackToLink>
      <div className={stack({ gap: '3xl' })}>
        <FloorPlan locale={locale} />
        <section className={stack({ gap: 'm' })}>
          <h2 className={css({ textStyle: 'base', lineHeight: 'tight', color: 'text2', fontSize: '1' })}>
            {t('original')}
          </h2>
          <div className={css({ rounded: 'card', overflow: 'hidden' })}>
            <ThemeImage
              src="/images/planos/plano_light.webp"
              darkSrc="/images/planos/plano_dark.webp"
              alt={t('originalAlt')}
              width={2246}
              height={2044}
              sizes="(min-width: 768px) 700px, 100vw"
              style={{ width: '100%', height: 'auto' }}
            />
          </div>
        </section>
      </div>
    </div>
  );
}

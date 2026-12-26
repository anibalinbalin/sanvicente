import * as React from 'react';
import { VisuallyHiddenRoot } from '@/app/_components/visually-hidden';
import { grid, hstack, stack } from 'ds/patterns';
import { css, cx } from 'ds/css';
import Link from 'next/link';
import { link } from 'ds/recipes';
import { PATHS } from '@/app/_utils/constants/paths.constants';
import { token } from 'ds/tokens';
import ArrowRightIcon from '@/app/_components/icons/ArrowRightIcon';
import { getProjects } from '@/app/_utils/helpers/projects.helpers';
import { ProjectCard } from '@/app/_components/project-card';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { MapClientWrapper } from '@/app/_components/map-client-wrapper';
import { useLocale } from 'next-intl';
import { ThemeImage } from '@/app/_components/theme-image';
import { AmenitiesAccordion } from '@/app/_components/amenities-accordion';

export default function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = React.use(params);
  setRequestLocale(locale);
  const t = useTranslations('home');
  
  return (
    <div>
      <VisuallyHiddenRoot>
        <h1>{t('title')}</h1>
      </VisuallyHiddenRoot>
      <div className={stack({ gap: '3xl' })}>
        <IntroductionSection />
        <WorkSection>
          <ProjectGrid />
        </WorkSection>
        <ConnectSection />
      </div>
    </div>
  );
}

const IntroductionSection = () => {
  const t = useTranslations('home.introduction');
  
  return (
    <section className={stack({ gap: 'xl' })}>
      <div className={stack({ gap: 'm' })}>
        <h2
          className={css({
            textStyle: 'serif',
            lineHeight: 'tight',
          })}
          aria-label='Introducción a Casa San Vicente'
        >
          {t('title')}
        </h2>
        <p className={css({ textStyle: 'body' })}>
          {t('subtitle')}
        </p>
      </div>
      <div className={css({ w: 'full', maxW: '800px', mx: 'auto', rounded: 'card', overflow: 'hidden' })}>
        <ThemeImage
          src="/assets/frontpage/facade_pool.webp"
          darkSrc="/assets/frontpage/facade_dusk.webp"
          alt={t('photoAlt')}
          width={2560}
          height={1375}
          style={{ width: '100%', height: 'auto' }}
          sizes="(max-width: 700px) 100vw, 700px"
          priority
        />
      </div>
      <figure className={stack({ gap: 'xs' })}>
        <MapClientWrapper />
        <figcaption
          className={css({
            textStyle: 'base',
            color: 'text2',
            fontSize: '1',
          })}
        >
          {t('mapCaption')}
        </figcaption>
      </figure>
      <div className={stack({ gap: 'xs' })}>
        <h2
          className={css({ textStyle: 'base', color: 'text2', fontSize: '1' })}
        >
          {t('descriptionTitle')}
        </h2>
        <p className={css({ textStyle: 'base', whiteSpace: 'pre-line' })}>
          {t('description')}
        </p>
      </div>
    </section>
  );
};

const WorkSection = ({ children }: { children?: React.ReactNode }) => {
  const t = useTranslations('home.gallery');

  return (
    <section id="gallery" className={stack({ gap: 's' })}>
      <h2 className={css({ textStyle: 'base', lineHeight: 'tight' })}>
        {t('title')}
      </h2>
      {children}
    </section>
  );
};

const ProjectGrid = () => {
  const projects = getProjects();

  return (
    <div
      className={grid({
        gap: 'm',
        columns: { base: 1, bp1: 2, bp2: 3 },
      })}
    >
      {projects.map((project) => (
        <div key={project.id}>
          <ProjectCard
            project={project}
            sizes='(max-width: 519px) 100vw, (max-width: 767px) 50vw, 233px'
          />
        </div>
      ))}
    </div>
  );
};

const ArrowLink = ({
  href,
  children,
}: React.PropsWithChildren<{ href: string }>) => {
  return (
    <div className={hstack()}>
      <Link
        href={href}
        className={cx(
          link({
            color: 'secondary',
          }),
          css({ fontSize: '1', lineHeight: 'tight' }),
        )}
        style={{ display: 'block' }}
      >
        {children}
      </Link>
      <ArrowRightIcon aria-hidden color={token('colors.slate11')} />
    </div>
  );
};

const ConnectSection = () => {
  const t = useTranslations('home.connect');
  const locale = useLocale();
  
  return (
    <section className={stack({ gap: 'm' })}>
      <div className={stack({ gap: 'xl' })}>
        <ul className={stack({ gap: 's' })}>
          <li
            className={css({
              display: 'flex',
              gap: 's',
            })}
          >
            <ConnectListLink href={`/${locale}${PATHS.house}`}>
              {t('links.houseTips')}
            </ConnectListLink>
          </li>
          <AmenitiesAccordion />
          <li
            className={css({
              display: 'flex',
              gap: 's',
            })}
          >
            <ConnectListLink href={`/${locale}${PATHS.planos}`}>
              {t('links.planos')}
            </ConnectListLink>
          </li>
        </ul>
      </div>
    </section>
  );
};


const ConnectListLink = ({
  href,
  children,
}: React.PropsWithChildren<{ href: string }>) => {
  const isExternal = href.startsWith('mailto:') ||
                     href.startsWith('tel:') ||
                     href.startsWith('http:') ||
                     href.startsWith('https:');

  const className = cx(
    link({
      color: 'secondary',
    }),
    css({ display: 'inline-block', lineHeight: 'tight', fontSize: '1' }),
  );

  if (isExternal) {
    return (
      <a
        className={className}
        href={href}
        target={href.startsWith('mailto:') ? undefined : '_blank'}
        rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
      >
        {children}
      </a>
    );
  }

  return (
    <Link className={className} href={href}>
      {children}
    </Link>
  );
};

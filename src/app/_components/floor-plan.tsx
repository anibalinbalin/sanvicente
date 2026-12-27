import { ThemeImage } from '@/app/_components/theme-image';
import { css } from 'ds/css';
import { getTranslations } from 'next-intl/server';

// Marker positions in the drawing's own units: a 906 x 709 frame that starts at (-30, -135).
// The numbers follow the list below the plan; bedrooms keep their usual numbers.
const PLACES = [
  ['bedroom1', 706, 360],
  ['bedroom2', 126, 506],
  ['bedroom3', 128, 322],
  ['ensuite', 635, 408],
  ['bath', 208, 408],
  ['toilet', 612, 500],
  ['laundry', 236, 500],
  ['kitchen', 280, 385],
  ['dining', 411, 387],
  ['living', 531, 396],
  ['pergola', 580, 196],
  ['bbq', 184, 165],
  ['pool', 533, 18],
] as const;

const left = (x: number) => `${((x + 30) / 906) * 100}%`;
const top = (y: number) => `${((y + 135) / 709) * 100}%`;

const marker = css({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
  width: { base: '16px', bp2: '22px' },
  height: { base: '16px', bp2: '22px' },
  borderRadius: '999px',
  fontSize: { base: '10px', bp2: '12px' },
  fontWeight: '600',
  lineHeight: '1',
  fontVariantNumeric: 'tabular-nums',
  bg: { base: '#26292a', _dark: '#f0f1ee' },
  color: { base: '#ffffff', _dark: '#1a1d1e' },
});

const side = css({
  position: 'absolute',
  fontSize: { base: '10px', bp2: '13px' },
  lineHeight: '1',
  color: { base: '#26292a', _dark: '#f0f1ee' },
  transform: 'translate(-50%, -50%)',
});

export const FloorPlan = async ({ locale }: { locale: string }) => {
  const t = await getTranslations({ locale, namespace: 'planos' });
  return (
    <figure className={css({ margin: 0 })}>
      <div className={css({ position: 'relative', rounded: 'card', overflow: 'hidden' })}>
        <ThemeImage
          src="/images/planos/casa_light.webp"
          darkSrc="/images/planos/casa_dark.webp"
          alt={t('alt')}
          width={1920}
          height={1503}
          sizes="(min-width: 768px) 700px, 100vw"
          style={{ width: '100%', height: 'auto' }}
          priority
        />
        <div aria-hidden>
          {PLACES.map(([key, x, y], i) => (
            <span
              key={key}
              className={css({ position: 'absolute', display: 'flex', transform: 'translate(-50%, -50%)' })}
              style={{ left: left(x), top: top(y) }}
            >
              <span className={marker}>{i + 1}</span>
            </span>
          ))}
          <span className={side} style={{ left: left(200), top: top(20) }}>{t('garden')}</span>
          <span className={side} style={{ left: left(422), top: top(556) }}>{t('street')}</span>
        </div>
      </div>
      <figcaption>
        <ol
          className={css({
            mt: 'm',
            columnCount: { base: 1, bp1: 2 },
            columnGap: 'l',
            listStyle: 'none',
            padding: 0,
          })}
        >
          {PLACES.map(([key], i) => (
            <li
              key={key}
              className={css({ display: 'flex', alignItems: 'center', gap: 's', py: '4px', breakInside: 'avoid', textStyle: 'body', fontSize: '1' })}
            >
              <span className={marker}>{i + 1}</span>
              {t(`places.${key}`)}
            </li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
};

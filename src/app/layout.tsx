import './_styles/global.css';
import { basierCircle, untitledSerif, jetbrainsMono } from './_styles/fonts';
import { Providers } from './providers';
import { themeScript } from './_utils/helpers/theme-script';
import { Metadata } from 'next';
import { css } from 'ds/css';
import { Analytics } from '@vercel/analytics/react';
import { PATHS } from '@/app/_utils/constants/paths.constants';

const defaultTitle = 'Alquiler Casa San Vicente 2026 | José Ignacio, Uruguay';
const description =
  'Alquiler casa San Vicente 2026 cerca de José Ignacio y Manantiales. Casa de estilo nórdico con 3 dormitorios, piscina privada climatizada, pérgola con parrillero y jardín.';

export const metadata: Metadata = {
  metadataBase: new URL(PATHS.base),
  robots: {
    index: true,
    follow: true,
  },
  title: {
    template: '%s | San Vicente House',
    default: defaultTitle,
  },
  description,
  keywords: [
    'alquiler casa jose ignacio',
    'alquiler casa jose ignacio 2026',
    'alquiler casa san vicente 2026',
    'alquiler casa manantiales',
    'alquiler casa la barra',
    'alquiler verano 2026',
    'alquiler casa con piscina jose ignacio',
    'casa verano jose ignacio 2026',
    'alquiler temporario uruguay',
    'alquiler vacaciones maldonado',
    'pueblo san vicente',
    'casa de playa uruguay',
    'casa campo y playa uruguay',
    'alquiler casa punta del este',
    'san vicente house',
  ],
  category: 'travel',
  alternates: {
    canonical: PATHS.base,
    languages: {
      es: `${PATHS.base}/es`,
      en: `${PATHS.base}/en`,
    },
  },
  openGraph: {
    url: PATHS.base,
    type: 'website',
    siteName: 'San Vicente House',
    locale: 'es_UY',
    title: defaultTitle,
    description,
    images: [
      {
        url: '/assets/frontpage/og_facade_pool.jpg',
        width: 1200,
        height: 630,
        alt: 'Frente de Casa San Vicente con los ventanales abiertos',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: defaultTitle,
    description,
    images: ['/assets/frontpage/og_facade_pool.jpg'],
  },
};

interface RootLayoutProps {
  children: React.ReactNode;
}

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'VacationRental',
  '@id': 'https://www.sanvicente.house/#vacation-rental',
  identifier: 'san-vicente-house-jose-ignacio',
  name: 'San Vicente House',
  description:
    'Casa de alquiler temporal en Pueblo San Vicente, a minutos de José Ignacio y Manantiales. 3 dormitorios, 2 baños y un toilette, piscina privada climatizada, pérgola con parrillero y jardín.',
  url: 'https://www.sanvicente.house',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Pueblo San Vicente',
    addressRegion: 'Maldonado',
    addressCountry: 'UY',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: -34.8333,
    longitude: -54.75,
  },
  numberOfBedrooms: 3,
  numberOfBathroomsTotal: 3,
  numberOfFullBathrooms: 2,
  numberOfPartialBathrooms: 1,
  floorSize: {
    '@type': 'QuantitativeValue',
    value: 150,
    unitCode: 'MTK',
  },
  amenityFeature: [
    { '@type': 'LocationFeatureSpecification', name: 'Private pool', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Heated pool', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Beach access', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'BBQ grill', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Gym', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Free parking on premises', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Wifi', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Washer', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Kitchen', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Heating', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Indoor fireplace', value: true },
  ],
  image: [
    '/assets/frontpage/facade_pool.webp',
    '/assets/images/Exterior/ext_pergola_lounge_pool_IMG_7230.webp',
    '/assets/images/Exterior/ext_pool_pergola_IMG_7237.webp',
    '/assets/images/Living_Room/living_sofas_IMG_7246.webp',
    '/assets/images/Dining area/dining_library_IMG_7256.webp',
    '/assets/images/Exterior/ext_house_from_garden_IMG_7226.webp',
    '/assets/images/Exterior/ext_black_bbq_IMG_7238.webp',
    '/assets/images/Dining area/kitchen_galley_IMG_7258.webp',
    '/assets/images/Bedroom_1/dorm1_king_IMG_7251.webp',
    '/assets/images/Bedroom_2/dorm2_twin_beds_IMG_7261.webp',
    '/assets/images/Bedroom_3/dorm3_queen_garden_IMG_7273.webp',
    '/assets/images/Bedroom_2/bath2_shower_IMG_7266.webp',
  ].map((path) => encodeURI(`https://www.sanvicente.house${path}`)),
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      suppressHydrationWarning
      className={`${basierCircle.variable} ${untitledSerif.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body
        className={css({
          minH: '100vh',
          bgColor: 'bg',
          color: 'text1',
        })}
      >
        <Providers>
          {children}
          <Analytics />
        </Providers>
      </body>
    </html>
  );
} 

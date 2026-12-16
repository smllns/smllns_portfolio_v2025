import type { Metadata } from 'next';
import { Holtwood_One_SC, Roboto } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';
import './garden.css';
import './garden-acts.css';
import './garden-card.css';
import './garden-planted.css';
import './garden-phone.css';
import './about.css';
import PageTransition from '@/components/PageTransition';
import CustomCursor from '@/components/CustomCursor';
import BootCoverGuard from '@/components/BootCoverGuard';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import gsap from 'gsap';
gsap.registerPlugin(ScrollTrigger, SplitText);

const holtwood = Holtwood_One_SC({
  variable: '--font-holtwood',
  subsets: ['latin'],
  weight: ['400'],
});
const roboto = Roboto({
  variable: '--font-roboto',
  subsets: ['latin'],
  weight: ['400'],
});

export const metadata: Metadata = {
  title: 'smllns portfolio',
  description: 'Smllns Portfolio - React | Next.js | Tailwind CSS',
  metadataBase: new URL('https://smllns-portfolio.vercel.app'),
  openGraph: {
    title: 'Smllns Portfolio',
    description: 'Smllns Portfolio - React | Next.js | Tailwind CSS',
    url: 'https://smllns-portfolio.vercel.app/',
    siteName: 'Smllns Portfolio',
    images: [
      {
        url: '/preview.png',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Smllns Portfolio',
    description: 'Smllns Portfolio - React | Next.js | Tailwind CSS',
    images: ['/preview.png'],
  },
};

// the loader must be there from the first paint, before any script runs, so it's in the html and this marks a first visit. It also opens the page at the top
const firstVisitMark = `try{if(!sessionStorage.getItem('hasShownLoader')){document.documentElement.classList.add('first-visit');history.scrollRestoration='manual';scrollTo(0,0)}}catch(e){}`;
const loaderScreen =
  '<div class="garden-intro boot" aria-hidden="true"><div class="garden-loading"><small>Loading</small><b>000</b></div></div>';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en' suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: firstVisitMark }} />
        <meta
          name='viewport'
          content='width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover'
        />
      </head>
      <body className={`${roboto.variable} ${holtwood.variable} antialiased  `}>
        <div dangerouslySetInnerHTML={{ __html: loaderScreen }} />
        {children}
        <BootCoverGuard />
        <PageTransition />
        <CustomCursor />
        <Analytics />
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import Header from '@/shared/components/Header/Header';
import ThemeRegistry from '@/shared/components/ThemeRegistry/ThemeRegistry';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'CatalogX — Dynamic Product Catalog',
    template: '%s | CatalogX',
  },
  description: 'Explore a curated catalog of Cars, Phones, Bikes, and Computers. Built with Next.js 14 App Router.',
  keywords: ['catalog', 'products', 'cars', 'phones', 'bikes', 'computers'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body>
        <ThemeRegistry>
          <Header />
          <main>{children}</main>
        </ThemeRegistry>
      </body>
    </html>
  );
}

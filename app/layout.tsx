import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  title: 'Product Design System',
  description: 'A reusable product design system and UI pattern library.',
  openGraph: {
    title: 'Product Design System',
    description: 'Reusable components, tokens and page patterns.',
    type: 'website',
  },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr">
      <body>{children}</body>
    </html>
  );
}

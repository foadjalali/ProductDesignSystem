import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  title: 'DataMind Suite - AI-Powered Data Intelligence',
  description:
    'DataMind Suite is an in-house AI analytics suite that transforms natural-language questions into validated, governed and actionable data insights.',
  openGraph: {
    title: 'DataMind Suite - AI-Powered Data Intelligence',
    description:
      'From natural-language questions to validated, governed and actionable data insights.',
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

import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AI Signal Museum | এআই সিগন্যাল জাদুঘর',
  description:
    'A museum-style exhibition of the AI updates of 28 December 2026 — frontier models, science, hardware, robots and society, with sources and dates. ২৮ ডিসেম্বর ২০২৬-এর এআই আপডেটের জাদুঘর-ধাঁচের প্রদর্শনী।',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

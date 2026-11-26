import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Toggle Wars - Flagsmith Experimentation Starter',
  description: 'A reusable starter kit for A/B testing with self-hosted Flagsmith',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
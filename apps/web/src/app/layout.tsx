import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'ExamPlatform Web',
  description: 'E-exam platform administration',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}

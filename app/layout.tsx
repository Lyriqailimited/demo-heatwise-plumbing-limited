import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Heatwise Plumbing Limited | AI Receptionist Demo',
  description: 'Leeds' trusted heating engineers — boilers installed, serviced and repaired with 24/7 emergency cover',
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

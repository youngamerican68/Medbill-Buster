/**
 * Root Layout
 *
 * Main layout wrapper for the entire application
 */

import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'MedBill Buster - Fight Back Against Surprise Medical Bills',
  description:
    'Upload your hospital bill and get an AI-powered negotiation packet with reference pricing, draft letters, and phone scripts. Not legal or medical advice.',
  keywords: [
    'medical bills',
    'hospital bills',
    'bill negotiation',
    'healthcare costs',
    'Medicare rates',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} flex flex-col min-h-screen`}>
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

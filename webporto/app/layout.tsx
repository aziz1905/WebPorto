import type { Metadata } from 'next';
import { Pixelify_Sans, Press_Start_2P } from 'next/font/google';
import './globals.css';

const pixelify = Pixelify_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-pixelify',
});

const pressStart = Press_Start_2P({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-press-start',
});

export const metadata: Metadata = {
  title: 'Muhamad Aziz Sukandar | Game Dev, Web Developer & IoT',
  description:
    'Portofolio Muhamad Aziz Sukandar (M. Aziz Sukandar) - Game Developer (Unity, Godot), Web Developer (React, Next.js, PostgreSQL), dan Robotics/IoT Engineer (Arduino, ESP32, LabVIEW).',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${pixelify.variable} ${pressStart.variable} scroll-smooth`}
    >
      <body className="bg-[#0e2d9c] text-white min-h-screen font-pixel tracking-wide antialiased selection:bg-[#ffc933] selection:text-black">
        {children}
      </body>
    </html>
  );
}

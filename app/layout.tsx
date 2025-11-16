import type { Metadata } from "next";
import { Schibsted_Grotesk, Martian_Mono } from "next/font/google";
import "./globals.css";
import LightRays from '../components/LightRays';

const schibstedGrotesk = Schibsted_Grotesk({
  variable: "--font-schibsted-grotesk",
  subsets: ["latin"],
});

const martianMono = Martian_Mono({
  variable: "--font-martian-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DevEvent",
  description: "Hub for every dev event that you mustn't miss.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {/* min-h-screen means that the whole body will take minimum 100% of the screen, so everything actually fits. */}
      <body
        className={`${schibstedGrotesk.variable} ${martianMono.variable} min-h-screen antialiased`}
      >
        {/* position is absolute so that the light rays don't interact with other elements. */}
        <div style={{ width: '100%', height: '100%', position: 'absolute' }} className='inset-0 top-0 z-[-1] min-h-screen bg-blue-950'>
  <LightRays
    raysOrigin="top-center"
    raysColor="#5dfeca"
    raysSpeed={0.5}
    lightSpread={0.9}
    rayLength={1.4}
    followMouse={true}
    mouseInfluence={0.02}
    noiseAmount={0.0}
    distortion={0.01}
    className="custom-rays"
  />
    
  </div>
      <main>
        {children}
      </main>
      </body>
    </html>
  );
}

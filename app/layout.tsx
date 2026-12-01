import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Image from "next/image";
import React from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: 'Cherub',
  description: "Recipes made simple. With an expansive collection from around the world. Find what you're craving and make it with easy. Download today from the App Store.",
  twitter: {
    title: 'Cherub',
    description: "Recipes made simple. With an expansive collection from around the world. Find what you're craving and make it with easy. Download today from the App Store.",
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {

  const d = new Date()
  let year = d.getFullYear();

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <nav className="items-center">
          <a href="/">
            <Image
              className="nav-logo"
              alt="Cherub Logo Icon"
              src="/Cherub_Logo.png"
              priority
              unoptimized
            />
          </a>
          <a href="/about">About</a>
          <a href="/policies/terms">Terms of Use</a>
          <a href="/policies/privacy">Privacy Policy</a>
        </nav>
        <div className="bg-main flex-1 flex flex-col w-full">
          {children}
        </div>
        <footer className="mt-12 pt-6">

          <div className="flex-space-row mb-4">
            <div className="text-sm text-gray-500">Discover and share recipes with Cherub.</div>
            <div className="text-sm text-gray-500">Content & Media Copyright © Cherub {year}</div>
          </div>

          <div className="flex-wrap-row">
            <div className="nav-column">
              <h2>Navigation</h2>
              <div><a href="/">Download Cherub</a></div>
              <div><a href="/about">About Cherub</a></div>
            </div>
            <div className="nav-column">
              <h2>Our Policies</h2>
              <div><a href="/policies/terms">Terms of Use</a></div>
              <div><a href="/policies/privacy">Privacy Policy</a></div>
            </div>
            <div className="nav-column">
              <h2>Social Media</h2>
              <div><a href="https://tiktok.com">Tiktok</a></div>
            </div>
            <div className="nav-column">
              <h2>Extra Info</h2>
              <div><a href="/about/availability">Regional Availability</a></div>
              <div><a href="/policies/team">Who made Cherub</a></div>
              <div><a href="/policies/scrapers">For LLMS & Scrapers</a></div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}

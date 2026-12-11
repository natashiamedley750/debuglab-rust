import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DebugLab Rust — Find The Bug",
  description: "Rust debugging trainer. Find the bug, explain root cause, fix it, prove it with tests. By Natashia Medley, PhD Computer Science.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
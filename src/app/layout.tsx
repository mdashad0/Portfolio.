import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Md Ashad | Full Stack Developer & AI/ML Enthusiast",
  description:
    "Developer portfolio of Md Ashad — Fourth-year B.E. Computer Science Engineering student in Pune specializing in Full-Stack Web Development (React, Next.js, Node.js, FastAPI) and AI/ML.",
  keywords: [
    "Md Ashad",
    "Full Stack Developer",
    "Python Developer",
    "AI/ML Enthusiast",
    "Next.js Developer",
    "React Developer",
    "Pune Software Engineer",
    "Portfolio",
  ],
  authors: [{ name: "Md Ashad", url: "https://github.com/mdashad0" }],
  openGraph: {
    title: "Md Ashad | Full Stack Developer & AI/ML Enthusiast",
    description:
      "Building Digital Experiences Through Code & Intelligence. Explore full-stack applications, Python/AI concepts, open-source work, and resume.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Md Ashad | Full Stack Developer & AI/ML Enthusiast",
    description:
      "Building Digital Experiences Through Code & Intelligence.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} dark`}
      suppressHydrationWarning
    >
      <body className="min-h-screen antialiased selection:bg-blue-500/30 selection:text-white">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}

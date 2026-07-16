import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Akhil Makwana - Full Stack Web Developer",
  description: "Hi, I'm Akhil Makwana. Explore my web development portfolio showcasing my skills in React, Node.js, Tailwind CSS, and more. Let's build something amazing together!",
  keywords: "Akhil Makwana, Akhil, Makwana, Full Stack Developer, Web Developer, React Developer, Frontend Developer, Backend Developer, JavaScript, Portfolio, Programmer, Software Engineer",
  authors: [{ name: "Akhil Makwana" }],
  openGraph: {
    type: "website",
    title: "Akhil Makwana - Full Stack Web Developer",
    description: "Explore the professional portfolio of Akhil Makwana, a passionate full-stack developer building modern and scalable web applications.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Akhil Makwana - Full Stack Web Developer",
    description: "Explore the professional portfolio of Akhil Makwana, a passionate full-stack developer building modern and scalable web applications.",
  }
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

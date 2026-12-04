import type { Metadata } from "next";
import { Geist, Plus_Jakarta_Sans } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import "./globals.css";

const geistSans = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-geist-sans",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "MST Blockchain — Enterprise Layer-1 Built for Real-World Scale",
    template: "%s | MST Blockchain",
  },
  description:
    "Public, EVM-compatible Layer-1 blockchain powered by Proof of Staked Authority (PoSA). High-throughput infrastructure for enterprise, RWA tokenization, fractional validators, and Web3.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${geistSans.variable} ${jakarta.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Dark by default; re-apply a light choice made earlier in this tab before paint. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{if(sessionStorage.getItem("mst-theme")==="light")document.documentElement.dataset.theme="light"}catch(e){}',
          }}
        />
      </head>
      <body className="min-h-screen bg-[#FFFFFF] dark:bg-[#000000] text-[#131314] dark:text-[#F5F5F5] antialiased transition-colors duration-200">
        <ThemeProvider>
          <div className="min-h-screen flex flex-col">
            <Header />
            <div className="flex-1 flex flex-col">{children}</div>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}

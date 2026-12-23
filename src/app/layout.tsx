import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope, Noto_Nastaliq_Urdu } from "next/font/google";
import { Footer, WhatsAppFloat } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { SiteLoader } from "@/components/loader/site-loader";
import { Providers } from "@/components/providers";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
});

const nastaliq = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-nastaliq",
});

export const metadata: Metadata = {
  title: {
    default: "Law Firm in Pakistan | Asma Law Associates",
    template: "%s | Asma Law Associates",
  },
  description:
    "Multidisciplinary Pakistani law firm in Faisalabad, Lahore, Karachi and Islamabad. Family, property, banking, cyber, civil and criminal matters.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} ${nastaliq.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-ivory text-ink">
        <Providers>
          <SiteLoader />
          <a className="skip" href="#main">
            Skip to content
          </a>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <WhatsAppFloat />
        </Providers>
      </body>
    </html>
  );
}

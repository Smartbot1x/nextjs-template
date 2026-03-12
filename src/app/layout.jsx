import { Geist } from "next/font/google";
import "./globals.css";
import LogoutButton from "@/components/logout-button";
import Header from "@/components/header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: {
    template: "%s | template-nextjs",
    default: "template-nextjs",
  },
  description:
    "Discover, Play, and Share Your Favorite Tunes with iPlayMusic - spotify clone",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable}  antialiased`}>
        <header className="bg-primary text-background-hover shadow-md">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
            <Header />
            <LogoutButton />
          </div>
        </header>

        <main>{children}</main>
      </body>
    </html>
  );
}

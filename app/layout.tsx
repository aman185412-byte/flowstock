import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import { InventoryProvider } from "./context/inventory-context";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FlowStock",
  description: "FlowStock｜Omnichannel Retail Operations & Inventory Control Tower",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex min-h-screen bg-gray-50 text-gray-900">
        <InventoryProvider>
          <div className="flex w-full">
            <Sidebar />

            <div className="flex-1 min-h-screen">
              <Header />

              <main className="mx-auto max-w-7xl px-6 py-8 lg:px-10">{children}</main>
            </div>
          </div>
        </InventoryProvider>
      </body>
    </html>
  );
}

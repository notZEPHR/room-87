import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import TanstackProvider from "@/components/providers/tanstack-provider";
import {GooeyToaster} from "@/components/ui/goey-toaster";
import {NetworkProvider} from "@/components/providers/network-provider";
import {OfflineBanner} from "@/components/network/offline-banner";
import {AuthProvider} from "@/lib/context/auth-context";
import {ThemeProvider} from "@/components/providers/theme-provider";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Room 87",
  description: "A management web application for session management and expense tracking for Room 87 Gaming Lounge.",
  icons: { icon: "favicon.png" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", geistSans.variable, geistMono.variable, "font-sans", inter.variable)}
      suppressHydrationWarning={true}
    >
      <body className="min-h-full flex flex-col">
        <NetworkProvider>
          <TanstackProvider>
            <AuthProvider>
              <ThemeProvider
                attribute="class"
                defaultTheme="dark"
                enableSystem
                disableTransitionOnChange
              >
                <OfflineBanner/>
                {children}
              </ThemeProvider>
              <GooeyToaster position="top-right" duration={3000} showTimestamp={false} closeButton={true}/>
            </AuthProvider>
          </TanstackProvider>
        </NetworkProvider>
      </body>
    </html>
  );
}

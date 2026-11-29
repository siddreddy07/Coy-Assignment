import type { Metadata } from "next"
import { Bricolage_Grotesque } from "next/font/google"

import "./globals.css"
import { TabBar } from "@/components/tab-bar"

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-sans",
})

export const metadata: Metadata = {
  title: "Coy Discover",
  description: "Find out who likes you back.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${bricolage.variable} font-sans antialiased`}>
      <body>
        {/* bottom padding keeps the content above the tab bar */}
        <main className="mx-auto flex min-h-svh w-full max-w-[440px] flex-col px-5 pt-6 pb-28">
          {children}
        </main>
        <TabBar />
      </body>
    </html>
  )
}

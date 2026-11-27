import type { Metadata, Viewport } from "next";
import "./globals.css";

import { AppProviders } from "@/providers/app-provider";


export const metadata: Metadata = {
  title: {
    default: "Metron — Business Control Center",
    template: "%s | Metron"
  },
  description: "Manage inventory, purchases, sales, payments, vouchers and business performance in one place",
  applicationName: "Metron"
};

export const viewport: Viewport = {
  themeColor: "#12243b",
  width: "device-width",
  initialScale: 1
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
    >
      <head>
        <script
        dangerouslySetInnerHTML={{
          __html: `(function(){
          try{
          var t = localStorage.getItem("matron.theme")
          var d = window.matchMedia("(prefers-color-scheme: dark)").matches;
          if(t === "dark" || (t === null && d)) {
          document.documentElement.classList.add("dark")
          }
          } catch(e){}
          }) ()`
        }}
        >

        </script>
        <body className="min-h-full flex flex-col">
          <AppProviders>
            {children}
          </AppProviders>
        </body>
      </head>
    </html>
  );
}

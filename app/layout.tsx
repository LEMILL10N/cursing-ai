import type { Metadata } from "next";
import "./globals.css";
export const metadata:Metadata={title:"Nora — AI Website Assistant",description:"A simple AI website assistant powered by Gemini and n8n.",icons:{icon:"/favicon.svg"}};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="ar"><body>{children}</body></html>}

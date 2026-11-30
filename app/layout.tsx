import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://nora-n8n-chat.wiryloon18.chatgpt.site";
export const metadata: Metadata = {
  title: "3abdl7a9 lm9awd — AI Assistant",
  description: "Sowl. Fhem. W khelli l'khadma 3lih. AI assistant powered by Gemini and n8n.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "3abdl7a9 lm9awd",
    description: "AI Website Assistant",
    url: siteUrl,
    images: [{ url: `${siteUrl}/og.png`, width: 1672, height: 941, alt: "3abdl7a9 lm9awd AI assistant" }],
  },
  twitter: { card: "summary_large_image", title: "3abdl7a9 lm9awd", description: "AI Website Assistant", images: [`${siteUrl}/og.png`] },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ar"><body>{children}</body></html>;
}
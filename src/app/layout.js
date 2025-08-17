import { Inter } from "next/font/google";
import "../styles/globals.css";
import 'highlight.js/styles/atom-one-dark.css'; // Or any other theme you prefer

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
  title: "Custom GPT - Modern AI Chat Interface",
  description: "A modern, sleek chat interface inspired by CustomGPT desktop app with enhanced UX",
  keywords: "AI, Chat, GPT, Modern UI, Conversation",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

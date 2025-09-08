// app/layout.tsx
import "./globals.css";
import { ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import ClientProvider from "./ClientProvider";

// QueryClient must be created on the client
const queryClient = new QueryClient();

// **Server-side metadata**
export const metadata = {
  title: "Product Dashboard",
  description: "A responsive product dashboard built with Next.js, TypeScript, and TailwindCSS",
};

// Layout itself is a **server component** (no "use client" here)
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 min-h-screen">
        {/* Wrap client components in a separate provider */}
        <ClientProvider>{children}</ClientProvider>
      </body>
    </html>
  );
}

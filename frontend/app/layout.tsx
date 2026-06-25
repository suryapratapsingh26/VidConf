import type { Metadata } from "next";
import "./globals.css";
import { MeetingProvider } from "@/context/MeetingContext";
import { UserProvider } from "@/context/UserContext";

export const metadata: Metadata = {
  title: "Zoom Clone",
  description: "Production-ready video conferencing platform built with Next.js, FastAPI, and Jitsi."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <UserProvider>
          <MeetingProvider>{children}</MeetingProvider>
        </UserProvider>
      </body>
    </html>
  );
}

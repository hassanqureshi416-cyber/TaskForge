import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import Providers from "@/components/Providers";
import AuthControls from "@/components/AuthControls";

export const metadata: Metadata = {
  title: "TaskForge",
  description: "Mini Jira/Linear issue tracker prototype",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-neutral-50 text-neutral-900">
        <Providers>
          <div className="flex">
            <Sidebar />
            <main className="min-h-screen flex-1">
            <header className="sticky top-0 z-30 border-b border-neutral-800 bg-neutral-950/80 backdrop-blur">
 <div className="flex h-12 w-full items-center justify-between px-6">
    <div className="text-xs font-medium text-neutral-300">
      Build: <span className="text-neutral-50">UI prototype</span>
    </div>

    <div className="flex items-center gap-3">
      <div className="hidden sm:block text-xs font-medium text-neutral-300">
        Local Dev
      </div>
      <AuthControls />
    </div>
  </div>
</header>

              <div className="mx-auto max-w-6xl px-6 py-6">{children}</div>
            </main>
          </div>
        </Providers>
      </body>
    </html>
  );
}
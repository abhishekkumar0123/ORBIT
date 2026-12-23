import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ORBIT — Creative Collaboration Platform",
  description: "A digital space where creative professionals showcase work, discover inspiration, and collaborate on projects",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="min-h-full antialiased">
      <body className="min-h-full bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}

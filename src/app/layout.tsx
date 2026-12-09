import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "AI Cloud Workspace",
  description: "複数のAIモデルを利用できるクラウドワークスペース",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}

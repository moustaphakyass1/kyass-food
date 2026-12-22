import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kyass Food - Commander en ligne",
  description: "Commandez vos plats préférés à mali",
    icons: {
    icon: "/file.webp",
    apple: "/file.webp",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}

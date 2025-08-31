import "./globals.css";
import Navbar from "@/components/layout/Navbar";

export const metadata = {
  title: "Movie App",
  description: "Movie list with favorites",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-100 min-h-screen">
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}

import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Sustainable Living",
  description: "Eco-friendly marketplace and sustainability tools",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-green-50 text-gray-800">
        {/* 🌿 Navigation Bar */}
        <nav className="bg-green-700 text-white py-4 px-8 flex justify-center gap-6 shadow-md">
          <Link href="/" className="hover:text-yellow-200 transition">
            Home
          </Link>
          <Link href="/products" className="hover:text-yellow-200 transition">
            Products
          </Link>
          <Link href="/carbon" className="hover:text-yellow-200 transition">
            Carbon
          </Link>
          <Link href="/plastic" className="hover:text-yellow-200 transition">
            Plastic
          </Link>
        </nav>

        {/* Page Content */}
        <main className="p-6">{children}</main>
      </body>
    </html>
  );
}
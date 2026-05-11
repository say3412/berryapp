import "./globals.css";
import Link from "next/link";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <header>
          <Link href={"/"}>Home</Link> &nbsp;&nbsp;
          <Link href={"/search"}>검색</Link> &nbsp;&nbsp;
          <Link href={"/sales/1"}>1번 상품</Link>
        </header>
        {children}
      </body>
    </html>
  );
}

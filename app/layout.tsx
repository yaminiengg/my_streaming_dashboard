import "./globals.css";

export const metadata = {
  title: "My Dashboard",
  description: "Streaming dashboard",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

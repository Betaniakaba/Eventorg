import "./globals.css";

export const metadata = {
  title: "Gathr — the AI staff for development-sector events",
  description:
    "Seven AI agents that plan, budget, promote and report on NGO and UN events. Free to try, from $29/month.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

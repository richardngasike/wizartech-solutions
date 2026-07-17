import "./globals.css";

export const metadata = {
  title: "WizarTech Solutions — Your Trusted Technology Partner",
  description:
    "Mobile and computer repair, web and mobile development, software troubleshooting, and genuine electronics in Nairobi. Repair. Develop. Solve. Innovate.",
  keywords: [
    "phone repair Nairobi",
    "computer repair Nairobi",
    "web development Kenya",
    "app development Nairobi",
    "electronics Kenya",
  ],
  openGraph: {
    title: "WizarTech Solutions",
    description: "Your trusted technology partner in Nairobi.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Rajdhani:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

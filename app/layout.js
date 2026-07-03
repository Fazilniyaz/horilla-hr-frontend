import Script from "next/script";

export const metadata = {
  title: "Horilla",
  description: "Horilla HRMS — static dummy frontend replica",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="/ohr/css/style.min.css" />
        <link rel="stylesheet" href="/ohr/css/extra.css" />
        <link rel="icon" type="image/png" href="/ohr/favicons/favicon-32x32.png" />
        <meta name="theme-color" content="orangered" />
      </head>
      <body>
        {children}
        {/* ionicons web-components — same version Horilla ships */}
        <Script
          type="module"
          src="https://unpkg.com/ionicons@7.1.0/dist/ionicons/ionicons.esm.js"
          strategy="afterInteractive"
        />
        <Script
          noModule
          src="https://unpkg.com/ionicons@7.1.0/dist/ionicons/ionicons.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}

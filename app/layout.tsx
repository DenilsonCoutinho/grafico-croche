import type { Metadata } from "next";
import Script from "next/script";
import "@fontsource/fredoka/500.css";
import "@fontsource/fredoka/600.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/600.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.desenhoemcroche.com"),
  title: process.env.NEXT_PUBLIC_APP_NAME || "Gráfico de Crochê",
  description: "Transforme qualquer foto ou desenho num gráfico de crochê pronto para fazer.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.webmanifest",
  // Prévia do link (WhatsApp, Instagram, Facebook): a imagem vem de app/opengraph-image.jpg
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: "Desenho em Crochê",
    title: "Desenho em Crochê: sua foto vira gráfico de crochê",
    description: "O app monta o gráfico e a receita carreira por carreira. Gráficos ilimitados.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Desenho em Crochê: sua foto vira gráfico de crochê",
    description: "O app monta o gráfico e a receita carreira por carreira. Gráficos ilimitados.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>
        {children}
        {/* Pixel da Meta (anúncios) */}
        <Script id="meta-pixel" strategy="afterInteractive">{`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','2312398592955906');fbq('track','PageView');`}</Script>
        <noscript>
          <img height="1" width="1" style={{ display: "none" }} alt="" src="https://www.facebook.com/tr?id=2312398592955906&ev=PageView&noscript=1" />
        </noscript>
        {/* Microsoft Clarity (mapas de calor e gravações) */}
        <Script id="ms-clarity-tag" strategy="afterInteractive">{`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","zn2px2m88d");`}</Script>
      </body>
    </html>
  );
}

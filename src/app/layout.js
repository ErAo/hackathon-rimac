import { Poppins } from "next/font/google";
import "./globals.scss";
import PrototypeBanner from "@/components/front/block/PrototypeBanner/PrototypeBanner";

const poppins = Poppins({ subsets: ["latin"], weight: ['400', '500', '600', '700']});

export const metadata = {
  title: "Hackathon Rimac · Prototipo de campañas conversacionales",
  description: "Prototipo desarrollado para una hackathon: campañas interactivas con formulario tipo chat, quiz y encuestas. No es un sitio oficial de Rimac.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className={poppins.className}>
        <PrototypeBanner />
        {children}
      </body>
    </html>
  );
}

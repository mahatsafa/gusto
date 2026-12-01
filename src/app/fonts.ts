import { Archivo, JetBrains_Mono, Manrope } from "next/font/google";

// Font di-host sendiri oleh Next.js saat build (tidak memanggil Google saat dibuka pengunjung).
const archivo = Archivo({ subsets: ["latin"], weight: ["700", "800", "900"], variable: "--font-archivo" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

// Dipakai semua root layout (publik, admin, dan global-not-found).
export const fontVariables = `${archivo.variable} ${manrope.variable} ${jetbrains.variable}`;

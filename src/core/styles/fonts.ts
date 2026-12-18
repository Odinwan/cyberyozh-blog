import { Fraunces, Inter } from "next/font/google";

const sans = Inter({ subsets: ["latin", "cyrillic"], variable: "--font-sans", display: "swap" });
const display = Fraunces({ subsets: ["latin"], variable: "--font-display", display: "swap" });

export const fontVariables = `${sans.variable} ${display.variable}`;

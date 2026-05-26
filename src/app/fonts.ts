import {
  IBM_Plex_Mono,
  IBM_Plex_Sans,
  IBM_Plex_Serif,
  Uncial_Antiqua,
} from "next/font/google";

export const UncialAntiqua = Uncial_Antiqua({
  weight: ["400"],
  display: "swap",
  subsets: ["latin"],
  variable: "--font-uncial-antiqua",
});

export const IbmPlexSans = IBM_Plex_Sans({
  weight: ["100", "200", "300", "400", "500", "600", "700"],
  display: "swap",
  subsets: ["latin"],
  variable: "--font-ibm-plex-sans",
});

export const IbmPlexMono = IBM_Plex_Mono({
  weight: ["100", "200", "300", "400", "500", "600", "700"],
  display: "swap",
  subsets: ["latin"],
  variable: "--font-ibm-plex-mono",
});

export const IbmPlexSerif = IBM_Plex_Serif({
  weight: ["100", "200", "300", "400", "500", "600", "700"],
  display: "swap",
  subsets: ["latin"],
  variable: "--font-ibm-plex-serif",
});

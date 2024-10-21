import { Alexandria, Inter, Poppins, Roboto_Mono  } from "next/font/google";
import localFont from 'next/font/local'

export const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const roboto_mono = Roboto_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-roboto-mono",
});

export const alexandria = Alexandria({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-alexandria",
});

export const poppins = Poppins({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-poppins",
  weight: "400",
});

export const BrushScriptMT = localFont({
  src:[
    {
      path:"./fonts/brushmc.ttf",
    }
  ]
})

export const bahnschrift = localFont({
  src:[
    {
      path:"./fonts/bahnschrift.ttf",
    }
  ]
})
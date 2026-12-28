import { Geologica } from "next/font/google";

// SHRP cuts the letter corners sharp: home.css turns it up for titles only. Greek is included for /el later.
export const geologica = Geologica({ variable: "--font-home", subsets: ["latin", "greek"], axes: ["SHRP"] });

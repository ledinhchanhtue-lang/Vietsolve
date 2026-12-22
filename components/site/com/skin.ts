import { Archivo } from "next/font/google"

const face = Archivo({ subsets: ["latin", "vietnamese"], axes: ["wdth"], variable: "--display" })

/** vietsolve.com: white workshop, one wide grotesque for everything. */
export const fonts = face.variable

"use client"

import { motion } from "framer-motion"
import { LacMark } from "@/components/tech/lac-mark"
import { cn } from "@/lib/utils"

/**
 * Section heading — eyebrow with the Lạc bird, title in two tones, subtitle.
 *
 * Title lines rise out of their own masks one after another. With two or more
 * lines the last one takes the brand red; a single line stays charcoal.
 */
export function SectionHeading({
  eyebrow,
  lines,
  subtitle,
  align = "center",
  className,
}: {
  eyebrow?: string
  lines: readonly string[]
  subtitle?: string
  align?: "center" | "left"
  className?: string
}) {
  const fade = {
    hidden: { opacity: 0, y: 12 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      transition={{ staggerChildren: 0.09 }}
      className={cn(align === "center" && "text-center", className)}
    >
      {eyebrow && (
        <motion.p
          variants={fade}
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-red-600 sm:text-sm"
        >
          <LacMark className="h-4 w-4 shrink-0" />
          {eyebrow}
        </motion.p>
      )}
      <h2 className={cn("text-3xl font-bold leading-[1.15] tracking-tight text-gray-900 sm:text-4xl lg:text-5xl", eyebrow && "mt-3")}>
        {lines.map((line, i) => (
          <span key={line} className="vs-line">
            <motion.span
              variants={{
                hidden: { y: "115%" },
                show: { y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
              }}
              className={cn("block", lines.length > 1 && i === lines.length - 1 && "text-red-600")}
            >
              {line}{" "}
            </motion.span>
          </span>
        ))}
      </h2>
      {subtitle && (
        <motion.p
          variants={fade}
          className={cn("mt-4 max-w-2xl text-lg text-gray-600", align === "center" && "mx-auto")}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  )
}

"use client";

import { motion } from "framer-motion";
import { heroCTAData } from "@/data/home";
import Image from "next/image";
import Link from "next/link";

export default function HeroCta() {
  const { backgroundImage, title, highlight, buttons } = heroCTAData;

  return (
    <section className="relative h-[500px] md:h-[550px] flex items-center justify-center overflow-hidden text-white">
      
      <div className="absolute inset-0">
        <Image
          src={backgroundImage}
          alt="CTA Background"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 to-green-900/30 z-10" />
      </div>

      <motion.div
        className="relative z-20 px-6 text-center max-w-4xl"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-snug mb-8 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
          {title}
          <span className="text-green-400"> {highlight}</span>
        </h2>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          {buttons.map((btn, idx) => {
            const Icon = btn.icon;
            return (
              <Link
                key={idx}
                href={btn.href}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-white text-gray-900 hover:bg-green-500 hover:text-white transition duration-300"
              >
                <Icon className="text-green-500 group-hover:text-white transition" />
                {btn.text}
              </Link>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}

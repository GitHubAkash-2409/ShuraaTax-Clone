"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { FaClock, FaPhoneAlt } from "react-icons/fa";
import { heroData } from "@/data/home";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-[#0c1b2a] via-[#12263f] to-[#0c1b2a] text-white overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-green-500/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl -z-10"></div>

      <div className="container mx-auto px-6 lg:px-12 py-20 flex flex-col lg:flex-row items-center justify-between gap-12">
       
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-xl text-center lg:text-left"
        >
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-6 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
            {heroData.title.split("Better")[0]}{' '}
            <span className="text-green-400">Better</span>
            {heroData.title.split("Better")[1]}
          </h1>

          <p className="text-gray-300 text-base sm:text-lg mb-8">
            {heroData.subtitle}
          </p>

          <motion.a
            href={heroData.cta.href}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="inline-block bg-green-500 text-white px-6 sm:px-8 py-3 rounded-lg font-semibold shadow-lg hover:bg-green-600 transition"
          >
            {heroData.cta.text}
          </motion.a>

          <div className="flex flex-wrap justify-center lg:justify-start items-center gap-6 mt-8 text-sm text-gray-300">
            <div className="flex items-center gap-2">
              <FaClock className="text-green-400" />
              <span>{heroData.contact.hours}</span>
            </div>
            <div className="flex items-center gap-2">
              <FaPhoneAlt className="text-green-400" />
              <span>{heroData.contact.phone}</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src={heroData.image}
              alt="Hero Accountant"
              width={500}
              height={500}
              className="rounded-2xl"
              priority
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="absolute top-6 -left-8 bg-white text-gray-800 rounded-xl shadow-lg px-5 py-3"
          >
            <p className="text-xs text-gray-500">{heroData.stats.revenue.label}</p>
            <p className="text-xl font-bold">{heroData.stats.revenue.value}</p>
            <span className="text-green-500 text-xs">{heroData.stats.revenue.trend}</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
            className="absolute bottom-6 -right-8 bg-white rounded-xl shadow-lg px-4 py-3 flex items-center gap-2"
          >
            {heroData.stats.chart.months.map((m, idx) => (
              <div key={m} className="flex flex-col items-center">
                <div
                  className={`w-3 sm:w-4 rounded-full ${
                    idx === heroData.stats.chart.activeIndex
                      ? "h-16 bg-green-500"
                      : "h-8 bg-gray-300"
                  }`}
                />
                <span className="text-[10px] text-gray-500 mt-1">{m}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

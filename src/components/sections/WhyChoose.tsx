"use client";

import { motion } from "framer-motion";
import { FaBriefcase, FaMoneyCheckAlt, FaShieldAlt } from "react-icons/fa";
import { whyChooseData } from "@/data/home";

export default function WhyChoose() {
  const icons = [FaBriefcase, FaMoneyCheckAlt, FaShieldAlt];

  return (
    <section className="py-20 bg-gray-50">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="container mx-auto px-6 lg:px-12 text-center mb-12"
      >
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
          {whyChooseData.title}
        </h2>
        <p className="mt-4 text-gray-600 max-w-3xl mx-auto">
          {whyChooseData.subtitle}
        </p>
      </motion.div>

      <div className="container mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {whyChooseData.cards.map((card, idx) => {
          const IconComponent = icons[idx];

          return (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03 }}
              className="bg-white border border-gray-200 rounded-lg p-8 text-center shadow hover:shadow-lg transition-shadow duration-300"
            >
              <div className="text-5xl font-bold text-gray-200 mb-4">{card.id}</div>

              <div className="inline-flex items-center justify-center w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 text-green-500 text-2xl">
                <IconComponent />
              </div>

              <h3 className="text-xl font-semibold text-gray-900 mb-3">{card.title}</h3>

              <p className="text-gray-600 text-sm mb-6">{card.description}</p>

              <a
                href="#"
                className="text-green-400 font-semibold inline-flex items-center gap-1 hover:gap-2 transition-all"
              >
                Read More <span className="text-lg">+</span>
              </a>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

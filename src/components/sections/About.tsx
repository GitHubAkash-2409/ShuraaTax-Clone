"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { aboutData } from "@/data/home";
import { FaPhoneAlt } from "react-icons/fa";

export default function About() {
  return (
    <section className="relative py-20 bg-white">
      <div className="container mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="relative w-full max-w-[520px] mx-auto">
          <div className="absolute -top-10 -left-10 w-[300px] h-[300px] bg-gradient-to-br from-green-100 to-green-200 rounded-3xl blur-2xl opacity-60" />
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative z-10 rounded-2xl overflow-hidden shadow-xl"
          >
            <Image
              src="/assets/about-shuraa-tax-consultants-accountants.webp"
              alt="About Shuraa Tax"
              width={700}
              height={500}
              className="object-cover object-center w-full h-full"
            />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="space-y-8 text-center lg:text-left"
        >
          <p className="text-green-600 font-semibold uppercase tracking-wider text-sm">
            {aboutData.subtitle}
          </p>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent leading-tight">
            {aboutData.title}
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
            {aboutData.description}
          </p>

          <div className="grid sm:grid-cols-2 gap-6 pt-4">
            {aboutData.features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.15, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-4 bg-gray-50 hover:bg-green-50 p-5 rounded-xl transition-all duration-300"
                >
                  <div className="flex-shrink-0 bg-green-100 p-3 rounded-lg">
                    <Icon className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg text-gray-900 mb-1">
                      {feature.title}
                    </h4>
                    <p className="text-gray-600 text-sm">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                delay: aboutData.features.length * 0.15,
                duration: 0.6,
              }}
              viewport={{ once: true }}
              className="flex items-center justify-center gap-4 bg-gradient-to-br from-[#0c1b2a] via-[#12263f] to-[#0c1b2a] p-2 rounded-xl shadow-lg"
            >
              <div className="flex-shrink-0 bg-green-900/40 p-3 rounded-lg">
                <FaPhoneAlt className="w-6 h-6 text-green-400" />
              </div>

              <div>
                <h4 className="font-semibold text-lg text-white mb-1">
                  Need Help? Call
                </h4>
                <p className="text-gray-300 text-sm">+971 4408 1900</p>
              </div>
            </motion.div>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start mt-10">
            <a
              href={aboutData.cta.link}
              className="inline-block bg-gradient-to-r from-green-600 to-green-700 text-white px-8 py-4 rounded-xl shadow-lg text-lg font-semibold hover:from-green-700 hover:to-green-800 transition-all duration-300"
            >
              {aboutData.cta.text}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { servicesData } from "@/data/home";

export default function Services() {
  return (
    <section className="relative py-20 bg-gradient-to-br from-[#0c1b2a] via-[#12263f] to-[#0c1b2a] overflow-hidden">
      <div className="absolute top-0 left-0 w-64 h-64 bg-green-500/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl -z-10"></div>

      <div className="container mx-auto px-6 lg:px-12 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <p className="text-green-400 font-semibold uppercase tracking-widest">
            Our Services
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
            Premium Solutions <br />
            <span className="bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
              That Drive Success
            </span>
          </h2>
          <p className="mt-4 text-gray-300 text-lg">
            Explore our tailored services designed to help your business thrive
            in the UAE market.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 justify-center items-center">
          {servicesData.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              viewport={{ once: true }}
              className="relative group bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 p-6 flex flex-col"
            >
              <div className="relative w-full h-48 overflow-hidden rounded-xl">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              </div>

              <div className="mt-6 flex flex-col flex-1">
                <h3 className="font-bold text-xl text-white mb-3 group-hover:text-green-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-300 text-sm flex-1">
                  {service.description}
                </p>

                <a
                  href="#"
                  className="mt-5 inline-flex items-center gap-2 text-green-400 font-semibold group-hover:gap-3 transition-all"
                >
                  Learn More
                  <span className="text-xl">→</span>
                </a>
              </div>
            </motion.div>
          ))}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <p className="text-gray-300 font-medium text-lg">
              To Know More About{" "}
              <span className="text-green-400">Our Services</span>
            </p>
            <a
              href="/services"
              className="inline-block mt-3 text-green-400 font-semibold border-b border-green-400 hover:text-white hover:border-white transition-colors"
            >
              Click Here
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

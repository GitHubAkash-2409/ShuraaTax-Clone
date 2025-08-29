"use client";

import { teamData } from "@/data/home";
import { motion, Variants } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import Image from "next/image";
import "swiper/css";

const containerVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1],
      staggerChildren: 0.2,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

export default function TeamSlider() {
  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-32 xl:px-40 bg-[url('/assets/1.png')] bg-cover bg-center overflow-hidden">
      
  <div className="absolute top-0 left-0 w-64 h-64 bg-amber-300/30 rounded-full blur-3xl -z-10" />
  <div className="absolute top-0 right-0 w-72 h-72 bg-orange-400/30 rounded-full blur-3xl -z-10" />

  <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-300/30 rounded-full blur-3xl -z-10" />
  <div className="absolute bottom-0 right-0 w-72 h-72 bg-orange-400/30 rounded-full blur-3xl -z-10" />

  <div className="absolute inset-0 bg-amber-900/60 -z-10" />


      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="text-center max-w-3xl mx-auto mb-14"
      >
        <p className="text-green-500 uppercase tracking-widest font-semibold mb-2">
          {teamData.sectionTag}
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent leading-tight">
          {teamData.title}{" "}
          <span className="text-green-500">{teamData.highlight}</span>
        </h2>
        <p className="text-gray-600 mt-4 text-base sm:text-lg">
          {teamData.description}
        </p>
      </motion.div>

      <Swiper
        slidesPerView={1}
        spaceBetween={24}
        breakpoints={{
          640: { slidesPerView: 2 },
          768: { slidesPerView: 3 },
          1024: { slidesPerView: 4 },
        }}
        loop
        autoplay={{ delay: 5000 }}
        modules={[Autoplay]}
        className="!px-2 sm:!px-4 md:!px-8"
      >
        {teamData.members.map((member, idx) => (
          <SwiperSlide key={idx}>
            <motion.div
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, rotateX: 3, rotateY: 3 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="bg-white/60 backdrop-blur-xl border border-gray-200 rounded-2xl shadow-lg overflow-hidden p-6 text-center transition-all duration-300 max-w-sm mx-auto"
            >
              <div className="relative w-28 h-28 sm:w-32 sm:h-32 mx-auto mb-5 rounded-full p-[2px] bg-gradient-to-br from-green-400 to-green-600">
                <div className="rounded-full overflow-hidden w-full h-full bg-white relative">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(max-width: 640px) 112px, 128px"
                    className="object-cover"
                  />
                </div>
              </div>

              <h3 className="text-lg font-semibold text-gray-900">
                {member.name}
              </h3>
              <p className="text-sm text-gray-500">{member.designation}</p>
            </motion.div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

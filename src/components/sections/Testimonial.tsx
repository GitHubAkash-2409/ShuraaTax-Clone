"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import { testimonialData } from "@/data/home";
import { motion } from "framer-motion";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const QuoteIcon = testimonialData.quoteIcon;

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  return (
    <section className="w-full bg-gray-50 py-20 px-6 lg:px-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center [grid-auto-flow:dense]">
        
        <motion.div
          className="lg:col-span-6"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <p className="text-sm text-green-500 font-semibold tracking-widest mb-3 uppercase">
            {testimonialData.sectionTag}
          </p>

          <h2 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent leading-tight mb-10">
            {testimonialData.title}{" "}
            <span className="text-green-500">{testimonialData.highlight}</span>
          </h2>

          <div className="bg-white shadow-xl rounded-2xl p-8 relative">
            <div className="absolute -top-6 -left-6 bg-green-500 text-white w-12 h-12 flex items-center justify-center rounded-full shadow-lg">
              {QuoteIcon && <QuoteIcon className="text-2xl" />}
            </div>

            <Swiper
              modules={[Pagination]}
              slidesPerView={1}
              pagination={{ clickable: true }}
              onSlideChange={(s) => setActiveIndex(s.realIndex)}
              className="!pb-12"
            >
              {testimonialData.testimonials.map((t) => (
                <SwiperSlide key={t.id}>
                  <p className="text-lg text-slate-700 leading-relaxed mb-6">
                    “{t.text}”
                  </p>
                </SwiperSlide>
              ))}
            </Swiper>

            <div className="mt-6 flex items-center justify-between">
              <div className="ml-6">
                {testimonialData.clientLogos &&
                  testimonialData.clientLogos[activeIndex] && (
                    <div className="w-24 h-14 relative rounded-md overflow-hidden bg-white/80 p-2 flex items-center justify-center">
                      <Image
                        src={testimonialData.clientLogos[activeIndex]}
                        alt={`client-${activeIndex}`}
                        fill
                        sizes="96px"
                        style={{ objectFit: "contain" }}
                      />
                    </div>
                  )}
              </div>
              <div className="flex text-yellow-500 text-2xl">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className="mr-1">
                    &#9733;
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="lg:col-span-6 flex justify-center lg:justify-end"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="relative w-[320px] sm:w-[420px] md:w-[500px] lg:w-[520px]">
            <div className="w-full h-[280px] sm:h-[360px] md:h-[420px] relative">
              <Image
                src={testimonialData.image}
                alt="clients"
                fill
                className="rounded-[32px]"
                style={{ objectFit: "contain" }}
              />
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

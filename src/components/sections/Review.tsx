"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { FaStar } from "react-icons/fa";
import { motion } from "framer-motion";
import Image from "next/image";
import { SiGoogle } from "react-icons/si";
import { BsCheckCircleFill } from "react-icons/bs";

import reviews from "@/data/home";

export default function Reviews() {
  return (
    <section className="relative py-24 bg-gradient-to-b from-white via-gray-50 to-white overflow-hidden">
      
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(72,187,120,0.12),transparent_50%)]" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-green-100 rounded-full blur-3xl opacity-30 -z-10" />

      <div className="container mx-auto px-6 lg:px-12">
       
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-green-600 font-semibold tracking-wide uppercase">
            Voices Of Approval
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
            Clients Say It <span className="text-green-600">Best!</span>
          </h2>
          <p className="mt-5 text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
            Don&apos;t just take our word for it! See why businesses trust{" "}
            <span className="font-semibold text-gray-800">Shuraa Tax</span> for
            their tax and accounting needs.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 items-start">
          
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="relative bg-white shadow-2xl rounded-3xl p-10 flex flex-col items-center text-center border border-gray-100 hover:shadow-green-200 transition"
          >
            <div className="w-24 h-24 rounded-full bg-[#0c1b2a] p-3 flex items-center justify-center mb-6 shadow-md">
              <Image
                src="/assets/shuraa_tax_logo_wg.webp"
                width={80}
                height={80}
                alt="Shuraa Logo"
              />
            </div>
            <h3 className="font-bold text-lg text-gray-900 mb-2">
              Shuraa Tax Accounting & Auditing
            </h3>
            <div className="flex items-center justify-center text-yellow-400 text-2xl mb-3">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} />
              ))}
            </div>
            <p className="text-gray-600 mb-6 text-sm">475 Google reviews</p>
            <a
              href="#"
              className="px-6 py-2 rounded-full border border-green-600 text-green-600 font-semibold hover:bg-green-600 hover:text-white transition duration-300 shadow-sm hover:shadow-green-200"
            >
              Write a review
            </a>
          </motion.div>

          <div className="lg:col-span-3">
            <Swiper
              modules={[Navigation, Autoplay]}
              spaceBetween={28}
              slidesPerView={1}
              navigation
              autoplay={{ delay: 4500 }}
              breakpoints={{
                640: { slidesPerView: 1 },
                768: { slidesPerView: 2 },
                1280: { slidesPerView: 3 },
              }}
            >
              {reviews.map((review, idx) => (
                <SwiperSlide key={idx}>
                  <motion.div
                    whileHover={{ y: -8, scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                    className="relative group bg-white rounded-3xl shadow-lg border border-gray-100 p-8 h-full flex flex-col transition-all duration-300 overflow-hidden hover:shadow-2xl hover:border-green-200"
                  >
                    <div className="flex items-center mb-6">
                      <div className="w-14 h-14 flex items-center justify-center rounded-full bg-gradient-to-r from-green-600 to-green-400 text-white font-bold text-lg shadow-md">
                        {review.name.charAt(0)}
                      </div>
                      <div className="ml-4">
                        <h3 className="font-semibold text-gray-800 text-base flex items-center gap-1">
                          {review.name}
                          <BsCheckCircleFill className="text-green-500 text-sm" />
                        </h3>
                        <p className="text-xs text-gray-400">{review.date}</p>
                      </div>
                      <SiGoogle className="ml-auto text-green-600 text-lg" />
                    </div>

                    <div className="flex text-yellow-400 mb-4">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <FaStar key={i} />
                      ))}
                    </div>

                    <p className="text-gray-700 text-sm leading-relaxed relative z-10">
                      {review.review.length > 160
                        ? review.review.slice(0, 160) + "..."
                        : review.review}
                    </p>
                    {review.review.length > 160 && (
                      <button className="mt-3 text-green-600 text-xs font-semibold hover:underline">
                        Read more
                      </button>
                    )}

                    <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-green-400 opacity-70 group-hover:opacity-100 transition" />
                  </motion.div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
}

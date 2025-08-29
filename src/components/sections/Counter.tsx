"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { statsData } from "@/data/home";

export default function Counter() {
  const [counts, setCounts] = useState(statsData.map(() => 0));

  useEffect(() => {
    const durations = statsData.map(() => 2000);
    const startTimes = Array(statsData.length).fill(null);

    function animate(timestamp: number) {
      let allDone = true;
      const newCounts = counts.slice();

      statsData.forEach((stat, idx) => {
        if (!startTimes[idx]) startTimes[idx] = timestamp;

        const targetValue = parseInt(stat.value.replace("+", ""), 10);
        const progress = Math.min(
          (timestamp - startTimes[idx]) / durations[idx],
          1
        );

        newCounts[idx] = Math.floor(progress * targetValue);
        if (progress < 1) allDone = false;
      });

      setCounts(newCounts);

      if (!allDone) requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
  }, []);

  return (
    <section className="relative py-20 bg-[url('/assets/1.png')] bg-cover bg-center overflow-hidden">
      
      <div className="absolute top-0 left-0 w-64 h-64 bg-amber-400/20 rounded-full blur-3xl -z-10"></div>
      <div className="absolute top-0 right-0 w-72 h-72 bg-orange-500/20 rounded-full blur-3xl -z-10"></div>

      <div className="absolute inset-0 bg-amber-950/60 -z-0"></div>

      <div className="relative container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 text-center">
          {statsData.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              viewport={{ once: true }}
              className="relative group bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 p-8 flex flex-col justify-center items-center"
            >
              <h3 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
                {counts[idx]}
                {stat.value.includes("+") && (
                  <span className="text-green-400">+</span>
                )}
              </h3>

              <p className="mt-3 text-gray-200 text-lg md:text-xl">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

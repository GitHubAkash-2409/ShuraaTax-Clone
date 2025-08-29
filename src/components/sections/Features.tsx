"use client";
import { motion } from "framer-motion";
import { featuresData } from "@/data/home";
import { circOut } from "framer-motion";


const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.25, when: "beforeChildren" },
  },
};


const getItemVariants = (index: number) => {
  const directions = [
    { x: -50, y: 0 }, 
    { x: 0, y: 50 },  
    { x: 50, y: 0 },  
  ];
  const dir = directions[index % directions.length];

  return {
    hidden: { opacity: 0, ...dir },
    show: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { duration: 0.7, ease: circOut }, 
    },
  };
};

export default function Features() {
  return (
    <section className="relative bg-[#f5f5f5]  py-16 sm:py-20">
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="container mx-auto px-6 lg:px-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10"
      >
        {featuresData.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.id}
              variants={getItemVariants(idx)}
              whileHover={{ y: -8, scale: 1.03 }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
              className="group bg-white/10 backdrop-blur-lg rounded-2xl p-6 sm:p-8 text-gray-800 shadow-xl hover:shadow-2xl border border-white/20 flex flex-col items-center text-center"
            >
              <motion.div
                whileHover={{ rotate: 10, scale: 1.1 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="bg-[#0c1b2a] p-4 rounded-xl mb-4 transition-all duration-300 group-hover:bg-green-600"
              >
                <Icon className="w-10 h-10 text-green-300" />
              </motion.div>

              <p className="text-sm uppercase tracking-wider font-semibold mb-1 flex items-center gap-2">
                <span className="w-6 h-[2px] bg-white/50"></span>
                {item.id}
                <span className="w-6 h-[2px] bg-white/50"></span>
              </p>

              <h4 className="font-bold text-lg sm:text-xl leading-snug">
                {item.title}
              </h4>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}

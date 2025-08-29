"use client";

import { popularSkillsData } from "@/data/home";
import { FaCheckCircle } from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function PopularSkills() {
  const {
    badge,
    title,
    highlight,
    description,
    skills,
    experience,
    cta,
    image,
  } = popularSkillsData;

  const half = Math.ceil(skills.length / 2);
  const leftSkills = skills.slice(0, half);
  const rightSkills = skills.slice(half);

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const stagger = {
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const skillItem = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.4 } },
  };

  return (
    <section className="bg-gradient-to-br from-[#0c1b2a] via-[#12263f] to-[#0c1b2a] text-white py-20 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-64 h-64 bg-green-500/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl -z-10"></div>

      <div className="container mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10 items-center">
       
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <span className="text-green-400 font-semibold tracking-widest uppercase text-sm">
            {badge}
          </span>

          <h2 className="text-4xl sm:text-5xl font-bold mt-4 mb-6 leading-tight bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
            {title} <br />
            <span className="text-green-500">{highlight}</span>
          </h2>

          <p className="text-gray-300 mb-8">{description}</p>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {[leftSkills, rightSkills].map((group, i) => (
              <ul key={i} className="space-y-3">
                {group.map((skill, index) => (
                  <motion.li
                    key={index}
                    className="flex items-center gap-2 text-green-400 font-medium"
                    variants={skillItem}
                  >
                    <FaCheckCircle className="text-green-500" />
                    <span>{skill}</span>
                  </motion.li>
                ))}
              </ul>
            ))}
          </motion.div>

          <motion.div variants={fadeInUp}>
            <Link
              href={cta.link}
              className="inline-flex items-center px-6 py-3 bg-green-500 hover:bg-green-600 text-white text-sm font-bold rounded-full shadow-lg transition"
            >
              {cta.text}
              <span className="ml-2 text-lg">{cta.icon}</span>
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
            <motion.div
            className="absolute -top-5 -right-5 bg-green-500 text-white rounded-br-[80px] rounded-tl-[80px] p-6 w-36 text-center shadow-lg"
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="text-3xl font-bold">165+</div>
            <div className="text-xs uppercase font-semibold tracking-wide">
              Happy Clients
            </div>
          </motion.div>
          <div className="rounded-lg overflow-hidden shadow-xl">
            <Image
              src={image}
              alt="Expert Services"
              width={600}
              height={600}
              className="object-cover w-full h-full"
            />
          </div>

          <motion.div
            className="absolute -bottom-5 -left-5 bg-green-500 text-white rounded-br-[80px] rounded-tl-[80px] p-6 w-36 text-center shadow-lg"
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="text-3xl font-bold">{experience.value}</div>
            <div className="text-xs uppercase font-semibold tracking-wide">
              {experience.label}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

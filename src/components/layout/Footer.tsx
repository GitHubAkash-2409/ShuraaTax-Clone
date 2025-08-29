"use client";
import Link from "next/link";
import Image from "next/image";
import { footerLinks } from "@/data/navigation";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import { motion, Variants, useReducedMotion } from "framer-motion";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      when: "beforeChildren",
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.52,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const ctaVariants: Variants = {
  hidden: { opacity: 0, y: -36 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Footer() {
  const reduceMotion = useReducedMotion();

  const maybeContainer = reduceMotion
    ? { hidden: {}, show: {} }
    : containerVariants;
  const maybeItem = reduceMotion ? { hidden: {}, show: {} } : itemVariants;
  const maybeCta = reduceMotion ? { hidden: {}, show: {} } : ctaVariants;

  return (
    <footer className="bg-gradient-to-br from-[#0c1b2a] via-[#12263f] to-[#0c1b2a] text-white">
      <div className="absolute top-0 left-0 w-64 h-64 bg-green-500/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl -z-10"></div>

      <motion.div
        variants={maybeCta}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="relative overflow-hidden bg-gradient-to-r from-green-700 via-green-600 to-emerald-500 text-white 
             py-8 px-6 sm:px-10 md:px-16 
             flex flex-col md:flex-row items-center justify-between gap-6 
             rounded-2xl sm:rounded-[200px] lg:rounded-[440px] 
             shadow-2xl mx-4 sm:mx-10 md:mx-20 lg:mx-36 xl:mx-44 top-[-64px]"
      >
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-40px] left-[-40px] w-40 sm:w-52 md:w-60 h-40 sm:h-52 md:h-60 bg-white/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ scale: [1.2, 1, 1.2] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[-40px] right-[-40px] w-48 sm:w-60 md:w-72 h-48 sm:h-60 md:h-72 bg-green-300/20 rounded-full blur-3xl"
        />

        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center md:text-left relative z-10"
        >
          <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold leading-snug">
            Get Your <span className="text-yellow-200">Free Consultation</span>
          </h3>
          <p className="mt-1 text-white/90 text-xs sm:text-sm md:text-base">
            Speak to our expert tax advisors & accountants today
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 relative z-10 w-full md:w-auto"
        >
          <motion.a
            href="tel:+971508912062"
            whileHover={{ y: -3, scale: 1.02 }}
            className="flex-1 sm:flex-none w-full sm:w-auto flex items-center justify-center gap-2 bg-white/15 backdrop-blur-lg px-4 sm:px-6 py-3 rounded-full shadow-lg hover:bg-white/25 transition text-sm sm:text-base"
          >
            <FaPhoneAlt className="text-yellow-300 text-base sm:text-lg" />
            <span className="font-medium">+971 508912062</span>
          </motion.a>

          <motion.a
            href="mailto:info@shuraatax.com"
            whileHover={{ y: -3, scale: 1.02 }}
            className="flex-1 sm:flex-none w-full sm:w-auto flex items-center justify-center gap-2 bg-white/15 backdrop-blur-lg px-4 sm:px-6 py-3 rounded-full shadow-lg hover:bg-white/25 transition text-sm sm:text-base"
          >
            <FaEnvelope className="text-yellow-300 text-base sm:text-lg" />
            <span className="font-medium">info@shuraatax.com</span>
          </motion.a>
        </motion.div>
      </motion.div>

      <motion.div
        variants={maybeContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 py-14 px-6"
      >
        <motion.div variants={maybeItem}>
          <Image
            src="/assets/shuraa_tax_logo_wg.webp"
            alt="Shuraa Tax Logo"
            width={160}
            height={60}
            className="mb-5"
          />
          <p className="text-gray-300 text-sm leading-relaxed mb-6">
            Experienced tax agents, accountants, auditors & financial advisors
            helping businesses thrive in Dubai, UAE.
          </p>

          <div className="flex items-center gap-3">
            {footerLinks.socials.map((s) => (
              <motion.a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.name}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white/6 hover:bg-green-500 transition"
                whileHover={{ scale: 1.12 }}
                whileTap={{ scale: 0.95 }}
              >
                <s.icon />
              </motion.a>
            ))}
          </div>
        </motion.div>

        <motion.div variants={maybeItem}>
          <h4 className="text-lg font-semibold mb-4">
            Explore
            <span className="block w-10 h-[2px] bg-green-500 mt-2 rounded-full" />
          </h4>
          <motion.ul
            className="space-y-3 text-gray-300"
            variants={maybeContainer}
          >
            {footerLinks.explore.map((link) => (
              <motion.li key={link.name} variants={maybeItem}>
                <Link href={link.href} className="relative group inline-block">
                  <span className="group-hover:text-green-400 transition">
                    {link.name}
                  </span>
                  <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-green-400 group-hover:w-full transition-all duration-300" />
                </Link>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div variants={maybeItem}>
          <h4 className="text-lg font-semibold mb-4">
            Useful Links
            <span className="block w-10 h-[2px] bg-green-500 mt-2 rounded-full" />
          </h4>
          <motion.ul
            className="space-y-3 text-gray-300"
            variants={maybeContainer}
          >
            {footerLinks.useful.map((link) => (
              <motion.li key={link.name} variants={maybeItem}>
                <Link href={link.href} className="relative group inline-block">
                  <span className="group-hover:text-green-400 transition">
                    {link.name}
                  </span>
                  <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-green-400 group-hover:w-full transition-all duration-300" />
                </Link>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div variants={maybeItem}>
          <h4 className="text-lg font-semibold mb-4">
            Get In Touch
            <span className="block w-10 h-[2px] bg-green-500 mt-2 rounded-full" />
          </h4>
          <motion.ul
            className="space-y-4 text-gray-300 text-sm"
            variants={maybeContainer}
          >
            <motion.li className="flex items-start gap-3" variants={maybeItem}>
              <FaPhoneAlt className="text-green-400 mt-1" />
              <span>{footerLinks.contactInfo.phone}</span>
            </motion.li>

            <motion.li className="flex items-start gap-3" variants={maybeItem}>
              <FaEnvelope className="text-green-400 mt-1" />
              <span>{footerLinks.contactInfo.email}</span>
            </motion.li>

            <motion.li className="flex items-start gap-3" variants={maybeItem}>
              <FaMapMarkerAlt className="text-green-400 mt-1" />
              <span>{footerLinks.contactInfo.address}</span>
            </motion.li>
          </motion.ul>
        </motion.div>
      </motion.div>

      <motion.div
        initial={reduceMotion ? {} : { opacity: 0, y: 18 }}
        whileInView={reduceMotion ? {} : { opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true }}
        className="bg-[#051821] py-4 text-center text-sm text-gray-400 border-t border-white/6"
      >
        <p>
          © 2025{" "}
          <span className="text-green-400 font-semibold">
            Shuraa Tax Accounting & Auditing
          </span>
          . All Rights Reserved. Designed by{" "}
          <span className="text-green-400 font-semibold">Shuraa Digital</span>.
        </p>
        <Link
          href="/privacy-policy"
          className="mt-2 inline-block hover:text-green-400 transition"
        >
          Privacy Policy
        </Link>
      </motion.div>
    </footer>
  );
}

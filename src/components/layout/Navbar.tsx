"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { navItems, footerLinks } from "@/data/navigation";
import { RiArrowDropDownLine } from "react-icons/ri";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import { IoSearch, IoMenu } from "react-icons/io5";
import { RxCross2 } from "react-icons/rx";
import { PiStarFourFill } from "react-icons/pi";
import { TbCircleDotted } from "react-icons/tb";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [showTopBar, setShowTopBar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setShowTopBar(window.scrollY <= lastScrollY);
      setLastScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        showTopBar ? "pt-0" : "-translate-y-[32px]"
      }`}
    >
      <div
        className={`bg-[#051821] text-white text-sm py-2 transition-all duration-300 ${
          showTopBar ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="container mx-auto flex justify-between items-center px-4">
          
          <div className="hidden md:flex space-x-6 items-center">
            <div className="flex items-center gap-2">
              <FaEnvelope className="text-green-400" />
              <span>{footerLinks.contactInfo.email}</span>
            </div>
            <div className="flex items-center gap-2">
              <FaMapMarkerAlt className="text-green-400" />
              <span>{footerLinks.contactInfo.address.split(",")[0]}</span>
            </div>
            <div className="flex items-center gap-2">
              <FaPhoneAlt className="text-green-400" />
              <span>{footerLinks.contactInfo.phone}</span>
            </div>
          </div>

          <div className="flex space-x-4">
            {footerLinks.socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-green-400 transition-colors"
                aria-label={s.name}
              >
                <s.icon />
              </a>
            ))}
          </div>
        </div>
      </div>

      <nav className="bg-white shadow px-4">
        <div className="container mx-auto flex justify-between items-center py-4">
         
          <Link href="/" className="flex items-center">
            <div className="bg-[#0c1b2a] p-2 rounded-lg">
              <Image
                src="/assets/shuraa_tax_logo_wg.webp"
                alt="ShuraaTax Logo"
                width={160}
                height={60}
                priority
              />
            </div>
          </Link>

          <ul className="hidden lg:flex space-x-8 font-medium">
            {navItems.map((item) => (
              <li key={item.name} className="relative group">
                <Link
                  href={item.href}
                  className={`flex items-center transition-colors duration-200 hover:text-green-600 ${
                    pathname === item.href ? "text-green-600 font-semibold" : ""
                  }`}
                >
                  {item.name}
                  {item.subItems && (
                    <RiArrowDropDownLine className="ml-1 text-xl" />
                  )}
                </Link>

                {item.subItems && item.name === "Services" && (
                  <AnimatePresence>
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.25 }}
                      className="absolute hidden group-hover:grid grid-cols-2 gap-4 bg-white shadow-2xl mt-3 z-20 rounded-2xl p-6 w-[540px]"
                    >
                      {item.subItems.map((sub) => (
                        <Link
                          key={sub.name}
                          href={sub.href}
                          className="flex flex-col border border-gray-100 rounded-xl p-4 hover:shadow-md hover:border-green-500 transition-all duration-200 hover:-translate-y-1"
                        >
                          <span className="font-semibold text-gray-800">
                            {sub.name}
                          </span>
                          <span className="text-xs text-gray-500 mt-1">
                            Learn more about {sub.name}
                          </span>
                        </Link>
                      ))}
                    </motion.div>
                  </AnimatePresence>
                )}

                {item.subItems && item.name !== "Services" && (
                  <AnimatePresence>
                    <motion.ul
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute hidden group-hover:flex flex-col bg-white/95 backdrop-blur-md shadow-xl mt-3 z-20 rounded-xl overflow-hidden min-w-[240px] border border-gray-100"
                    >
                      {item.subItems.map((sub, idx) => (
                        <motion.li
                          key={sub.name}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.05 }}
                        >
                          <Link
                            href={sub.href}
                            className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gradient-to-r hover:from-green-50 hover:to-green-100 hover:text-green-600 transition-all relative group"
                          >
                            <span className="absolute left-0 top-0 h-full w-[3px] bg-green-500 scale-y-0 group-hover:scale-y-100 origin-top transition-transform" />
                            {sub.name}
                          </Link>
                        </motion.li>
                      ))}
                    </motion.ul>
                  </AnimatePresence>
                )}
              </li>
            ))}

            
          </ul>
          <div className="hidden lg:flex items-center space-x-4">
            <button className="text-gray-700 hover:text-green-600">
              <IoSearch size={25} />
            </button>
            <Link
              href="/ai-assist"
              className="bg-green-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-600 transition-colors"
            >
              Shuraa Tax AI Assistance
            </Link>
          </div>

          <button
            className="lg:hidden text-3xl text-gray-700"
            onClick={() => setMobileOpen(true)}
            aria-label="Open Menu"
          >
            <IoMenu />
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3 }}
              className="fixed top-0 right-0 h-full w-72 bg-white shadow-2xl z-50 flex flex-col p-6 space-y-6"
            >
              <button
                onClick={() => setMobileOpen(false)}
                className="absolute top-2 right-0 text-2xl text-gray-600 hover:text-red-500 transition"
                aria-label="Close Menu"
              >
                <RxCross2 />
              </button>

              <Link href="/" onClick={() => setMobileOpen(false)}>
                <div className="bg-[#0c1b2a] p-2 rounded">
                  <Image
                    src="/assets/shuraa_tax_logo_wg.webp"
                    alt="ShuraaTax Logo"
                    width={140}
                    height={50}
                  />
                </div>
              </Link>

              <ul className="flex flex-col space-y-4 font-medium mt-6">
                {navItems.map((item, idx) => (
                  <motion.li
                    key={item.name}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center gap-2 ${
                        pathname === item.href
                          ? "text-green-600 font-semibold"
                          : "hover:text-green-600"
                      }`}
                    >
                      <TbCircleDotted className="text-green-500 text-xs" />
                      {item.name}
                    </Link>
                    {item.subItems && (
                      <ul className="ml-4 mt-2 space-y-2 text-sm text-gray-600">
                        {item.subItems.map((sub) => (
                          <li
                            key={sub.name}
                            className="flex items-center gap-2"
                          >
                            <PiStarFourFill className="text-green-500 text-xs" />
                            <Link
                              href={sub.href}
                              onClick={() => setMobileOpen(false)}
                              className="hover:text-green-600"
                            >  
                            
                              {sub.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.li>
                ))}
              </ul>

              <Link
                href="/ai-assist"
                onClick={() => setMobileOpen(false)}
                className="bg-green-500 text-white px-6 py-3 rounded-lg font-semibold text-center hover:bg-green-600 transition"
              >
                Shuraa Tax AI Assistance
              </Link>

              <div className="flex space-x-4 pt-4 border-t">
                {footerLinks.socials.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-green-500 text-xl"
                    aria-label={s.name}
                  >
                    <s.icon />
                  </a>
                ))}
              </div>
            </motion.aside>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}

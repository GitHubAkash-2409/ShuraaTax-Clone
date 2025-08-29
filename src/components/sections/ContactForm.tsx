"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { IoIosArrowUp } from "react-icons/io";

export default function ContactForm() {
 
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "Accounting Services",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Form submitted ✅", formData);
    
  };

  return (
    <section className="relative py-24 bg-gradient-to-b from-white via-gray-50 to-white overflow-hidden">
      
      <div className="absolute top-20 -left-20 w-72 h-72 bg-green-200 rounded-full blur-3xl opacity-30 -z-10" />
      <div className="absolute bottom-20 -right-20 w-72 h-72 bg-blue-200 rounded-full blur-3xl opacity-30 -z-10" />

      <div className="container mx-auto px-6 lg:px-12 relative">
       
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-green-600 font-semibold uppercase tracking-wide">
            Connect With Us
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
            Got Tax Questions?{" "}
            <span className="bg-gradient-to-r from-green-500 to-blue-500 bg-clip-text text-transparent">
              Our UAE Tax Experts Have the Answers!
            </span>
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
            We&apos;re here to help! Fill out the quick form below, and our
            professional tax consultants will contact you soon.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <div className="relative">
              <Image
                src="/assets/young-beautiful-successful-businesswoman-smiling-speaking-phone-office_176420-966.jpg"
                width={420}
                height={520}
                alt="Consultant"
                className="rounded-3xl drop-shadow-2xl object-contain"
              />
              <div className="absolute -top-6 -left-6 w-20 h-20 bg-green-400 rounded-full blur-2xl opacity-40" />
              <div className="absolute bottom-0 -right-6 w-24 h-24 bg-blue-400 rounded-full blur-2xl opacity-30" />
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative bg-white/90 backdrop-blur-xl shadow-2xl rounded-3xl p-10 border border-gray-100 hover:shadow-green-100 transition"
          >
            <div className="grid grid-cols-1 gap-6">
            
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Name<span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-500 focus:outline-none transition"
                  placeholder="John Doe"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Phone No<span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+971 50 123 4567"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-500 focus:outline-none transition"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Email<span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-500 focus:outline-none transition"
                  placeholder="you@example.com"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Service Required<span className="text-red-500">*</span>
                </label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-500 focus:outline-none transition"
                  required
                >
                  <option>Accounting Services</option>
                  <option>VAT Consultation</option>
                  <option>Auditing</option>
                  <option>Tax Advisory</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Message<span className="text-red-500">*</span>
                </label>
                <textarea
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-500 focus:outline-none transition"
                  placeholder="Type your message here..."
                  required
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                type="submit"
                className="w-full py-3 rounded-xl bg-green-500 text-white font-semibold shadow-md hover:shadow-lg transition"
              >
                Submit
              </motion.button>
            </div>
          </motion.form>
        </div>
      </div>

      <a
        href="https://wa.me/+97144081900"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 left-6 w-12 h-12 flex items-center justify-center rounded-full bg-green-500 text-white shadow-lg hover:scale-110 transition"
      >
        <FaWhatsapp className="text-2xl" />
      </a>

      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-6 right-6 w-12 h-12 flex items-center justify-center rounded-full bg-green-500 text-white shadow-lg hover:scale-110 transition"
      >
        <IoIosArrowUp className="text-2xl" />
      </button>
    </section>
  );
}

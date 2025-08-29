"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const blogs = [
  {
    slug: "what-is-vat-in-uae",
    title: "What is VAT in UAE?",
    date: "August 20, 2025",
    excerpt:
      "Learn everything about VAT in UAE, its impact on businesses, and compliance requirements...",
    image: "/assets/auditing-services.webp",
  },
  {
    slug: "corporate-tax-guide",
    title: "Corporate Tax Guide",
    date: "August 10, 2025",
    excerpt:
      "A detailed guide on corporate tax rules in the UAE for businesses and investors...",
    image: "/assets/expert-tailored-services-dubai.webp",
  },
  {
    slug: "bookkeeping-tips",
    title: "Bookkeeping Tips for Small Businesses",
    date: "July 25, 2025",
    excerpt:
      "Discover essential bookkeeping practices that every small business should follow...",
    image: "/assets/accounting-and-bookkeeping-uae.webp",
  },
];

export default function BlogListing() {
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
            Our Blogs
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
            Insights & Knowledge <br />
            <span className="bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
              For Your Business Growth
            </span>
          </h2>
          <p className="mt-4 text-gray-300 text-lg">
            Stay updated with the latest tax updates, compliance tips, and
            financial guides in the UAE.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 justify-center items-center">
          {blogs.map((blog, idx) => (
            <motion.div
              key={blog.slug}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              viewport={{ once: true }}
              className="relative group bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 flex flex-col"
            >
              <div className="relative w-full h-48 overflow-hidden rounded-t-2xl">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <p className="text-sm text-gray-400">{blog.date}</p>
                <h3 className="font-bold text-xl text-white mt-2 mb-3 group-hover:text-green-400 transition-colors">
                  {blog.title}
                </h3>
                <p className="text-gray-300 text-sm flex-1">{blog.excerpt}</p>

                <Link
                  href={`/blog/${blog.slug}`}
                  className="mt-5 inline-flex items-center gap-2 text-green-400 font-semibold group-hover:gap-3 transition-all"
                >
                  Read More
                  <span className="text-xl">→</span>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

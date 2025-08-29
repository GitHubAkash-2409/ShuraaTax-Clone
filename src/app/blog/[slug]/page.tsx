import { notFound } from "next/navigation";
import Link from "next/link";

type Blog = {
  title: string;
  date: string;
  content: string;
};

const blogs: Record<string, Blog> = {
  "what-is-vat-in-uae": {
    title: "What is VAT in UAE?",
    date: "August 20, 2025",
    content: `
      <p>Value Added Tax (VAT) is a form of indirect tax that is imposed on most goods and services in the UAE.</p>
      <p>Businesses must register for VAT if their taxable supplies exceed the threshold of AED 375,000 annually.</p>
      <p>VAT rate in UAE is currently 5%.</p>
    `,
  },
  "corporate-tax-guide": {
    title: "Corporate Tax Guide",
    date: "August 10, 2025",
    content: `
      <p>The UAE introduced Corporate Tax to diversify its economy.</p>
      <p>Corporate tax applies to businesses with profits above AED 375,000.</p>
    `,
  },
  "bookkeeping-tips": {
    title: "Bookkeeping Tips for Small Businesses",
    date: "July 25, 2025",
    content: `
      <p>Bookkeeping is essential for tracking financial performance.</p>
      <ul>
        <li>Keep receipts organized</li>
        <li>Use accounting software</li>
        <li>Separate personal and business expenses</li>
      </ul>
    `,
  },
};

export default async function BlogDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blog = blogs[slug];

  if (!blog) return notFound();

  return (
    <section className="relative py-20 bg-gradient-to-br from-[#0c1b2a] via-[#12263f] to-[#0c1b2a] overflow-hidden min-h-screen text-white">
      
      <div className="absolute top-0 left-0 w-64 h-64 bg-green-500/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl -z-10"></div>

      <div className="container mx-auto px-6 lg:px-12 relative">
       
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">
            {blog.title}
          </h1>
          <p className="text-gray-400 mt-3">{blog.date}</p>
        </div>

        <div
          className="prose prose-lg prose-invert prose-headings:text-green-400 prose-a:text-green-400 max-w-3xl mx-auto"
          dangerouslySetInnerHTML={{ __html: blog.content }}
        />

        <div className="text-center mt-12">
          <Link
            href="/blog"
            className="inline-block bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold transition"
          >
            ← Back to Blogs
          </Link>
        </div>
      </div>
    </section>
  );
}

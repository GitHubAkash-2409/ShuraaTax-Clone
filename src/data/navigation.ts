import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
  FaPinterestP,
} from "react-icons/fa";

export const navItems = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  {
    name: "Services",
    href: "/services",
    subItems: [
      { name: "Corporate Tax Services", href: "/services/corporate-tax" },
      { name: "Tax Accounting Services", href: "/services/tax-accounting" },
      { name: "UAE VAT", href: "/services/uae-vat" },
      { name: "Auditing Services", href: "/services/auditing" },
      { name: "Saudi Arabia", href: "/services/saudi-arabia" },
      { name: "Other Taxation Services", href: "/services/other-taxation" },
    ],
  },
  { name: "Blog", href: "/blog" },
  { name: "Team", href: "/team" },
  { name: "Career", href: "/career" },
  { name: "Contact", href: "/contact" },
];

export const footerLinks = {
  explore: [
    { name: "Services", href: "/services" },
    { name: "About Us", href: "/about" },
    { name: "Blog", href: "/blog" },
    { name: "Careers", href: "/career" },
  ],
  useful: [
    { name: "Accounting and Bookkeeping", href: "/services/accounting-bookkeeping" },
    { name: "VAT Consultancy Services", href: "/services/vat-consultancy" },
    { name: "UAE Corporate Tax", href: "/services/uae-corporate-tax" },
    { name: "Payroll Services", href: "/services/payroll" },
    { name: "Add-On Services", href: "/services/add-on" },
  ],
  contactInfo: {
    phone: "+971 4408 1900",
    email: "info@shuraatax.com",
    address:
      "601 Sheikh Zayed Road, 6th Floor, Aspin Commercial Tower, Dubai, UAE",
  },
  socials: [
    { name: "Facebook", href: "https://facebook.com/shuraatax", icon: FaFacebookF },
    { name: "Twitter", href: "https://twitter.com/shuraatax", icon: FaTwitter },
    { name: "Instagram", href: "https://instagram.com/shuraatax", icon: FaInstagram },
    { name: "YouTube", href: "https://youtube.com/@shuraatax", icon: FaYoutube },
    { name: "LinkedIn", href: "https://linkedin.com/company/shuraatax", icon: FaLinkedinIn },
    { name: "Pinterest", href: "https://pinterest.com/shuraatax", icon: FaPinterestP },
  ],
};

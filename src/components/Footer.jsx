import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";

const columns = [
  {
    title: "Home",
    links: [
      { label: "Shop by Category", to: "/shop" },
      { label: "Featured Collection", to: "/shop" },
      { label: "Our Trusted Partners", to: "/" },
      { label: "What Our Customers Say", to: "/" },
    ],
  },
  {
    title: "Shop",
    links: [
      { label: "Our Collection", to: "/shop" },
      { label: "Filter Products", to: "/shop" },
    ],
  },
  {
    title: "About",
    links: [
      { label: "Our Mission", to: "/about-us" },
      { label: "Our Values", to: "/about-us" },
      { label: "Our Commitment to Quality", to: "/about-us" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "Contact Us", to: "/contact" },
      { label: "Send us a Message", to: "/contact" },
      { label: "Get in Touch", to: "/contact" },
    ],
  },
];

const socials = [
  { icon: FaFacebookF, label: "Facebook" },
  { icon: FaInstagram, label: "Instagram" },
  { icon: FaTwitter, label: "Twitter" },
  { icon: FaLinkedinIn, label: "LinkedIn" },
];

const Footer = () => {
  const linkStyle =
    "text-plum-700 text-sm relative inline-block transition-colors duration-300 hover:text-wine-600 after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-wine-500 after:transition-all after:duration-300 hover:after:w-full";

  return (
    <footer className="bg-cream-50 border-t border-wine-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex flex-col md:flex-row gap-10 md:gap-8">
          {/* Brand */}
          <div className="w-full md:w-64 shrink-0 text-center md:text-left">
            <Link to="/" className="inline-block">
              <span className="font-serif text-2xl font-bold text-wine-900">
                Heritage Threads
              </span>
            </Link>
            <p className="mt-4 text-sm text-plum-700 leading-6 max-w-xs mx-auto md:mx-0">
              Authentic national dresses and cultural attire that celebrate
              tradition with modern elegance.
            </p>
          </div>

          {/* Links */}
          <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">
            {columns.map((col) => (
              <div key={col.title}>
                <h2 className="font-semibold text-wine-900 tracking-widest text-xs uppercase mb-4">
                  {col.title}
                </h2>
                <nav className="flex flex-col space-y-3">
                  {col.links.map((link) => (
                    <Link key={link.label} to={link.to} className={linkStyle}>
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-wine-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center gap-4">
          <p className="text-sm text-plum-700 text-center sm:text-left">
            © {new Date().getFullYear()} Heritage Threads —
            <span className="text-wine-700 font-medium"> All rights reserved.</span>
          </p>

          <div className="flex sm:ml-auto items-center gap-3">
            {socials.map((social) => (
              <a
                key={social.label}
                href="#"
                aria-label={social.label}
                className="w-9 h-9 flex items-center justify-center rounded-full text-plum-700 bg-cream-100 border border-cream-300 hover:bg-wine-600 hover:text-white hover:border-wine-600 transition-colors duration-300"
              >
                <social.icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

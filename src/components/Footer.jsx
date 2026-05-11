import React from "react";

const Footer = () => {
  const linkStyle =
    "text-gray-600 relative inline-block transition-all duration-300 hover:text-red-800 after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-red-800 after:transition-all after:duration-300 hover:after:w-full";

  const iconStyle =
    "text-gray-500 hover:text-red-800 transition duration-300 cursor-pointer";

  return (
    <footer className="text-gray-600 body-font bg-white border-t">
      <div className="container px-5 py-24 mx-auto flex md:items-center lg:items-start md:flex-row md:flex-nowrap flex-wrap flex-col">
        
        {/* Logo & Description */}
        <div className="w-64 shrink-0 md:mx-0 mx-auto text-center md:text-left">
          <a className="flex title-font font-bold items-center md:justify-start justify-center text-gray-900">
            <span className="text-2xl tracking-wide">
              E-Commerce
            </span>
          </a>

          <p className="mt-3 text-sm text-gray-500 leading-6">
            You can trust us to provide the best products and services for your
            daily needs.
          </p>
        </div>

        {/* Links Section */}
        <div className="flex-grow flex flex-wrap md:pl-20 -mb-10 md:mt-0 mt-10 md:text-left text-center">
          
          {/* HOME */}
          <div className="lg:w-1/4 md:w-1/2 w-full px-4">
            <h2 className="title-font font-semibold text-gray-900 tracking-widest text-sm mb-4">
              HOME
            </h2>

            <nav className="list-none mb-10 space-y-3">
              <li>
                <a href="/" className={linkStyle}>
                  Shop By Category
                </a>
              </li>

              <li>
                <a href="/" className={linkStyle}>
                  Featured Collection
                </a>
              </li>

              <li>
                <a href="/" className={linkStyle}>
                  Our Trusted Partners
                </a>
              </li>

              <li>
                <a href="/" className={linkStyle}>
                  What Our Customers Say
                </a>
              </li>
            </nav>
          </div>

          {/* SHOP */}
          <div className="lg:w-1/4 md:w-1/2 w-full px-4">
            <h2 className="title-font font-semibold text-gray-900 tracking-widest text-sm mb-4">
              SHOP
            </h2>

            <nav className="list-none mb-10 space-y-3">
              <li>
                <a href="/shop" className={linkStyle}>
                  Our Collection
                </a>
              </li>

              <li>
                <a href="/shop" className={linkStyle}>
                  Filter Products
                </a>
              </li>
            </nav>
          </div>

          {/* ABOUT */}
          <div className="lg:w-1/4 md:w-1/2 w-full px-4">
            <h2 className="title-font font-semibold text-gray-900 tracking-widest text-sm mb-4">
              ABOUT
            </h2>

            <nav className="list-none mb-10 space-y-3">
              <li>
                <a href="/about" className={linkStyle}>
                  Our Mission
                </a>
              </li>

              <li>
                <a href="/about" className={linkStyle}>
                  Our Values
                </a>
              </li>

              <li>
                <a href="/about" className={linkStyle}>
                  Our Commitment to Quality
                </a>
              </li>
            </nav>
          </div>

          {/* CONTACT */}
          <div className="lg:w-1/4 md:w-1/2 w-full px-4">
            <h2 className="title-font font-semibold text-gray-900 tracking-widest text-sm mb-4">
              CONTACT
            </h2>

            <nav className="list-none mb-10 space-y-3">
              <li>
                <a href="/contact" className={linkStyle}>
                  Contact Us
                </a>
              </li>

              <li>
                <a href="/contact" className={linkStyle}>
                  Send us a Message
                </a>
              </li>

              <li>
                <a href="/contact" className={linkStyle}>
                  Get in Touch
                </a>
              </li>
            </nav>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="bg-gray-100 border-t">
        <div className="container mx-auto py-4 px-5 flex flex-wrap flex-col sm:flex-row items-center">
          
          <p className="text-gray-500 text-sm text-center sm:text-left">
            © 2026 E-Commerce —
            <span className="text-red-800 ml-1 font-medium">
              All rights reserved.
            </span>
          </p>

          {/* Social Icons */}
          <span className="inline-flex sm:ml-auto sm:mt-0 mt-4 justify-center sm:justify-start space-x-4">
            
            {/* Facebook */}
            <a className={iconStyle}>
              <svg
                fill="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                className="w-5 h-5"
                viewBox="0 0 24 24"
              >
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"></path>
              </svg>
            </a>

            {/* Twitter */}
            <a className={iconStyle}>
              <svg
                fill="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                className="w-5 h-5"
                viewBox="0 0 24 24"
              >
                <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"></path>
              </svg>
            </a>

            {/* Instagram */}
            <a className={iconStyle}>
              <svg
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                className="w-5 h-5"
                viewBox="0 0 24 24"
              >
                <rect
                  width="20"
                  height="20"
                  x="2"
                  y="2"
                  rx="5"
                  ry="5"
                ></rect>
                <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01"></path>
              </svg>
            </a>

            {/* LinkedIn */}
            <a className={iconStyle}>
              <svg
                fill="currentColor"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="0"
                className="w-5 h-5"
                viewBox="0 0 24 24"
              >
                <path
                  stroke="none"
                  d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"
                ></path>

                <circle
                  cx="4"
                  cy="4"
                  r="2"
                  stroke="none"
                ></circle>
              </svg>
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
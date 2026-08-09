import React from "react";
import { CiMail } from "react-icons/ci";
import { PiPhoneThin } from "react-icons/pi";
import { CiLocationOn } from "react-icons/ci";
import { CiClock2 } from "react-icons/ci";

const contactDetails = [
  {
    icon: <CiMail size={26} />,
    iconClass: "bg-wine-700 text-cream-100",
    title: "Email",
    lines: ["info@heritagethreads.com", "support@heritagethreads.com"],
  },
  {
    icon: <PiPhoneThin size={26} />,
    iconClass: "bg-gold-400 text-wine-900",
    title: "Phone",
    lines: ["+1 (555) 123-4567", "+1 (555) 987-6543"],
  },
  {
    icon: <CiLocationOn size={26} />,
    iconClass: "bg-mint-500 text-white",
    title: "Address",
    lines: ["123 Heritage Lane", "Cultural District, CD 12345"],
  },
  {
    icon: <CiClock2 size={26} />,
    iconClass: "bg-wine-700 text-cream-100",
    title: "Business Hours",
    lines: [
      "Monday - Friday: 9:00 AM - 6:00 PM",
      "Saturday: 10:00 AM - 4:00 PM",
      "Sunday: Closed",
    ],
  },
];

const inputClass =
  "w-full h-11 rounded-lg border border-cream-300 bg-cream-100 px-4 mt-2 focus:outline-none focus:ring-2 focus:ring-wine-600 focus:border-transparent transition-all duration-200";

const Contact = () => {
  return (
    <div className="bg-cream-50/60 min-h-screen">
      {/* HERO */}
      <section className="bg-linear-to-r from-wine-700 to-wine-900 py-16 sm:py-20 px-4 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl text-cream-100 font-serif font-bold">
            Contact Us
          </h1>
          <p className="text-lg sm:text-xl text-center max-w-2xl mx-auto text-cream-100/85 mt-4">
            We'd love to hear from you. Get in touch with our team.
          </p>
        </div>
      </section>

      {/* CONTENT */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
          {/* FORM */}
          <div>
            <h1 className="text-wine-900 font-serif text-2xl sm:text-3xl font-bold">
              Send us a Message
            </h1>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col gap-5 mt-6"
            >
              <div className="flex flex-col">
                <label htmlFor="name" className="font-medium text-wine-900 text-sm">
                  Name *
                </label>
                <input
                  className={inputClass}
                  id="name"
                  type="text"
                  placeholder="Your full name"
                  required
                />
              </div>

              <div className="flex flex-col">
                <label htmlFor="email" className="font-medium text-wine-900 text-sm">
                  Email *
                </label>
                <input
                  className={inputClass}
                  id="email"
                  type="email"
                  placeholder="your.email@example.com"
                  required
                />
              </div>

              <div className="flex flex-col">
                <label htmlFor="subject" className="font-medium text-wine-900 text-sm">
                  Subject *
                </label>
                <input
                  className={inputClass}
                  id="subject"
                  type="text"
                  placeholder="How can we help?"
                  required
                />
              </div>

              <div className="flex flex-col">
                <label htmlFor="message" className="font-medium text-wine-900 text-sm">
                  Message *
                </label>
                <textarea
                  className={`${inputClass} h-36 py-3 resize-none`}
                  id="message"
                  placeholder="Tell us more about your inquiry..."
                  required
                />
              </div>

              <button className="w-full h-12 bg-wine-700 hover:bg-wine-600 text-cream-100 rounded-lg font-semibold cursor-pointer transition-colors duration-300">
                Send Message
              </button>
            </form>
          </div>

          {/* CONTACT DETAILS */}
          <div>
            <h1 className="text-wine-900 text-2xl sm:text-3xl font-serif font-bold">
              Get in Touch
            </h1>
            <p className="mt-4 text-plum-500 font-serif">
              Have questions about our products, shipping, or custom orders?
              We're here to help.
            </p>

            <div className="flex flex-col gap-8 mt-8">
              {contactDetails.map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div
                    className={`w-12 h-12 shrink-0 rounded-full flex items-center justify-center ${item.iconClass}`}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold font-serif text-wine-900">
                      {item.title}
                    </h3>
                    {item.lines.map((line) => (
                      <p key={line} className="text-plum-500 font-serif">
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              ))}

              <div className="p-6 rounded-xl border border-cream-300 bg-cream-100">
                <h3 className="font-semibold font-serif text-wine-900">
                  Custom Orders
                </h3>
                <p className="text-sm text-plum-500 mt-2 font-serif leading-relaxed">
                  Interested in custom designs or bulk orders? Contact us
                  directly to discuss your requirements and we'll work with our
                  artisans to create something special for you.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;

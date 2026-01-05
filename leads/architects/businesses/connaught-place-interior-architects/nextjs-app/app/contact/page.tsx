"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BackgroundPaths } from "@/components/ui/background-paths";

export default function ContactPage() {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Location",
      details: ["Karol Bagh", "Delhi NCR, India"],
    },
    {
      icon: Phone,
      title: "Phone",
      details: ["+91-11-44926356", "Mon-Sat: 9AM - 6PM"],
    },
    {
      icon: Mail,
      title: "Email",
      details: ["contact@connaughtplace.com", "info@connaughtplace.com"],
    },
    {
      icon: Clock,
      title: "Working Hours",
      details: ["Monday - Friday: 9AM - 6PM", "Saturday: 10AM - 4PM"],
    },
  ];

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Handle form submission
    alert("Thank you for your message! We will get back to you soon.");
  };

  return (
    <div className="page-transition">
      {/* Hero Section */}
      <section className="relative min-h-[40vh] flex items-center justify-center overflow-hidden">
        <BackgroundPaths title="Contact Us" />
      </section>

      {/* Contact Info Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-burgundy-900 mb-4">
              Get In Touch
            </h2>
            <p className="text-lg text-burgundy-700 max-w-2xl mx-auto">
              We&apos;re here to help bring your architectural vision to life
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gradient-to-br from-burgundy-50 to-white p-6 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 bg-burgundy-700 text-white rounded-full mb-4">
                  <info.icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-burgundy-900 mb-3">
                  {info.title}
                </h3>
                {info.details.map((detail, idx) => (
                  <p key={idx} className="text-burgundy-700">
                    {detail}
                  </p>
                ))}
              </motion.div>
            ))}
          </div>

          {/* Contact Form */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-3xl font-bold text-burgundy-900 mb-6">
                Send Us a Message
              </h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="firstName"
                      className="block text-burgundy-900 font-medium mb-2"
                    >
                      First Name
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      required
                      className="w-full px-4 py-3 border border-burgundy-200 rounded-lg focus:ring-2 focus:ring-burgundy-700 focus:border-transparent outline-none transition"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="lastName"
                      className="block text-burgundy-900 font-medium mb-2"
                    >
                      Last Name
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      required
                      className="w-full px-4 py-3 border border-burgundy-200 rounded-lg focus:ring-2 focus:ring-burgundy-700 focus:border-transparent outline-none transition"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-burgundy-900 font-medium mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 border border-burgundy-200 rounded-lg focus:ring-2 focus:ring-burgundy-700 focus:border-transparent outline-none transition"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-burgundy-900 font-medium mb-2"
                  >
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="w-full px-4 py-3 border border-burgundy-200 rounded-lg focus:ring-2 focus:ring-burgundy-700 focus:border-transparent outline-none transition"
                  />
                </div>

                <div>
                  <label
                    htmlFor="service"
                    className="block text-burgundy-900 font-medium mb-2"
                  >
                    Service Interested In
                  </label>
                  <select
                    id="service"
                    name="service"
                    className="w-full px-4 py-3 border border-burgundy-200 rounded-lg focus:ring-2 focus:ring-burgundy-700 focus:border-transparent outline-none transition"
                  >
                    <option value="">Select a service</option>
                    <option value="commercial">Commercial Spaces</option>
                    <option value="heritage">Heritage Conservation</option>
                    <option value="educational">Educational Spaces</option>
                    <option value="urban">Urban Planning</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-burgundy-900 font-medium mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    required
                    className="w-full px-4 py-3 border border-burgundy-200 rounded-lg focus:ring-2 focus:ring-burgundy-700 focus:border-transparent outline-none transition resize-none"
                  />
                </div>

                <Button type="submit" size="lg" className="w-full">
                  Send Message
                </Button>
              </form>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:sticky lg:top-24"
            >
              <div className="bg-gradient-to-br from-burgundy-900 to-wine-900 text-white p-8 rounded-lg shadow-2xl">
                <h3 className="text-3xl font-bold mb-6">Why Choose Us?</h3>
                <ul className="space-y-4">
                  {[
                    "15+ years of architectural excellence",
                    "Award-winning design team",
                    "Sustainable and innovative solutions",
                    "Personalized client approach",
                    "On-time project delivery",
                    "Comprehensive post-project support",
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-burgundy-700 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-white text-sm">✓</span>
                      </div>
                      <span className="text-burgundy-100">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 pt-8 border-t border-burgundy-700">
                  <p className="text-burgundy-200 mb-4">
                    Schedule a free consultation to discuss your project
                  </p>
                  <Button asChild size="lg" variant="secondary" className="w-full">
                    <a href="tel:+911144926356">Call Us Now</a>
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-gradient-to-br from-burgundy-50 to-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8"
          >
            <h3 className="text-3xl font-bold text-burgundy-900 mb-4">
              Visit Our Office
            </h3>
            <p className="text-burgundy-700">
              Karol Bagh, Delhi NCR
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="aspect-video w-full max-w-4xl mx-auto bg-burgundy-100 rounded-lg overflow-hidden shadow-lg"
          >
            <div className="w-full h-full flex items-center justify-center text-burgundy-700">
              <div className="text-center">
                <MapPin size={48} className="mx-auto mb-4" />
                <p className="text-lg">Map Integration Available</p>
                <p className="text-sm">Karol Bagh, Delhi NCR</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

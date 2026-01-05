"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";

export default function ContactPage() {
  const contactInfo = [
    {
      icon: <MapPin className="text-cobalt-500" size={28} />,
      title: "Location",
      details: ["Dwarka, Delhi NCR", "India"],
    },
    {
      icon: <Phone className="text-cobalt-500" size={28} />,
      title: "Phone",
      details: ["+91-11-75623417"],
      link: "tel:+911175623417",
    },
    {
      icon: <Mail className="text-cobalt-500" size={28} />,
      title: "Email",
      details: ["info@blueprintarchit.com"],
      link: "mailto:info@blueprintarchit.com",
    },
    {
      icon: <Clock className="text-cobalt-500" size={28} />,
      title: "Working Hours",
      details: ["Monday - Friday: 9:00 AM - 6:00 PM", "Saturday: 10:00 AM - 2:00 PM"],
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-navy-50 to-cobalt-50">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-navy-900 mb-6">
              Get in Touch
            </h1>
            <p className="font-sans text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Ready to start your architectural journey? We're here to help bring
              your vision to life
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactInfo.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-navy-50 to-cobalt-50 p-6 rounded-xl border border-navy-200 text-center"
              >
                <div className="flex justify-center mb-4">{item.icon}</div>
                <h3 className="font-serif text-xl font-bold text-navy-900 mb-3">
                  {item.title}
                </h3>
                {item.link ? (
                  <a
                    href={item.link}
                    className="font-sans text-base text-gray-700 hover:text-cobalt-500 transition-colors"
                  >
                    {item.details[0]}
                  </a>
                ) : (
                  item.details.map((detail, idx) => (
                    <p
                      key={idx}
                      className="font-sans text-base text-gray-700 leading-relaxed"
                    >
                      {detail}
                    </p>
                  ))
                )}
              </motion.div>
            ))}
          </div>

          {/* Contact Form */}
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-navy-50 to-cobalt-50 p-8 md:p-12 rounded-2xl border border-navy-200"
            >
              <div className="text-center mb-8">
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-4">
                  Send Us a Message
                </h2>
                <p className="font-sans text-lg text-gray-700">
                  Fill out the form below and we'll get back to you shortly
                </p>
              </div>

              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block font-sans text-sm font-semibold text-navy-900 mb-2"
                    >
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      className="w-full px-4 py-3 bg-white border border-navy-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cobalt-500 font-sans text-base"
                      placeholder="John Doe"
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block font-sans text-sm font-semibold text-navy-900 mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="w-full px-4 py-3 bg-white border border-navy-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cobalt-500 font-sans text-base"
                      placeholder="john@example.com"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="phone"
                      className="block font-sans text-sm font-semibold text-navy-900 mb-2"
                    >
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      className="w-full px-4 py-3 bg-white border border-navy-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cobalt-500 font-sans text-base"
                      placeholder="+91 1234567890"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="service"
                      className="block font-sans text-sm font-semibold text-navy-900 mb-2"
                    >
                      Service Interested In
                    </label>
                    <select
                      id="service"
                      name="service"
                      className="w-full px-4 py-3 bg-white border border-navy-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cobalt-500 font-sans text-base"
                    >
                      <option value="">Select a service</option>
                      <option value="educational">Educational Spaces</option>
                      <option value="healthcare">Healthcare Architecture</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block font-sans text-sm font-semibold text-navy-900 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    className="w-full px-4 py-3 bg-white border border-navy-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cobalt-500 font-sans text-base resize-none"
                    placeholder="Tell us about your project..."
                    required
                  ></textarea>
                </div>

                <div className="text-center">
                  <Button
                    type="submit"
                    size="lg"
                    className="bg-cobalt-500 hover:bg-cobalt-600 text-white font-semibold px-8 py-6 text-lg"
                  >
                    Send Message
                    <Send className="ml-2" size={20} />
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map or Additional Info Section */}
      <section className="py-20 bg-gradient-to-br from-navy-900 via-navy-800 to-cobalt-900 text-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
              Visit Our Office
            </h2>
            <p className="font-sans text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              We're conveniently located in Dwarka, Delhi NCR. Schedule a visit
              to discuss your project in person.
            </p>
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20 max-w-2xl mx-auto">
              <div className="flex items-start gap-4 mb-6">
                <MapPin className="flex-shrink-0 mt-1" size={24} />
                <div className="text-left">
                  <h3 className="font-serif text-xl font-bold mb-2">
                    Blueprint Architects
                  </h3>
                  <p className="font-sans text-base text-gray-300 leading-relaxed">
                    Dwarka, Delhi NCR
                    <br />
                    India
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="flex-shrink-0 mt-1" size={24} />
                <div className="text-left">
                  <h3 className="font-serif text-xl font-bold mb-2">
                    Office Hours
                  </h3>
                  <p className="font-sans text-base text-gray-300 leading-relaxed">
                    Monday - Friday: 9:00 AM - 6:00 PM
                    <br />
                    Saturday: 10:00 AM - 2:00 PM
                    <br />
                    Sunday: Closed
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

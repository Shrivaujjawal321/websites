"use client";

import { motion } from "framer-motion";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
} from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Our Location",
      details: ["Karol Bagh", "Delhi NCR, India"],
    },
    {
      icon: Phone,
      title: "Phone",
      details: ["+91-11-92334344"],
      link: "tel:+911192334344",
    },
    {
      icon: Mail,
      title: "Email",
      details: ["info@poojavermadesig.com"],
      link: "mailto:info@poojavermadesig.com",
    },
    {
      icon: Clock,
      title: "Working Hours",
      details: ["Mon - Sat: 9:00 AM - 6:00 PM", "Sunday: Closed"],
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-sepia-gradient text-sepia-50 overflow-hidden">
        <AnimatedGridPattern
          numSquares={40}
          maxOpacity={0.2}
          duration={3}
          className="absolute inset-0 text-sepia-300"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Get In Touch
            </h1>
            <p className="text-xl md:text-2xl text-sepia-100 max-w-3xl mx-auto">
              Let's discuss your project and bring your architectural vision to
              life
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20 bg-sepia-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-sepia-100 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="bg-sepia-gradient w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <info.icon className="text-sepia-50" size={24} />
                </div>
                <h3 className="text-lg font-bold text-sepia-900 mb-2">
                  {info.title}
                </h3>
                {info.link ? (
                  <a
                    href={info.link}
                    className="text-sepia-700 hover:text-sepia-600 transition-colors"
                  >
                    {info.details.map((detail, idx) => (
                      <p key={idx}>{detail}</p>
                    ))}
                  </a>
                ) : (
                  info.details.map((detail, idx) => (
                    <p key={idx} className="text-sepia-700">
                      {detail}
                    </p>
                  ))
                )}
              </motion.div>
            ))}
          </div>

          {/* Contact Form and Map */}
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="bg-sepia-100 rounded-2xl p-8 shadow-lg">
                <h2 className="text-3xl font-bold text-sepia-900 mb-6">
                  Send Us a Message
                </h2>

                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-6 p-4 bg-green-100 border border-green-300 rounded-lg flex items-center gap-3"
                  >
                    <CheckCircle2 className="text-green-600" size={24} />
                    <p className="text-green-800 font-medium">
                      Thank you! Your message has been sent successfully. We'll
                      get back to you soon.
                    </p>
                  </motion.div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-semibold text-sepia-900 mb-2"
                    >
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-sepia-50 border border-sepia-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sepia-600 text-sepia-900"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold text-sepia-900 mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-sepia-50 border border-sepia-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sepia-600 text-sepia-900"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-semibold text-sepia-900 mb-2"
                    >
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-sepia-50 border border-sepia-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sepia-600 text-sepia-900"
                      placeholder="+91 1234567890"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-sm font-semibold text-sepia-900 mb-2"
                    >
                      Subject *
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-sepia-50 border border-sepia-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sepia-600 text-sepia-900"
                    >
                      <option value="">Select a subject</option>
                      <option value="landscape">Landscape Architecture</option>
                      <option value="hospitality">Hospitality Design</option>
                      <option value="consultation">General Consultation</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-semibold text-sepia-900 mb-2"
                    >
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 bg-sepia-50 border border-sepia-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sepia-600 text-sepia-900 resize-none"
                      placeholder="Tell us about your project..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full px-6 py-4 bg-sepia-gradient text-sepia-50 rounded-lg hover:shadow-xl transition-all duration-300 font-semibold flex items-center justify-center gap-2 group"
                  >
                    Send Message
                    <Send
                      size={20}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </button>
                </form>
              </div>
            </motion.div>

            {/* Map and Additional Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="bg-sepia-100 rounded-2xl overflow-hidden shadow-lg h-[400px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14007.826622988573!2d77.18019!3d28.651478!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d029c4b2e8d85%3A0x2e4d22c6a2b8e3e9!2sKarol%20Bagh%2C%20New%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="bg-sepia-100 rounded-2xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-sepia-900 mb-4">
                  Why Contact Us?
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle2
                      className="text-sepia-600 mt-1 flex-shrink-0"
                      size={20}
                    />
                    <p className="text-sepia-700">
                      Free initial consultation to discuss your project
                    </p>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2
                      className="text-sepia-600 mt-1 flex-shrink-0"
                      size={20}
                    />
                    <p className="text-sepia-700">
                      Expert guidance from our experienced team
                    </p>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2
                      className="text-sepia-600 mt-1 flex-shrink-0"
                      size={20}
                    />
                    <p className="text-sepia-700">
                      Custom solutions tailored to your needs
                    </p>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2
                      className="text-sepia-600 mt-1 flex-shrink-0"
                      size={20}
                    />
                    <p className="text-sepia-700">
                      Quick response time - usually within 24 hours
                    </p>
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
} from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        projectType: "",
        message: "",
      });
    }, 3000);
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
      title: "Address",
      content: "Vasant Vihar, Delhi NCR, India",
    },
    {
      icon: Phone,
      title: "Phone",
      content: "+91-11-61989362\n+91-7016541622",
    },
    {
      icon: Mail,
      title: "Email",
      content: "info@blueprintdesign.com",
    },
    {
      icon: Clock,
      title: "Hours",
      content: "Mon-Fri: 10AM - 6PM\nSat: 10AM - 2PM",
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-stone-800 to-stone-900 text-white">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div {...fadeIn}>
            <h1 className="text-5xl md:text-7xl font-cormorant font-bold mb-6">
              Contact Us
            </h1>
            <p className="text-xl text-stone-300 font-karla max-w-2xl mx-auto">
              We&apos;d love to hear about your project. Get in touch with us
              today.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-6 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-cormorant font-bold text-stone-900 mb-8">
                Get in Touch
              </h2>
              <div className="space-y-6">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className="flex gap-4 p-6 bg-stone-50 rounded-lg border border-stone-200"
                    >
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 bg-bronze-100 rounded-full flex items-center justify-center">
                          <Icon className="text-bronze-500" size={24} />
                        </div>
                      </div>
                      <div>
                        <h3 className="text-xl font-cormorant font-bold text-stone-900 mb-2">
                          {info.title}
                        </h3>
                        <p className="text-stone-700 font-karla whitespace-pre-line">
                          {info.content}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="bg-stone-50 p-8 rounded-lg border border-stone-200">
                <h2 className="text-3xl font-cormorant font-bold text-stone-900 mb-6">
                  Send us a Message
                </h2>
                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <CheckCircle2
                      className="mx-auto mb-4 text-green-500"
                      size={64}
                    />
                    <h3 className="text-2xl font-cormorant font-bold text-stone-900 mb-2">
                      Thank You!
                    </h3>
                    <p className="text-stone-700 font-karla">
                      We&apos;ve received your message and will get back to you
                      soon.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-karla font-medium text-stone-700 mb-2"
                      >
                        Your Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-bronze-500 focus:border-transparent font-karla"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-karla font-medium text-stone-700 mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-bronze-500 focus:border-transparent font-karla"
                        placeholder="john@example.com"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-karla font-medium text-stone-700 mb-2"
                      >
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-bronze-500 focus:border-transparent font-karla"
                        placeholder="+91-XXXXXXXXXX"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="projectType"
                        className="block text-sm font-karla font-medium text-stone-700 mb-2"
                      >
                        Project Type *
                      </label>
                      <select
                        id="projectType"
                        name="projectType"
                        required
                        value={formData.projectType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-bronze-500 focus:border-transparent font-karla"
                      >
                        <option value="">Select Project Type</option>
                        <option value="residential">Residential</option>
                        <option value="commercial">Commercial</option>
                        <option value="healthcare">Healthcare</option>
                        <option value="educational">Educational</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm font-karla font-medium text-stone-700 mb-2"
                      >
                        Your Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        value={formData.message}
                        onChange={handleChange}
                        rows={5}
                        className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-bronze-500 focus:border-transparent font-karla resize-none"
                        placeholder="Tell us about your project..."
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full px-8 py-4 bg-bronze-500 hover:bg-bronze-600 text-white rounded-lg font-karla font-semibold transition-all hover:scale-105 shadow-lg flex items-center justify-center gap-2"
                    >
                      <Send size={20} />
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section (Placeholder) */}
      <section className="py-20 px-6 bg-stone-100">
        <div className="container mx-auto max-w-6xl">
          <motion.div {...fadeIn} className="text-center mb-8">
            <h2 className="text-4xl md:text-5xl font-cormorant font-bold text-stone-900 mb-4">
              Visit Our Office
            </h2>
            <p className="text-xl text-stone-700 font-karla">
              Located in the heart of Vasant Vihar, Delhi NCR
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-stone-300 rounded-lg h-96 flex items-center justify-center"
          >
            <p className="text-stone-600 font-karla">
              Map integration placeholder
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

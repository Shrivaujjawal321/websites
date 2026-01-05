"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { DottedSurface } from "@/components/ui/dotted-surface";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Add form submission logic here
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-slate-950 overflow-hidden">
        <DottedSurface className="absolute inset-0" dotColor="rgba(94, 234, 212, 0.08)" />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold font-josefin mb-6 text-transparent bg-clip-text bg-gradient-to-r from-mint-400 via-mint-300 to-mint-500">
              Contact Us
            </h1>
            <p className="text-xl text-slate-300 font-openSans max-w-3xl mx-auto">
              We&apos;d love to hear about your project. Get in touch with us today.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold font-josefin text-mint-400 mb-8">
                Get in Touch
              </h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-mint-500/10 p-3 rounded-lg">
                    <MapPin className="w-6 h-6 text-mint-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold font-josefin text-white mb-1">
                      Address
                    </h3>
                    <p className="text-slate-300 font-openSans">
                      Malviya Nagar, Delhi NCR, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-mint-500/10 p-3 rounded-lg">
                    <Phone className="w-6 h-6 text-mint-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold font-josefin text-white mb-1">
                      Phone
                    </h3>
                    <p className="text-slate-300 font-openSans">+91-11-62428505</p>
                    <p className="text-slate-300 font-openSans">+91-9898296222</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-mint-500/10 p-3 rounded-lg">
                    <Mail className="w-6 h-6 text-mint-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold font-josefin text-white mb-1">
                      Email
                    </h3>
                    <p className="text-slate-300 font-openSans">
                      info@connaughtplacea.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-mint-500/10 p-3 rounded-lg">
                    <Clock className="w-6 h-6 text-mint-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold font-josefin text-white mb-1">
                      Hours
                    </h3>
                    <p className="text-slate-300 font-openSans">Mon-Fri: 10AM - 6PM</p>
                    <p className="text-slate-300 font-openSans">Sat: 10AM - 2PM</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-semibold font-openSans text-slate-300 mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white font-openSans focus:outline-none focus:border-mint-500 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold font-openSans text-slate-300 mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white font-openSans focus:outline-none focus:border-mint-500 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-semibold font-openSans text-slate-300 mb-2"
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white font-openSans focus:outline-none focus:border-mint-500 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="projectType"
                    className="block text-sm font-semibold font-openSans text-slate-300 mb-2"
                  >
                    Project Type
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white font-openSans focus:outline-none focus:border-mint-500 transition-colors"
                  >
                    <option value="">Select Project Type</option>
                    <option value="residential">Residential</option>
                    <option value="commercial">Commercial</option>
                    <option value="interior">Interior Design</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold font-openSans text-slate-300 mb-2"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white font-openSans focus:outline-none focus:border-mint-500 transition-colors resize-none"
                  />
                </div>

                <Button type="submit" size="lg" className="w-full">
                  Send Message
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}

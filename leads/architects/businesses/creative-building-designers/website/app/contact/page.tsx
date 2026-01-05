"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BackgroundPaths } from "@/components/ui/background-paths";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
} from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    title: "Visit Us",
    details: ["Noida Sector 18", "Uttar Pradesh, India"],
  },
  {
    icon: Phone,
    title: "Call Us",
    details: ["+91 (999) 999-9999", "Mon-Sat: 9:00 AM - 6:00 PM"],
  },
  {
    icon: Mail,
    title: "Email Us",
    details: ["info@creativebuilding.com", "projects@creativebuilding.com"],
  },
  {
    icon: Clock,
    title: "Working Hours",
    details: ["Monday - Saturday", "9:00 AM - 6:00 PM"],
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    projectType: "residential",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
        projectType: "residential",
      });
    }, 3000);
  };

  return (
    <main>
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center bg-gradient-ocean text-white overflow-hidden">
        <BackgroundPaths pathColor="#ffffff" className="opacity-10" />
        <div className="container-custom relative z-10 pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="font-heading text-6xl md:text-7xl font-bold mb-6">
              Get In Touch
            </h1>
            <p className="text-xl md:text-2xl text-ocean-100">
              Let's discuss how we can bring your vision to life
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="bg-gradient-to-br from-ocean-50 to-white p-6 rounded-2xl shadow-lg text-center card-hover"
              >
                <div className="w-12 h-12 bg-gradient-ocean rounded-xl flex items-center justify-center mx-auto mb-4">
                  <info.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-heading text-lg font-bold mb-3 text-sand-900">
                  {info.title}
                </h3>
                {info.details.map((detail) => (
                  <p key={detail} className="text-sand-600 text-sm">
                    {detail}
                  </p>
                ))}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="section-padding bg-sand-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white p-8 rounded-2xl shadow-xl"
            >
              <h2 className="font-heading text-3xl font-bold mb-6 text-sand-900">
                Send Us a Message
              </h2>

              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h3 className="font-heading text-2xl font-bold mb-2 text-sand-900">
                    Thank You!
                  </h3>
                  <p className="text-sand-600">
                    We'll get back to you within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-semibold text-sand-700 mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-sand-300 focus:border-ocean-500 focus:ring-2 focus:ring-ocean-200 transition-colors outline-none"
                      placeholder="John Doe"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-semibold text-sand-700 mb-2"
                      >
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-sand-300 focus:border-ocean-500 focus:ring-2 focus:ring-ocean-200 transition-colors outline-none"
                        placeholder="john@example.com"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-semibold text-sand-700 mb-2"
                      >
                        Phone
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-sand-300 focus:border-ocean-500 focus:ring-2 focus:ring-ocean-200 transition-colors outline-none"
                        placeholder="+91 9999999999"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="projectType"
                      className="block text-sm font-semibold text-sand-700 mb-2"
                    >
                      Project Type *
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-sand-300 focus:border-ocean-500 focus:ring-2 focus:ring-ocean-200 transition-colors outline-none"
                    >
                      <option value="residential">Residential</option>
                      <option value="commercial">Commercial</option>
                      <option value="healthcare">Healthcare</option>
                      <option value="landscape">Landscape</option>
                      <option value="consultation">Consultation</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-sm font-semibold text-sand-700 mb-2"
                    >
                      Subject *
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-sand-300 focus:border-ocean-500 focus:ring-2 focus:ring-ocean-200 transition-colors outline-none"
                      placeholder="Project inquiry"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-semibold text-sand-700 mb-2"
                    >
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 rounded-lg border border-sand-300 focus:border-ocean-500 focus:ring-2 focus:ring-ocean-200 transition-colors outline-none resize-none"
                      placeholder="Tell us about your project..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full btn-primary inline-flex items-center justify-center gap-2"
                  >
                    Send Message <Send className="w-5 h-5" />
                  </button>
                </form>
              )}
            </motion.div>

            {/* Map & Additional Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div className="bg-white p-8 rounded-2xl shadow-xl">
                <h3 className="font-heading text-2xl font-bold mb-4 text-sand-900">
                  Why Choose Us?
                </h3>
                <ul className="space-y-4 text-sand-700">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-ocean-500 flex-shrink-0 mt-0.5" />
                    <span>
                      <strong>8 Years of Excellence</strong> - Proven track record
                      in Industrial Chic architecture
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-ocean-500 flex-shrink-0 mt-0.5" />
                    <span>
                      <strong>Sustainable Focus</strong> - Environmentally
                      conscious design in every project
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-ocean-500 flex-shrink-0 mt-0.5" />
                    <span>
                      <strong>Specialized Expertise</strong> - Healthcare and
                      Landscape Architecture specialists
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-ocean-500 flex-shrink-0 mt-0.5" />
                    <span>
                      <strong>Client-Centric Approach</strong> - Your vision is
                      our priority
                    </span>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-ocean-600 to-ocean-700 p-8 rounded-2xl shadow-xl text-white">
                <h3 className="font-heading text-2xl font-bold mb-4">
                  Office Location
                </h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 flex-shrink-0 mt-1" />
                    <p>
                      Creative Building Designers
                      <br />
                      Noida Sector 18
                      <br />
                      Uttar Pradesh, India
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl overflow-hidden shadow-xl h-64">
                <div className="w-full h-full bg-gradient-to-br from-ocean-100 to-ocean-200 flex items-center justify-center">
                  <div className="text-center text-sand-700">
                    <MapPin className="w-12 h-12 mx-auto mb-2 text-ocean-600" />
                    <p className="font-semibold">Map Location</p>
                    <p className="text-sm">Noida Sector 18</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

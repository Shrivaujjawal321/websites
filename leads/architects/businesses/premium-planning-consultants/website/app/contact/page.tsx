"use client";

import { motion } from "framer-motion";
import { AnimatedGrid } from "@/components/ui/animated-grid";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
    alert("Thank you for your message! We will get back to you soon.");
    setFormData({
      name: "",
      email: "",
      phone: "",
      projectType: "",
      message: "",
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Address",
      content: "Karol Bagh, Delhi NCR, India",
    },
    {
      icon: Phone,
      title: "Phone",
      content: "+91-11-66178643\n+91-8729605215",
    },
    {
      icon: Mail,
      title: "Email",
      content: "contact@premiumplanning@rediffmail.com",
    },
    {
      icon: Clock,
      title: "Office Hours",
      content: "Mon-Fri: 10AM - 6PM\nSat: 10AM - 2PM",
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section with Animated Grid */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-cadet-50 to-white">
        <AnimatedGrid />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-bold text-cadet-800 mb-6">
              Get in Touch
            </h1>
            <p className="text-xl md:text-2xl text-cadet-600">
              We'd love to hear about your project. Let's create something amazing together.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Info Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl font-bold text-cadet-800 mb-8">
                Send Us a Message
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-cadet-700 font-medium mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-cadet-300 focus:border-cadet-600 focus:ring-2 focus:ring-cadet-200 outline-none transition-all"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-cadet-700 font-medium mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-cadet-300 focus:border-cadet-600 focus:ring-2 focus:ring-cadet-200 outline-none transition-all"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-cadet-700 font-medium mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-cadet-300 focus:border-cadet-600 focus:ring-2 focus:ring-cadet-200 outline-none transition-all"
                    placeholder="+91-XXXXXXXXXX"
                  />
                </div>

                <div>
                  <label htmlFor="projectType" className="block text-cadet-700 font-medium mb-2">
                    Project Type *
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-cadet-300 focus:border-cadet-600 focus:ring-2 focus:ring-cadet-200 outline-none transition-all"
                  >
                    <option value="">Select Project Type</option>
                    <option value="landscape">Landscape Architecture</option>
                    <option value="healthcare">Healthcare Architecture</option>
                    <option value="hospitality">Hospitality Design</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-cadet-700 font-medium mb-2">
                    Your Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg border border-cadet-300 focus:border-cadet-600 focus:ring-2 focus:ring-cadet-200 outline-none transition-all resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-cadet-600 text-white rounded-lg hover:bg-cadet-700 transition-all duration-300 font-medium shadow-lg hover:shadow-xl inline-flex items-center justify-center group"
                >
                  Send Message
                  <Send className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </button>
              </form>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl font-bold text-cadet-800 mb-8">
                Contact Information
              </h2>

              <div className="space-y-6 mb-12">
                {contactInfo.map((item) => (
                  <div key={item.title} className="flex items-start">
                    <div className="w-12 h-12 rounded-lg bg-cadet-600 text-white flex items-center justify-center flex-shrink-0 mr-4">
                      <item.icon size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-cadet-800 mb-1">{item.title}</h3>
                      <p className="text-cadet-600 whitespace-pre-line">{item.content}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Map Placeholder */}
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <div className="aspect-video bg-gradient-to-br from-cadet-200 to-cadet-400 flex items-center justify-center">
                  <div className="text-center text-cadet-800">
                    <MapPin size={48} className="mx-auto mb-2" />
                    <p className="font-medium">Karol Bagh, Delhi NCR</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-cadet-700 to-cadet-900 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-4xl font-bold mb-4">
              Prefer to Talk Directly?
            </h2>
            <p className="text-xl text-cadet-100 mb-8">
              Give us a call and speak with one of our architectural consultants today.
            </p>
            <a
              href="tel:+911166178643"
              className="inline-flex items-center px-8 py-4 bg-white text-cadet-700 rounded-lg hover:bg-cadet-50 transition-all duration-300 font-medium shadow-xl hover:shadow-2xl"
            >
              <Phone className="mr-2" size={20} />
              +91-11-66178643
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

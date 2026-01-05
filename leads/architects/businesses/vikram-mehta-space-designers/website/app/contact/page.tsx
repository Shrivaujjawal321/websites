"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-ebony-800 to-ebony-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,.05)_25%,rgba(255,255,255,.05)_50%,transparent_50%,transparent_75%,rgba(255,255,255,.05)_75%,rgba(255,255,255,.05))] bg-[length:60px_60px]"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6">
              Get In Touch
            </h1>
            <p className="font-sans text-xl md:text-2xl text-ebony-100">
              Let&apos;s discuss how we can bring your architectural vision to life
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-ebony-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="font-serif text-4xl font-bold text-ebony-900 mb-6">
                Contact Information
              </h2>
              <p className="font-sans text-lg text-ebony-700 mb-8">
                Reach out to us for consultations, project inquiries, or any questions about our services.
              </p>

              <div className="space-y-6">
                <ContactInfoCard
                  icon={<MapPin />}
                  title="Location"
                  info="Vasant Vihar, Delhi NCR"
                />
                <ContactInfoCard
                  icon={<Phone />}
                  title="Phone"
                  info="+91-11-61952421"
                  link="tel:+911161952421"
                />
                <ContactInfoCard
                  icon={<Mail />}
                  title="Email"
                  info="contact@vikrammehtaspac@gmail.com"
                  link="mailto:contact@vikrammehtaspac@gmail.com"
                />
                <ContactInfoCard
                  icon={<Clock />}
                  title="Business Hours"
                  info="Monday - Friday: 9:00 AM - 6:00 PM"
                  subInfo="Saturday: 10:00 AM - 2:00 PM"
                />
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow-lg"
            >
              <h2 className="font-serif text-3xl font-bold text-ebony-900 mb-6">
                Send Us a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block font-sans font-medium text-ebony-900 mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-ebony-200 rounded-lg focus:outline-none focus:border-ebony-500 transition-colors font-sans"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block font-sans font-medium text-ebony-900 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-ebony-200 rounded-lg focus:outline-none focus:border-ebony-500 transition-colors font-sans"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block font-sans font-medium text-ebony-900 mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-ebony-200 rounded-lg focus:outline-none focus:border-ebony-500 transition-colors font-sans"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="block font-sans font-medium text-ebony-900 mb-2">
                    Service Interest
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-ebony-200 rounded-lg focus:outline-none focus:border-ebony-500 transition-colors font-sans"
                  >
                    <option value="">Select a service</option>
                    <option value="interior-architecture">Interior Architecture</option>
                    <option value="residential-design">Residential Design</option>
                    <option value="consultation">General Consultation</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block font-sans font-medium text-ebony-900 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="w-full px-4 py-3 border-2 border-ebony-200 rounded-lg focus:outline-none focus:border-ebony-500 transition-colors font-sans resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <Button type="submit" size="lg" className="w-full font-sans">
                  Send Message
                  <Send className="ml-2 h-5 w-5" />
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section Placeholder */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-4xl font-bold text-ebony-900 mb-8 text-center">
              Find Us
            </h2>
            <div className="w-full h-96 bg-ebony-200 rounded-2xl flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-16 h-16 text-ebony-600 mx-auto mb-4" />
                <p className="font-sans text-xl text-ebony-700">Vasant Vihar, Delhi NCR</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

function ContactInfoCard({ icon, title, info, subInfo, link }: any) {
  const content = (
    <div className="flex gap-4">
      <div className="flex-shrink-0">
        <div className="w-12 h-12 bg-ebony-100 rounded-full flex items-center justify-center text-ebony-700">
          {React.cloneElement(icon, { size: 24 })}
        </div>
      </div>
      <div>
        <h3 className="font-sans font-semibold text-ebony-900 mb-1">{title}</h3>
        <p className="font-sans text-ebony-700">{info}</p>
        {subInfo && <p className="font-sans text-ebony-600 text-sm mt-1">{subInfo}</p>}
      </div>
    </div>
  );

  if (link) {
    return (
      <a href={link} className="block hover:bg-ebony-50 p-4 rounded-lg transition-colors duration-200">
        {content}
      </a>
    );
  }

  return <div className="p-4">{content}</div>;
}

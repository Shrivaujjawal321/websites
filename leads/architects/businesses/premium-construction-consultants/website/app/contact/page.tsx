"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    alert("Thank you for your message! We will get back to you soon.");
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-indanthrone-50 to-white">
        <div className="container mx-auto px-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold text-center mb-6 text-indanthrone"
          >
            Get In Touch
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-center text-indanthrone-dark/70 max-w-3xl mx-auto"
          >
            Let's discuss your project and bring your vision to life
          </motion.p>
        </div>
      </section>

      {/* Contact Form and Info */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-indanthrone mb-6">
                Send Us a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-semibold text-indanthrone-dark mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-indanthrone/20 rounded-lg focus:border-indanthrone focus:outline-none transition-colors"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-indanthrone-dark mb-2"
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
                    className="w-full px-4 py-3 border-2 border-indanthrone/20 rounded-lg focus:border-indanthrone focus:outline-none transition-colors"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-semibold text-indanthrone-dark mb-2"
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-indanthrone/20 rounded-lg focus:border-indanthrone focus:outline-none transition-colors"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-semibold text-indanthrone-dark mb-2"
                  >
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-indanthrone/20 rounded-lg focus:border-indanthrone focus:outline-none transition-colors"
                    placeholder="How can we help?"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-indanthrone-dark mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border-2 border-indanthrone/20 rounded-lg focus:border-indanthrone focus:outline-none transition-colors resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <Button type="submit" size="lg" className="w-full">
                  Send Message
                </Button>
              </form>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-indanthrone mb-6">
                Contact Information
              </h2>

              <div className="space-y-6 mb-8">
                <ContactInfoCard
                  icon={MapPin}
                  title="Location"
                  content="Hauz Khas, Delhi NCR"
                />
                <ContactInfoCard
                  icon={Phone}
                  title="Phone"
                  content="+91-11-21045419"
                  link="tel:+911121045419"
                />
                <ContactInfoCard
                  icon={Mail}
                  title="Email"
                  content="contact@premiumconstruc@yahoo.com"
                  link="mailto:contact@premiumconstruc@yahoo.com"
                />
                <ContactInfoCard
                  icon={Clock}
                  title="Business Hours"
                  content="Monday - Saturday: 9:00 AM - 6:00 PM"
                />
              </div>

              <div className="bg-indanthrone-50 p-6 rounded-lg border-l-4 border-indanthrone">
                <h3 className="text-xl font-bold text-indanthrone mb-3">
                  Why Choose Us?
                </h3>
                <ul className="space-y-2 text-indanthrone-dark/80">
                  <li className="flex items-start gap-2">
                    <span className="text-indanthrone font-bold">•</span>
                    <span>21 years of architectural excellence</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-indanthrone font-bold">•</span>
                    <span>98+ successfully completed projects</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-indanthrone font-bold">•</span>
                    <span>Expert team of 14 professionals</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-indanthrone font-bold">•</span>
                    <span>Timeless, context-sensitive design</span>
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-indanthrone-50">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-center mb-12 text-indanthrone"
          >
            Visit Our Office
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto h-96 bg-indanthrone-100 rounded-lg overflow-hidden shadow-xl"
          >
            <div className="w-full h-full flex items-center justify-center text-indanthrone-dark/50">
              <div className="text-center">
                <MapPin className="w-16 h-16 mx-auto mb-4 text-indanthrone" />
                <p className="text-xl font-semibold text-indanthrone">
                  Hauz Khas, Delhi NCR
                </p>
                <p className="text-indanthrone-dark/70 mt-2">
                  Visit us during business hours
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-indanthrone to-indanthrone-dark text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Schedule a Free Consultation
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-xl mb-8 max-w-2xl mx-auto text-indanthrone-light"
          >
            Let's discuss how we can transform your space with our expertise
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <a href="tel:+911121045419">
              <Button size="lg" variant="secondary">
                Call Now: +91-11-21045419
              </Button>
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

function ContactInfoCard({
  icon: Icon,
  title,
  content,
  link,
}: {
  icon: any;
  title: string;
  content: string;
  link?: string;
}) {
  const ContentWrapper = link ? "a" : "div";

  return (
    <div className="flex items-start gap-4 p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
      <div className="bg-indanthrone-50 p-3 rounded-lg">
        <Icon className="w-6 h-6 text-indanthrone" />
      </div>
      <div>
        <h3 className="font-semibold text-indanthrone-dark mb-1">{title}</h3>
        <ContentWrapper
          {...(link ? { href: link } : {})}
          className={`text-indanthrone-dark/70 ${
            link ? "hover:text-indanthrone transition-colors" : ""
          }`}
        >
          {content}
        </ContentWrapper>
      </div>
    </div>
  );
}

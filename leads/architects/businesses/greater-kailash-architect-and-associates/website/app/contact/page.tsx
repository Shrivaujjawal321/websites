"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { useState } from "react";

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
    // Handle form submission
    console.log("Form submitted:", formData);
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
      title: "Visit Us",
      details: ["Hauz Khas", "Delhi NCR, India"],
    },
    {
      icon: Phone,
      title: "Call Us",
      details: ["+91-11-42485288", "+91-7094215574"],
    },
    {
      icon: Mail,
      title: "Email Us",
      details: ["contact@greaterkailasha@hotmail.com"],
    },
    {
      icon: Clock,
      title: "Working Hours",
      details: ["Mon-Fri: 10AM - 6PM", "Sat: 10AM - 2PM"],
    },
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary-50 to-aqua-light/10">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-dark mb-6">
              Contact Us
            </h1>
            <p className="text-xl text-dark-light font-body">
              We'd love to hear about your project. Get in touch with us today and
              let's create something extraordinary together.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-primary-50 to-aqua-light/10 rounded-2xl p-6 text-center"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <info.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-dark mb-3">{info.title}</h3>
                {info.details.map((detail, i) => (
                  <p key={i} className="text-dark-light font-body text-sm">
                    {detail}
                  </p>
                ))}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form and Map */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-dark mb-6">
                Send Us a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-dark font-body font-medium mb-2"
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
                    className="w-full px-4 py-3 rounded-lg border border-primary/20 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-colors font-body"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-dark font-body font-medium mb-2"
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
                    className="w-full px-4 py-3 rounded-lg border border-primary/20 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-colors font-body"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-dark font-body font-medium mb-2"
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
                    className="w-full px-4 py-3 rounded-lg border border-primary/20 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-colors font-body"
                    placeholder="+91-XXXXXXXXXX"
                  />
                </div>

                <div>
                  <label
                    htmlFor="projectType"
                    className="block text-dark font-body font-medium mb-2"
                  >
                    Project Type *
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    required
                    value={formData.projectType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-primary/20 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-colors font-body"
                  >
                    <option value="">Select Project Type</option>
                    <option value="residential">Residential</option>
                    <option value="commercial">Commercial</option>
                    <option value="hospitality">Hospitality Design</option>
                    <option value="landscape">Landscape Architecture</option>
                    <option value="interior">Interior Architecture</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-dark font-body font-medium mb-2"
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
                    className="w-full px-4 py-3 rounded-lg border border-primary/20 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-colors font-body resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-heading font-semibold text-lg"
                >
                  Send Message
                </button>
              </form>
            </motion.div>

            {/* Additional Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-dark mb-6">
                Get in Touch
              </h2>
              <div className="bg-gradient-to-br from-primary-50 to-aqua-light/10 rounded-2xl p-8 mb-8">
                <p className="text-dark-light font-body mb-6 text-lg">
                  Whether you're looking to build a new home, renovate an existing
                  space, or need architectural consultation, our team is here to
                  help. We offer free initial consultations to discuss your project
                  requirements.
                </p>

                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-dark mb-1 font-heading">
                        Address
                      </h4>
                      <p className="text-dark-light font-body">
                        Hauz Khas, Delhi NCR, India
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-dark mb-1 font-heading">
                        Phone
                      </h4>
                      <p className="text-dark-light font-body">
                        <a
                          href="tel:+911142485288"
                          className="hover:text-primary transition-colors"
                        >
                          +91-11-42485288
                        </a>
                      </p>
                      <p className="text-dark-light font-body">
                        <a
                          href="tel:+917094215574"
                          className="hover:text-primary transition-colors"
                        >
                          +91-7094215574
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-dark mb-1 font-heading">
                        Email
                      </h4>
                      <p className="text-dark-light font-body">
                        <a
                          href="mailto:contact@greaterkailasha@hotmail.com"
                          className="hover:text-primary transition-colors break-all"
                        >
                          contact@greaterkailasha@hotmail.com
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                      <Clock className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-dark mb-1 font-heading">
                        Working Hours
                      </h4>
                      <p className="text-dark-light font-body">
                        Monday - Friday: 10AM - 6PM
                      </p>
                      <p className="text-dark-light font-body">
                        Saturday: 10AM - 2PM
                      </p>
                      <p className="text-dark-light font-body">Sunday: Closed</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Why Choose Us */}
              <div className="bg-dark text-white rounded-2xl p-8">
                <h3 className="text-2xl font-bold mb-4 text-primary">
                  Why Choose Us?
                </h3>
                <ul className="space-y-3 font-body text-primary-200">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">✓</span>
                    <span>11 years of architectural excellence</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">✓</span>
                    <span>106+ successfully completed projects</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">✓</span>
                    <span>Expert team of 10 professionals</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">✓</span>
                    <span>Free initial consultation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">✓</span>
                    <span>Sustainable design practices</span>
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section (Placeholder) */}
      <section className="py-0 bg-white">
        <div className="container mx-auto px-4">
          <div className="w-full h-96 bg-gradient-to-br from-primary-50 to-aqua-light/10 rounded-2xl flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-16 h-16 text-primary mx-auto mb-4" />
              <p className="text-dark-light font-body">
                Map integration placeholder
              </p>
              <p className="text-dark-light font-body text-sm">
                Hauz Khas, Delhi NCR
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gradient-to-br from-primary-50 to-aqua-light/10">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-dark mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-dark-light font-body max-w-2xl mx-auto">
              Quick answers to common questions about our services
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-4">
            {[
              {
                q: "What is the typical project timeline?",
                a: "Project timelines vary based on scope and complexity, typically ranging from 3-6 months for residential projects and 6-12 months for commercial projects.",
              },
              {
                q: "Do you offer free consultations?",
                a: "Yes, we offer free initial consultations to discuss your project requirements and provide preliminary advice.",
              },
              {
                q: "What areas do you serve?",
                a: "We primarily serve Delhi NCR and surrounding areas, including Hauz Khas, Greater Kailash, Gurgaon, Noida, and Faridabad.",
              },
              {
                q: "What services do you provide?",
                a: "We offer comprehensive architectural services including Hospitality Design, Landscape Architecture, Interior Architecture, and more.",
              },
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-6 shadow-lg"
              >
                <h4 className="font-bold text-dark mb-2 font-heading">
                  {faq.q}
                </h4>
                <p className="text-dark-light font-body">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

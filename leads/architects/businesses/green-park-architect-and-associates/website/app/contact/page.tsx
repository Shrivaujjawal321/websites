"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Linkedin, Instagram, Facebook } from "lucide-react";
import { useState } from "react";

const contactInfo = [
  {
    icon: MapPin,
    title: "Office Address",
    details: ["Green Park Architect & Associates", "Pitampura", "Delhi NCR, India"],
  },
  {
    icon: Phone,
    title: "Phone",
    details: ["+91-11-22799675", "+91-7020419347"],
    links: ["tel:+911122799675", "tel:+917020419347"],
  },
  {
    icon: Mail,
    title: "Email",
    details: ["info@greenparkarchit.com", "projects@greenparkarchitectassociates.com"],
    links: ["mailto:info@greenparkarchit.com", "mailto:projects@greenparkarchitectassociates.com"],
  },
  {
    icon: Clock,
    title: "Business Hours",
    details: ["Monday - Friday: 10:00 AM - 6:00 PM", "Saturday: 10:00 AM - 2:00 PM", "Sunday: Closed"],
  },
];

const faqs = [
  {
    question: "How do I start a project with Green Park Architect & Associates?",
    answer: "Simply fill out the contact form or call us to schedule an initial consultation. We'll discuss your requirements, timeline, and budget to understand how we can help.",
  },
  {
    question: "Do you offer free consultations?",
    answer: "Yes, we offer a complimentary initial consultation to understand your project needs and explain our process and approach.",
  },
  {
    question: "What areas do you serve?",
    answer: "We primarily serve Delhi NCR including Pitampura, but also take on projects across India based on scope and requirements.",
  },
  {
    question: "How long does a typical project take?",
    answer: "Project timelines vary based on scope and complexity. A residential project typically takes 8-12 months from design to completion, while larger commercial projects may take 18-24 months.",
  },
  {
    question: "What information should I prepare for the first meeting?",
    answer: "It's helpful to have your site details, approximate budget, timeline expectations, and any reference images or ideas you'd like to share.",
  },
];

const socialLinks = [
  {
    name: "LinkedIn",
    icon: Linkedin,
    url: "https://linkedin.com/company/green-park-architect---associates",
  },
  {
    name: "Instagram",
    icon: Instagram,
    url: "https://instagram.com/greenparkarchitectassociates",
  },
  {
    name: "Facebook",
    icon: Facebook,
    url: "https://facebook.com/greenparkarchitectassociates",
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    location: "",
    budget: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
    alert("Thank you for reaching out! We've received your message and will contact you within 24 hours.");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-primary to-forest text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 font-montserrat">
              Let's Start a Conversation
            </h1>
            <p className="text-xl text-white/90 font-source">
              We'd love to hear about your project
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20 bg-primary-light">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-lg shadow-md"
              >
                <info.icon className="h-8 w-8 text-primary mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3 font-montserrat">
                  {info.title}
                </h3>
                <div className="space-y-1">
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="text-gray-600 font-source text-sm">
                      {info.links && info.links[idx] ? (
                        <a
                          href={info.links[idx]}
                          className="hover:text-primary transition-colors"
                        >
                          {detail}
                        </a>
                      ) : (
                        detail
                      )}
                    </p>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-6 font-montserrat">
                Send Us a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2 font-source">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent font-source"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2 font-source">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent font-source"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2 font-source">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent font-source"
                  />
                </div>

                <div>
                  <label htmlFor="projectType" className="block text-sm font-medium text-gray-700 mb-2 font-source">
                    Project Type *
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    required
                    value={formData.projectType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent font-source"
                  >
                    <option value="">Select a project type</option>
                    <option value="residential">Residential</option>
                    <option value="commercial">Commercial</option>
                    <option value="institutional">Institutional</option>
                    <option value="interior">Interior Design</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2 font-source">
                    Project Location
                  </label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent font-source"
                  />
                </div>

                <div>
                  <label htmlFor="budget" className="block text-sm font-medium text-gray-700 mb-2 font-source">
                    Budget Range
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent font-source"
                  >
                    <option value="">Select a budget range</option>
                    <option value="under25">Under ₹25 Lakhs</option>
                    <option value="25-50">₹25 - 50 Lakhs</option>
                    <option value="50-100">₹50 Lakhs - 1 Crore</option>
                    <option value="100-500">₹1 - 5 Crores</option>
                    <option value="above500">Above ₹5 Crores</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2 font-source">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent font-source"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-primary text-white hover:bg-primary/90 transition duration-300 rounded-md font-semibold text-lg shadow-lg font-source"
                >
                  Send Message
                </button>
              </form>
            </motion.div>

            {/* Map & Social */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6 font-montserrat">
                  Visit Our Office
                </h2>
                <div className="bg-gray-200 rounded-lg h-80 flex items-center justify-center">
                  <div className="text-center text-gray-600 font-source">
                    <MapPin className="h-12 w-12 mx-auto mb-4 text-primary" />
                    <p className="font-semibold mb-2">Green Park Architect & Associates</p>
                    <p>Pitampura, Delhi NCR</p>
                    <p className="mt-4 text-sm">Map integration available</p>
                  </div>
                </div>
              </div>

              <div className="bg-primary-light p-8 rounded-lg">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 font-montserrat">
                  Connect With Us
                </h3>
                <p className="text-gray-600 mb-6 font-source">
                  Follow us on social media for updates, insights, and inspiration
                </p>
                <div className="flex gap-4">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white p-3 rounded-lg hover:bg-primary hover:text-white transition-colors shadow-md"
                    >
                      <social.icon className="h-6 w-6" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-primary to-forest text-white p-8 rounded-lg">
                <h3 className="text-2xl font-bold mb-4 font-montserrat">
                  Prefer to Talk?
                </h3>
                <p className="text-white/90 mb-6 font-source">
                  Call us directly for immediate assistance
                </p>
                <div className="space-y-3">
                  <a
                    href="tel:+917020419347"
                    className="flex items-center gap-3 text-white hover:text-white/80 transition-colors"
                  >
                    <Phone className="h-5 w-5" />
                    <span className="text-lg font-semibold font-source">+91-7020419347</span>
                  </a>
                  <a
                    href="tel:+911122799675"
                    className="flex items-center gap-3 text-white hover:text-white/80 transition-colors"
                  >
                    <Phone className="h-5 w-5" />
                    <span className="text-lg font-semibold font-source">+91-11-22799675</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-primary-light">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4 font-montserrat">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-lg shadow-md"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-3 font-montserrat">
                  {faq.question}
                </h3>
                <p className="text-gray-600 font-source leading-relaxed">
                  {faq.answer}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

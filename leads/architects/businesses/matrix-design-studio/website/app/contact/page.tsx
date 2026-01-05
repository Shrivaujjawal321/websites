"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  Linkedin,
  Facebook,
  Instagram,
} from "lucide-react";
import { useState } from "react";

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

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, you would send this data to a backend
    console.log("Form submitted:", formData);
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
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

  const faqs = [
    {
      question: "How do I start a project with Matrix Design Studio?",
      answer:
        "Simply fill out the contact form or call us to schedule an initial consultation. We'll discuss your requirements, timeline, and budget to understand how we can help.",
    },
    {
      question: "Do you offer free consultations?",
      answer:
        "Yes, we offer a complimentary initial consultation to understand your project needs and explain our process and approach.",
    },
    {
      question: "What areas do you serve?",
      answer:
        "We primarily serve Delhi NCR including Mayur Vihar, but also take on projects across India based on scope and requirements.",
    },
    {
      question: "How long does a typical project take?",
      answer:
        "Project timelines vary based on scope and complexity. A residential project typically takes 8-12 months from design to completion, while larger commercial projects may take 18-24 months.",
    },
    {
      question: "What information should I prepare for the first meeting?",
      answer:
        "It's helpful to have your site details, approximate budget, timeline expectations, and any reference images or ideas you'd like to share.",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 md:px-6 bg-gradient-to-br from-mint-50 via-white to-seafoam-50 dark:from-dark-950 dark:via-dark-900 dark:to-dark-800">
        <div className="container mx-auto max-w-6xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 font-righteous bg-gradient-to-r from-seafoam-600 to-mint-600 dark:from-mint-300 dark:to-seafoam-300 bg-clip-text text-transparent">
              Let&apos;s Start a Conversation
            </h1>
            <p className="text-xl md:text-2xl text-dark-700 dark:text-mint-100 font-asap">
              We&apos;d love to hear about your project
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Information Cards */}
      <section className="py-20 px-4 md:px-6 bg-white dark:bg-dark-950">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-mint-50 to-seafoam-50 dark:from-dark-900 dark:to-dark-800 p-6 rounded-2xl border border-seafoam-200/30 dark:border-mint-300/20 text-center"
            >
              <MapPin className="w-12 h-12 mx-auto mb-4 text-seafoam-600 dark:text-mint-300" />
              <h3 className="text-lg font-bold mb-2 font-righteous text-dark-900 dark:text-mint-300">
                Visit Us
              </h3>
              <p className="text-dark-700 dark:text-mint-100 font-asap">
                Mayur Vihar
                <br />
                Delhi NCR, India
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-seafoam-50 to-mint-50 dark:from-dark-800 dark:to-dark-900 p-6 rounded-2xl border border-seafoam-200/30 dark:border-mint-300/20 text-center"
            >
              <Phone className="w-12 h-12 mx-auto mb-4 text-mint-600 dark:text-seafoam-300" />
              <h3 className="text-lg font-bold mb-2 font-righteous text-dark-900 dark:text-mint-300">
                Call Us
              </h3>
              <p className="text-dark-700 dark:text-mint-100 font-asap">
                <a
                  href="tel:+911199298892"
                  className="hover:text-seafoam-600 dark:hover:text-mint-400 transition-colors"
                >
                  +91-11-99298892
                </a>
                <br />
                <a
                  href="tel:+919811676862"
                  className="hover:text-seafoam-600 dark:hover:text-mint-400 transition-colors"
                >
                  +91-9811676862
                </a>
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-mint-50 to-seafoam-50 dark:from-dark-900 dark:to-dark-800 p-6 rounded-2xl border border-seafoam-200/30 dark:border-mint-300/20 text-center"
            >
              <Mail className="w-12 h-12 mx-auto mb-4 text-seafoam-600 dark:text-mint-300" />
              <h3 className="text-lg font-bold mb-2 font-righteous text-dark-900 dark:text-mint-300">
                Email Us
              </h3>
              <p className="text-dark-700 dark:text-mint-100 font-asap">
                <a
                  href="mailto:info@matrixdesignstu.com"
                  className="hover:text-seafoam-600 dark:hover:text-mint-400 transition-colors"
                >
                  info@matrixdesignstu.com
                </a>
                <br />
                <a
                  href="mailto:projects@matrixdesignstudio.com"
                  className="hover:text-seafoam-600 dark:hover:text-mint-400 transition-colors text-sm"
                >
                  projects@matrixdesignstudio.com
                </a>
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-seafoam-50 to-mint-50 dark:from-dark-800 dark:to-dark-900 p-6 rounded-2xl border border-seafoam-200/30 dark:border-mint-300/20 text-center"
            >
              <Clock className="w-12 h-12 mx-auto mb-4 text-mint-600 dark:text-seafoam-300" />
              <h3 className="text-lg font-bold mb-2 font-righteous text-dark-900 dark:text-mint-300">
                Business Hours
              </h3>
              <p className="text-dark-700 dark:text-mint-100 font-asap text-sm">
                Mon - Fri: 10:00 AM - 6:00 PM
                <br />
                Sat: 10:00 AM - 2:00 PM
                <br />
                Sun: Closed
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-20 px-4 md:px-6 bg-gradient-to-b from-seafoam-50 to-mint-50 dark:from-dark-900 dark:to-dark-800">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6 font-righteous text-dark-900 dark:text-mint-300">
                Send Us a Message
              </h2>

              {isSubmitted && (
                <div className="mb-6 p-4 bg-seafoam-100 dark:bg-seafoam-900 border border-seafoam-300 dark:border-seafoam-700 rounded-lg">
                  <p className="text-seafoam-800 dark:text-seafoam-200 font-asap">
                    Thank you for reaching out! We&apos;ve received your message and
                    will contact you within 24 hours.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-semibold mb-2 text-dark-800 dark:text-mint-200 font-asap"
                  >
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-seafoam-200 dark:border-mint-300/30 bg-white dark:bg-dark-900 text-dark-900 dark:text-mint-100 focus:outline-none focus:ring-2 focus:ring-seafoam-500 dark:focus:ring-mint-300 font-asap"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold mb-2 text-dark-800 dark:text-mint-200 font-asap"
                    >
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-seafoam-200 dark:border-mint-300/30 bg-white dark:bg-dark-900 text-dark-900 dark:text-mint-100 focus:outline-none focus:ring-2 focus:ring-seafoam-500 dark:focus:ring-mint-300 font-asap"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-semibold mb-2 text-dark-800 dark:text-mint-200 font-asap"
                    >
                      Phone *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-seafoam-200 dark:border-mint-300/30 bg-white dark:bg-dark-900 text-dark-900 dark:text-mint-100 focus:outline-none focus:ring-2 focus:ring-seafoam-500 dark:focus:ring-mint-300 font-asap"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="projectType"
                      className="block text-sm font-semibold mb-2 text-dark-800 dark:text-mint-200 font-asap"
                    >
                      Project Type *
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      required
                      value={formData.projectType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-seafoam-200 dark:border-mint-300/30 bg-white dark:bg-dark-900 text-dark-900 dark:text-mint-100 focus:outline-none focus:ring-2 focus:ring-seafoam-500 dark:focus:ring-mint-300 font-asap"
                    >
                      <option value="">Select a type</option>
                      <option value="Residential">Residential</option>
                      <option value="Commercial">Commercial</option>
                      <option value="Institutional">Institutional</option>
                      <option value="Interior Design">Interior Design</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="location"
                      className="block text-sm font-semibold mb-2 text-dark-800 dark:text-mint-200 font-asap"
                    >
                      Project Location
                    </label>
                    <input
                      type="text"
                      id="location"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-seafoam-200 dark:border-mint-300/30 bg-white dark:bg-dark-900 text-dark-900 dark:text-mint-100 focus:outline-none focus:ring-2 focus:ring-seafoam-500 dark:focus:ring-mint-300 font-asap"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="budget"
                    className="block text-sm font-semibold mb-2 text-dark-800 dark:text-mint-200 font-asap"
                  >
                    Budget Range
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-seafoam-200 dark:border-mint-300/30 bg-white dark:bg-dark-900 text-dark-900 dark:text-mint-100 focus:outline-none focus:ring-2 focus:ring-seafoam-500 dark:focus:ring-mint-300 font-asap"
                  >
                    <option value="">Select a range</option>
                    <option value="Under ₹25 Lakhs">Under ₹25 Lakhs</option>
                    <option value="₹25 - 50 Lakhs">₹25 - 50 Lakhs</option>
                    <option value="₹50 Lakhs - 1 Crore">
                      ₹50 Lakhs - 1 Crore
                    </option>
                    <option value="₹1 - 5 Crores">₹1 - 5 Crores</option>
                    <option value="Above ₹5 Crores">Above ₹5 Crores</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold mb-2 text-dark-800 dark:text-mint-200 font-asap"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-seafoam-200 dark:border-mint-300/30 bg-white dark:bg-dark-900 text-dark-900 dark:text-mint-100 focus:outline-none focus:ring-2 focus:ring-seafoam-500 dark:focus:ring-mint-300 resize-none font-asap"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-seafoam-600 hover:bg-seafoam-700 text-white dark:bg-mint-600 dark:hover:bg-mint-700 dark:text-dark-900 py-6 text-lg font-asap"
                >
                  <Send className="mr-2" size={20} />
                  Send Message
                </Button>
              </form>
            </motion.div>

            {/* Map & Social */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h3 className="text-2xl font-bold mb-4 font-righteous text-dark-900 dark:text-mint-300">
                  Find Us
                </h3>
                <div className="rounded-2xl overflow-hidden border-2 border-seafoam-200 dark:border-mint-300/30 h-80">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224346.63696073785!2d77.04417!3d28.527554!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce5a43173357b%3A0x37ffce30c87cc03f!2sMayur%20Vihar%2C%20Delhi!5e0!3m2!1sen!2sin!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
              </div>

              <div className="bg-white dark:bg-dark-900 p-8 rounded-2xl border border-seafoam-200/30 dark:border-mint-300/20">
                <h3 className="text-2xl font-bold mb-4 font-righteous text-dark-900 dark:text-mint-300">
                  Connect With Us
                </h3>
                <div className="flex space-x-4">
                  <a
                    href="https://linkedin.com/company/matrix-design-studio"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full bg-seafoam-100 dark:bg-dark-800 flex items-center justify-center text-seafoam-600 dark:text-mint-300 hover:bg-seafoam-200 dark:hover:bg-dark-700 transition-colors"
                  >
                    <Linkedin size={24} />
                  </a>
                  <a
                    href="https://facebook.com/matrixdesignstudio"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full bg-seafoam-100 dark:bg-dark-800 flex items-center justify-center text-seafoam-600 dark:text-mint-300 hover:bg-seafoam-200 dark:hover:bg-dark-700 transition-colors"
                  >
                    <Facebook size={24} />
                  </a>
                  <a
                    href="https://instagram.com/matrixdesignstudio"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full bg-seafoam-100 dark:bg-dark-800 flex items-center justify-center text-seafoam-600 dark:text-mint-300 hover:bg-seafoam-200 dark:hover:bg-dark-700 transition-colors"
                  >
                    <Instagram size={24} />
                  </a>
                </div>
              </div>

              <div className="bg-gradient-to-br from-seafoam-600 to-mint-600 dark:from-dark-900 dark:to-seafoam-900 p-8 rounded-2xl text-white dark:text-mint-100">
                <h3 className="text-2xl font-bold mb-4 font-righteous">
                  Prefer to Talk?
                </h3>
                <p className="mb-4 font-asap">
                  Call us directly for immediate assistance
                </p>
                <a
                  href="tel:+919811676862"
                  className="text-3xl font-bold hover:text-mint-200 transition-colors font-righteous"
                >
                  +91-9811676862
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 px-4 md:px-6 bg-white dark:bg-dark-950">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-righteous text-dark-900 dark:text-mint-300">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-mint-50 to-seafoam-50 dark:from-dark-900 dark:to-dark-800 p-6 rounded-2xl border border-seafoam-200/30 dark:border-mint-300/20"
              >
                <h3 className="text-xl font-bold mb-3 font-righteous text-dark-900 dark:text-mint-300">
                  {faq.question}
                </h3>
                <p className="text-dark-700 dark:text-mint-100 font-asap">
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

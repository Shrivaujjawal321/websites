"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { IconCloud } from "@/components/ui/icon-cloud";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle,
  ChevronDown,
} from "lucide-react";

export default function ContactPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <HeroSection />

      {/* Contact Form & Info */}
      <ContactSection />

      {/* FAQ Section */}
      <FAQSection />
    </div>
  );
}

function HeroSection() {
  return (
    <section className="relative py-20 bg-gradient-to-b from-warm-white to-ivory overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center relative z-10"
        >
          <h1 className="text-5xl md:text-6xl font-playfair font-bold text-dark-text mb-6">
            Let&apos;s Start a Conversation
          </h1>
          <p className="text-xl text-dark-text/70 font-worksans max-w-3xl mx-auto">
            We&apos;d love to hear about your project
          </p>
        </motion.div>

        {/* Icon Cloud Background */}
        <div className="absolute top-0 right-0 w-1/2 opacity-20">
          <IconCloud />
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    location: "",
    budget: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        projectType: "",
        location: "",
        budget: "",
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

  return (
    <section className="py-20 bg-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-playfair font-bold text-dark-text mb-8">
              Contact Information
            </h2>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-accent-bronze/10 rounded-full flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-accent-bronze" />
                </div>
                <div>
                  <h3 className="font-worksans font-semibold text-dark-text mb-1">
                    Office Address
                  </h3>
                  <p className="text-dark-text/70 font-worksans">
                    Defence Colony Space Designers
                    <br />
                    South Extension
                    <br />
                    Delhi NCR, India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-accent-bronze/10 rounded-full flex items-center justify-center">
                  <Phone className="w-6 h-6 text-accent-bronze" />
                </div>
                <div>
                  <h3 className="font-worksans font-semibold text-dark-text mb-1">
                    Phone
                  </h3>
                  <p className="text-dark-text/70 font-worksans">
                    Office:{" "}
                    <a
                      href="tel:+911135856449"
                      className="hover:text-accent-bronze transition-colors"
                    >
                      +91-11-35856449
                    </a>
                    <br />
                    Mobile:{" "}
                    <a
                      href="tel:+919894090773"
                      className="hover:text-accent-bronze transition-colors"
                    >
                      +91-9894090773
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-accent-bronze/10 rounded-full flex items-center justify-center">
                  <Mail className="w-6 h-6 text-accent-bronze" />
                </div>
                <div>
                  <h3 className="font-worksans font-semibold text-dark-text mb-1">
                    Email
                  </h3>
                  <p className="text-dark-text/70 font-worksans">
                    <a
                      href="mailto:contact@defencecolonysp@gmail.com"
                      className="hover:text-accent-bronze transition-colors break-all"
                    >
                      contact@defencecolonysp@gmail.com
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-accent-bronze/10 rounded-full flex items-center justify-center">
                  <Clock className="w-6 h-6 text-accent-bronze" />
                </div>
                <div>
                  <h3 className="font-worksans font-semibold text-dark-text mb-1">
                    Business Hours
                  </h3>
                  <p className="text-dark-text/70 font-worksans">
                    Monday - Friday: 10:00 AM - 6:00 PM
                    <br />
                    Saturday: 10:00 AM - 2:00 PM
                    <br />
                    Sunday: Closed
                  </p>
                </div>
              </div>
            </div>

            {/* Icon Cloud */}
            <div className="mt-8">
              <IconCloud className="opacity-60" />
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-warm-white p-8 rounded-lg shadow-md"
          >
            <h2 className="text-3xl font-playfair font-bold text-dark-text mb-6">
              Send us a Message
            </h2>

            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12">
                <CheckCircle className="w-16 h-16 text-green-600 mb-4" />
                <h3 className="text-2xl font-playfair font-bold text-dark-text mb-2">
                  Thank You!
                </h3>
                <p className="text-dark-text/70 font-worksans text-center">
                  We&apos;ve received your message and will contact you within
                  24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-worksans font-semibold text-dark-text mb-2"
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
                    className="w-full px-4 py-3 bg-ivory border border-warm-beige rounded-md focus:outline-none focus:ring-2 focus:ring-accent-bronze font-worksans"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-worksans font-semibold text-dark-text mb-2"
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
                    className="w-full px-4 py-3 bg-ivory border border-warm-beige rounded-md focus:outline-none focus:ring-2 focus:ring-accent-bronze font-worksans"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-worksans font-semibold text-dark-text mb-2"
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
                    className="w-full px-4 py-3 bg-ivory border border-warm-beige rounded-md focus:outline-none focus:ring-2 focus:ring-accent-bronze font-worksans"
                  />
                </div>

                <div>
                  <label
                    htmlFor="projectType"
                    className="block text-sm font-worksans font-semibold text-dark-text mb-2"
                  >
                    Project Type *
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    required
                    value={formData.projectType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-ivory border border-warm-beige rounded-md focus:outline-none focus:ring-2 focus:ring-accent-bronze font-worksans"
                  >
                    <option value="">Select project type</option>
                    <option value="residential">Residential</option>
                    <option value="commercial">Commercial</option>
                    <option value="institutional">Institutional</option>
                    <option value="interior">Interior Design</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="location"
                    className="block text-sm font-worksans font-semibold text-dark-text mb-2"
                  >
                    Project Location
                  </label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-ivory border border-warm-beige rounded-md focus:outline-none focus:ring-2 focus:ring-accent-bronze font-worksans"
                  />
                </div>

                <div>
                  <label
                    htmlFor="budget"
                    className="block text-sm font-worksans font-semibold text-dark-text mb-2"
                  >
                    Budget Range
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-ivory border border-warm-beige rounded-md focus:outline-none focus:ring-2 focus:ring-accent-bronze font-worksans"
                  >
                    <option value="">Select budget range</option>
                    <option value="under25">Under ₹25 Lakhs</option>
                    <option value="25-50">₹25 - 50 Lakhs</option>
                    <option value="50-100">₹50 Lakhs - 1 Crore</option>
                    <option value="1-5">₹1 - 5 Crores</option>
                    <option value="above5">Above ₹5 Crores</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-worksans font-semibold text-dark-text mb-2"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-ivory border border-warm-beige rounded-md focus:outline-none focus:ring-2 focus:ring-accent-bronze font-worksans resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-accent-bronze text-ivory px-6 py-4 rounded-md font-worksans font-semibold hover:bg-accent-gold transition-all transform hover:scale-105 shadow-lg flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  Send Message
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "How do I start a project with Defence Colony Space Designers?",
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
        "We primarily serve Delhi NCR including South Extension, but also take on projects across India based on scope and requirements.",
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
    <section className="py-20 bg-warm-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-dark-text mb-4">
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
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-ivory rounded-lg overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-warm-white transition-colors"
              >
                <span className="font-worksans font-semibold text-dark-text">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-accent-bronze transition-transform ${
                    openIndex === index ? "transform rotate-180" : ""
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-6 pb-4">
                  <p className="text-dark-text/70 font-worksans">{faq.answer}</p>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

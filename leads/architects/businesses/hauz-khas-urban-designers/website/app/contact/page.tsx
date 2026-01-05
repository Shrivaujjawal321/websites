"use client";

import { PulseBeams } from "@/components/ui/pulse-beams";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Linkedin, Instagram, Facebook } from "lucide-react";
import { useState } from "react";

const beams = [
  {
    path: "M269 220.5H16.5C10.9772 220.5 6.5 224.977 6.5 230.5V398.5",
    gradientConfig: {
      initial: { x1: "0%", x2: "0%", y1: "80%", y2: "100%" },
      animate: {
        x1: ["0%", "0%", "200%"],
        x2: ["0%", "0%", "180%"],
        y1: ["80%", "0%", "0%"],
        y2: ["100%", "20%", "20%"],
      },
      transition: {
        duration: 2,
        repeat: Infinity,
        repeatType: "loop" as const,
        ease: "linear",
        repeatDelay: 2,
        delay: Math.random() * 2,
      },
    },
    connectionPoints: [
      { cx: 6.5, cy: 398.5, r: 6 },
      { cx: 269, cy: 220.5, r: 6 },
    ],
  },
  {
    path: "M568 200H841C846.523 200 851 195.523 851 190V40",
    gradientConfig: {
      initial: { x1: "0%", x2: "0%", y1: "80%", y2: "100%" },
      animate: {
        x1: ["20%", "100%", "100%"],
        x2: ["0%", "90%", "90%"],
        y1: ["80%", "80%", "-20%"],
        y2: ["100%", "100%", "0%"],
      },
      transition: {
        duration: 2,
        repeat: Infinity,
        repeatType: "loop" as const,
        ease: "linear",
        repeatDelay: 2,
        delay: Math.random() * 2,
      },
    },
    connectionPoints: [
      { cx: 851, cy: 34, r: 6.5 },
      { cx: 568, cy: 200, r: 6 },
    ],
  },
  {
    path: "M425.5 274V333C425.5 338.523 421.023 343 415.5 343H152C146.477 343 142 347.477 142 353V426.5",
    gradientConfig: {
      initial: { x1: "0%", x2: "0%", y1: "80%", y2: "100%" },
      animate: {
        x1: ["20%", "100%", "100%"],
        x2: ["0%", "90%", "90%"],
        y1: ["80%", "80%", "-20%"],
        y2: ["100%", "100%", "0%"],
      },
      transition: {
        duration: 2,
        repeat: Infinity,
        repeatType: "loop" as const,
        ease: "linear",
        repeatDelay: 2,
        delay: Math.random() * 2,
      },
    },
    connectionPoints: [
      { cx: 142, cy: 427, r: 6.5 },
      { cx: 425.5, cy: 274, r: 6 },
    ],
  },
];

const gradientColors = {
  start: "#800020",
  middle: "#722f37",
  end: "#faf5f5",
};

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
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <main className="min-h-screen">
      {/* Hero Section with Pulse Beams */}
      <PulseBeams
        beams={beams}
        gradientColors={gradientColors}
        className="bg-burgundy-950"
        baseColor="#722f37"
        accentColor="#800020"
      >
        <div className="text-center text-white max-w-2xl px-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-heading text-4xl md:text-6xl font-bold mb-6"
          >
            Let&apos;s Start a Conversation
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-body text-xl text-white/90"
          >
            We&apos;d love to hear about your project
          </motion.p>
        </div>
      </PulseBeams>

      {/* Contact Information */}
      <section className="py-20 bg-light">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {[
              {
                icon: MapPin,
                title: "Visit Us",
                content: ["Hauz Khas Urban Designers", "Defence Colony", "Delhi NCR, India"],
              },
              {
                icon: Phone,
                title: "Call Us",
                content: ["Office: +91-11-25876940", "Mobile: +91-9836284776"],
              },
              {
                icon: Mail,
                title: "Email Us",
                content: ["info@hauzkhasurbande.com", "projects@hauzkhasurbandesigners.com"],
              },
              {
                icon: Clock,
                title: "Business Hours",
                content: ["Mon - Fri: 10:00 AM - 6:00 PM", "Sat: 10:00 AM - 2:00 PM", "Sun: Closed"],
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-lg shadow-md text-center"
              >
                <item.icon className="w-10 h-10 text-burgundy-900 mx-auto mb-4" />
                <h3 className="font-heading text-xl font-bold text-burgundy-900 mb-3">
                  {item.title}
                </h3>
                {item.content.map((line, idx) => (
                  <p key={idx} className="font-body text-burgundy-800/80 text-sm">
                    {line}
                  </p>
                ))}
              </motion.div>
            ))}
          </div>

          {/* Contact Form */}
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-lg shadow-lg"
            >
              <h2 className="font-heading text-3xl font-bold text-burgundy-900 mb-6 text-center">
                Send Us a Message
              </h2>

              {isSubmitted ? (
                <div className="bg-green-50 border border-green-200 text-green-800 p-6 rounded-lg text-center">
                  <h3 className="font-heading text-xl font-bold mb-2">Thank you for reaching out!</h3>
                  <p className="font-body">We&apos;ve received your message and will contact you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block font-body text-sm font-semibold text-burgundy-900 mb-2">
                        Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-burgundy-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-burgundy-900 font-body"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block font-body text-sm font-semibold text-burgundy-900 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-burgundy-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-burgundy-900 font-body"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="phone" className="block font-body text-sm font-semibold text-burgundy-900 mb-2">
                        Phone *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-burgundy-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-burgundy-900 font-body"
                      />
                    </div>
                    <div>
                      <label htmlFor="projectType" className="block font-body text-sm font-semibold text-burgundy-900 mb-2">
                        Project Type *
                      </label>
                      <select
                        id="projectType"
                        name="projectType"
                        required
                        value={formData.projectType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-burgundy-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-burgundy-900 font-body"
                      >
                        <option value="">Select Project Type</option>
                        <option value="residential">Residential</option>
                        <option value="commercial">Commercial</option>
                        <option value="institutional">Institutional</option>
                        <option value="interior">Interior Design</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="location" className="block font-body text-sm font-semibold text-burgundy-900 mb-2">
                        Project Location
                      </label>
                      <input
                        type="text"
                        id="location"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-burgundy-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-burgundy-900 font-body"
                      />
                    </div>
                    <div>
                      <label htmlFor="budget" className="block font-body text-sm font-semibold text-burgundy-900 mb-2">
                        Budget Range
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-burgundy-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-burgundy-900 font-body"
                      >
                        <option value="">Select Budget Range</option>
                        <option value="under-25">Under ₹25 Lakhs</option>
                        <option value="25-50">₹25 - 50 Lakhs</option>
                        <option value="50-100">₹50 Lakhs - 1 Crore</option>
                        <option value="100-500">₹1 - 5 Crores</option>
                        <option value="above-500">Above ₹5 Crores</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block font-body text-sm font-semibold text-burgundy-900 mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-burgundy-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-burgundy-900 font-body resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full px-8 py-4 bg-burgundy-900 text-white font-semibold rounded-lg hover:bg-burgundy-800 transition duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-burgundy-900 mb-4">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-6">
            {[
              {
                question: "How do I start a project with Hauz Khas Urban Designers?",
                answer: "Simply fill out the contact form or call us to schedule an initial consultation. We'll discuss your requirements, timeline, and budget to understand how we can help.",
              },
              {
                question: "Do you offer free consultations?",
                answer: "Yes, we offer a complimentary initial consultation to understand your project needs and explain our process and approach.",
              },
              {
                question: "What areas do you serve?",
                answer: "We primarily serve Delhi NCR including Defence Colony, but also take on projects across India based on scope and requirements.",
              },
              {
                question: "How long does a typical project take?",
                answer: "Project timelines vary based on scope and complexity. A residential project typically takes 8-12 months from design to completion, while larger commercial projects may take 18-24 months.",
              },
              {
                question: "What information should I prepare for the first meeting?",
                answer: "It's helpful to have your site details, approximate budget, timeline expectations, and any reference images or ideas you'd like to share.",
              },
            ].map((faq, index) => (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-light p-6 rounded-lg"
              >
                <h3 className="font-heading text-xl font-bold text-burgundy-900 mb-3">
                  {faq.question}
                </h3>
                <p className="font-body text-burgundy-800/90 leading-relaxed">
                  {faq.answer}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Media CTA */}
      <section className="py-20 bg-burgundy-900 text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4">
              Prefer to Talk?
            </h2>
            <p className="font-body text-xl text-white/90 mb-8">
              Call us directly for immediate assistance
            </p>
            <a
              href="tel:+919836284776"
              className="inline-block font-heading text-3xl md:text-4xl font-bold text-light hover:text-light-hover transition-colors mb-8"
            >
              +91-9836284776
            </a>

            <div className="flex justify-center space-x-6 mt-8">
              <a
                href="https://linkedin.com/company/hauz-khas-urban-designers"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-light transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={32} />
              </a>
              <a
                href="https://instagram.com/hauzkhasurbandesigners"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-light transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={32} />
              </a>
              <a
                href="https://facebook.com/hauzkhasurbandesigners"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-light transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={32} />
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

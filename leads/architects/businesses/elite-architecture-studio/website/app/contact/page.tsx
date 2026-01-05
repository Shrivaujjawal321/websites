"use client";

import { motion } from "framer-motion";
import { PulseBeams } from "@/components/ui/pulse-beams";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { useState } from "react";

const beams = [
  {
    path: "M269 220.5H16.5C10.9772 220.5 6.5 224.977 6.5 230.5V398.5",
    gradientConfig: {
      initial: {
        x1: "0%",
        x2: "0%",
        y1: "80%",
        y2: "100%",
      },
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
      initial: {
        x1: "0%",
        x2: "0%",
        y1: "80%",
        y2: "100%",
      },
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
      initial: {
        x1: "0%",
        x2: "0%",
        y1: "80%",
        y2: "100%",
      },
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
  {
    path: "M493 274V333.226C493 338.749 497.477 343.226 503 343.226H760C765.523 343.226 770 347.703 770 353.226V427",
    gradientConfig: {
      initial: {
        x1: "40%",
        x2: "50%",
        y1: "160%",
        y2: "180%",
      },
      animate: {
        x1: "0%",
        x2: "10%",
        y1: "-40%",
        y2: "-20%",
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
      { cx: 770, cy: 427, r: 6.5 },
      { cx: 493, cy: 274, r: 6 },
    ],
  },
  {
    path: "M380 168V17C380 11.4772 384.477 7 390 7H414",
    gradientConfig: {
      initial: {
        x1: "-40%",
        x2: "-10%",
        y1: "0%",
        y2: "20%",
      },
      animate: {
        x1: ["40%", "0%", "0%"],
        x2: ["10%", "0%", "0%"],
        y1: ["0%", "0%", "180%"],
        y2: ["20%", "20%", "200%"],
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
      { cx: 420.5, cy: 6.5, r: 6 },
      { cx: 380, cy: 168, r: 6 },
    ],
  },
];

const gradientColors = {
  start: "#b87333",
  middle: "#cd7f32",
  end: "#d47e48",
};

const contactInfo = [
  {
    icon: MapPin,
    title: "Office Address",
    details: ["Elite Architecture Studio", "Nehru Place", "Delhi NCR, India"],
  },
  {
    icon: Phone,
    title: "Phone",
    details: [
      { label: "Office", value: "+91-11-96116044", href: "tel:+911196116044" },
      { label: "Mobile", value: "+91-8875293486", href: "tel:+918875293486" },
    ],
  },
  {
    icon: Mail,
    title: "Email",
    details: [
      {
        label: "General",
        value: "contact@elitearchitectu@rediffmail.com",
        href: "mailto:contact@elitearchitectu@rediffmail.com",
      },
      {
        label: "Projects",
        value: "projects@elitearchitecturestudio.com",
        href: "mailto:projects@elitearchitecturestudio.com",
      },
    ],
  },
  {
    icon: Clock,
    title: "Business Hours",
    details: ["Monday - Friday: 10:00 AM - 6:00 PM", "Saturday: 10:00 AM - 2:00 PM", "Sunday: Closed"],
  },
];

const faqs = [
  {
    question: "How do I start a project with Elite Architecture Studio?",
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
      "We primarily serve Delhi NCR including Nehru Place, but also take on projects across India based on scope and requirements.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "Project timelines vary based on scope and complexity. A residential project typically takes 8-12 months from design to completion, while larger commercial projects may take 18-24 months.",
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    projectLocation: "",
    budget: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log(formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section with Pulse Beams */}
      <PulseBeams
        beams={beams}
        gradientColors={gradientColors}
        className="bg-dark-950"
        baseColor="#423e3c"
        accentColor="#6c635e"
      >
        <div className="text-center text-white px-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-fraunces font-bold text-5xl md:text-6xl lg:text-7xl mb-6"
          >
            Let's Start a Conversation
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-dark-200"
          >
            We'd love to hear about your project
          </motion.p>
        </div>
      </PulseBeams>

      {/* Contact Information Cards */}
      <section className="py-24 bg-white dark:bg-dark-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-6 rounded-2xl bg-dark-50 dark:bg-dark-800 border border-dark-200 dark:border-dark-700"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-copper to-bronze flex items-center justify-center mb-4">
                  <info.icon className="text-white" size={28} />
                </div>
                <h3 className="font-fraunces font-bold text-xl text-dark-950 dark:text-white mb-3">
                  {info.title}
                </h3>
                <div className="space-y-2 text-dark-600 dark:text-dark-300">
                  {info.details.map((detail, idx) => (
                    <div key={idx}>
                      {typeof detail === "string" ? (
                        <p>{detail}</p>
                      ) : (
                        <div>
                          <span className="text-copper font-semibold">{detail.label}:</span>{" "}
                          <a
                            href={detail.href}
                            className="hover:text-copper transition-colors break-all"
                          >
                            {detail.value}
                          </a>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-24 bg-dark-50 dark:bg-dark-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-fraunces font-bold text-4xl text-dark-950 dark:text-white mb-6">
                Send Us a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-dark-700 dark:text-dark-200 font-semibold mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-dark-300 dark:border-dark-700 bg-white dark:bg-dark-900 text-dark-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-copper"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-dark-700 dark:text-dark-200 font-semibold mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-dark-300 dark:border-dark-700 bg-white dark:bg-dark-900 text-dark-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-copper"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-dark-700 dark:text-dark-200 font-semibold mb-2">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-dark-300 dark:border-dark-700 bg-white dark:bg-dark-900 text-dark-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-copper"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="projectType" className="block text-dark-700 dark:text-dark-200 font-semibold mb-2">
                      Project Type *
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      required
                      value={formData.projectType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-dark-300 dark:border-dark-700 bg-white dark:bg-dark-900 text-dark-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-copper"
                    >
                      <option value="">Select...</option>
                      <option value="residential">Residential</option>
                      <option value="commercial">Commercial</option>
                      <option value="institutional">Institutional</option>
                      <option value="interior">Interior Design</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="budget" className="block text-dark-700 dark:text-dark-200 font-semibold mb-2">
                      Budget Range
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-dark-300 dark:border-dark-700 bg-white dark:bg-dark-900 text-dark-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-copper"
                    >
                      <option value="">Select...</option>
                      <option value="under-25">Under ₹25 Lakhs</option>
                      <option value="25-50">₹25 - 50 Lakhs</option>
                      <option value="50-100">₹50 Lakhs - 1 Crore</option>
                      <option value="100-500">₹1 - 5 Crores</option>
                      <option value="above-500">Above ₹5 Crores</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="projectLocation" className="block text-dark-700 dark:text-dark-200 font-semibold mb-2">
                    Project Location
                  </label>
                  <input
                    type="text"
                    id="projectLocation"
                    name="projectLocation"
                    value={formData.projectLocation}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-dark-300 dark:border-dark-700 bg-white dark:bg-dark-900 text-dark-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-copper"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-dark-700 dark:text-dark-200 font-semibold mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-dark-300 dark:border-dark-700 bg-white dark:bg-dark-900 text-dark-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-copper resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-gradient-to-r from-copper to-bronze text-white rounded-lg font-semibold text-lg hover:shadow-lg hover:shadow-copper/30 transition-all duration-300 flex items-center justify-center gap-2 group"
                >
                  <Send className="group-hover:translate-x-1 transition-transform" size={20} />
                  Send Message
                </button>
              </form>
            </motion.div>

            {/* Map & CTA */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              {/* Map Placeholder */}
              <div className="rounded-2xl overflow-hidden bg-dark-200 dark:bg-dark-800 aspect-[4/3]">
                <div className="w-full h-full flex items-center justify-center text-dark-500 dark:text-dark-400">
                  <div className="text-center">
                    <MapPin size={48} className="mx-auto mb-4 text-copper" />
                    <p className="font-semibold">Nehru Place, Delhi NCR</p>
                    <p className="text-sm mt-2">Map integration can be added with Google Maps API</p>
                  </div>
                </div>
              </div>

              {/* CTA Box */}
              <div className="p-8 rounded-2xl bg-gradient-to-br from-copper to-bronze text-white">
                <h3 className="font-fraunces font-bold text-3xl mb-4">Prefer to Talk?</h3>
                <p className="text-lg mb-6">Call us directly for immediate assistance</p>
                <a
                  href="tel:+918875293486"
                  className="inline-block px-6 py-3 bg-white text-copper rounded-lg font-semibold hover:shadow-lg transition-all duration-300"
                >
                  +91-8875293486
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white dark:bg-dark-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-fraunces font-bold text-4xl md:text-5xl text-dark-950 dark:text-white mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-6 rounded-2xl bg-dark-50 dark:bg-dark-800 border border-dark-200 dark:border-dark-700"
              >
                <h3 className="font-fraunces font-bold text-xl text-dark-950 dark:text-white mb-3">
                  {faq.question}
                </h3>
                <p className="text-dark-600 dark:text-dark-300 leading-relaxed">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

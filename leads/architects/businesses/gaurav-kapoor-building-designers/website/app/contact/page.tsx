"use client";

import { PulseBeams } from "@/components/ui/pulse-beams";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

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
  {
    path: "M493 274V333.226C493 338.749 497.477 343.226 503 343.226H760C765.523 343.226 770 347.703 770 353.226V427",
    gradientConfig: {
      initial: { x1: "40%", x2: "50%", y1: "160%", y2: "180%" },
      animate: { x1: "0%", x2: "10%", y1: "-40%", y2: "-20%" },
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
      initial: { x1: "-40%", x2: "-10%", y1: "0%", y2: "20%" },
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
  start: "#708090",
  middle: "#36454f",
  end: "#708090",
};

export default function ContactPage() {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Office Address",
      details: ["Gaurav Kapoor Building Designers", "Saket", "Delhi NCR, India"],
    },
    {
      icon: Phone,
      title: "Phone",
      details: ["Office: +91-11-33383173", "Mobile: +91-9961910173"],
    },
    {
      icon: Mail,
      title: "Email",
      details: ["General: contact@gauravkapoorbui@gmail.com", "Projects: projects@gauravkapoorbuildingdesigners.com"],
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: ["Monday - Friday: 10:00 AM - 6:00 PM", "Saturday: 10:00 AM - 2:00 PM", "Sunday: Closed"],
    },
  ];

  const faqs = [
    {
      question: "How do I start a project with Gaurav Kapoor Building Designers?",
      answer: "Simply fill out the contact form or call us to schedule an initial consultation. We'll discuss your requirements, timeline, and budget to understand how we can help.",
    },
    {
      question: "Do you offer free consultations?",
      answer: "Yes, we offer a complimentary initial consultation to understand your project needs and explain our process and approach.",
    },
    {
      question: "What areas do you serve?",
      answer: "We primarily serve Delhi NCR including Saket, but also take on projects across India based on scope and requirements.",
    },
    {
      question: "How long does a typical project take?",
      answer: "Project timelines vary based on scope and complexity. A residential project typically takes 8-12 months from design to completion, while larger commercial projects may take 18-24 months.",
    },
  ];

  return (
    <div className="w-full pt-20">
      {/* Hero Section with Pulse Beams */}
      <PulseBeams
        beams={beams}
        gradientColors={gradientColors}
        className="bg-charcoal-900 h-screen"
        baseColor="#36454f"
        accentColor="#708090"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center px-4"
        >
          <h1 className="font-display text-5xl md:text-7xl text-white mb-6 tracking-wider">
            LET&apos;S START A CONVERSATION
          </h1>
          <p className="font-sans text-xl md:text-2xl text-smoke">
            We&apos;d love to hear about your project
          </p>
        </motion.div>
      </PulseBeams>

      {/* Contact Information */}
      <section className="py-24 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-charcoal-800 p-6 border border-smoke/20"
              >
                <info.icon className="w-10 h-10 text-white mb-4" />
                <h3 className="font-sans text-lg font-semibold text-white mb-3">
                  {info.title}
                </h3>
                <div className="space-y-1">
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="font-sans text-sm text-smoke/80">
                      {detail}
                    </p>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-24 bg-charcoal-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-4xl md:text-5xl text-white mb-4 tracking-wider">
              SEND US A MESSAGE
            </h2>
            <p className="font-sans text-lg text-smoke">
              Fill out the form below and we&apos;ll get back to you within 24 hours
            </p>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block font-sans text-sm font-semibold text-white mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 bg-charcoal border border-smoke/20 text-white font-sans focus:border-smoke focus:outline-none transition-colors"
                  placeholder="Your Name"
                />
              </div>
              <div>
                <label className="block font-sans text-sm font-semibold text-white mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-3 bg-charcoal border border-smoke/20 text-white font-sans focus:border-smoke focus:outline-none transition-colors"
                  placeholder="your.email@example.com"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block font-sans text-sm font-semibold text-white mb-2">
                  Phone *
                </label>
                <input
                  type="tel"
                  required
                  className="w-full px-4 py-3 bg-charcoal border border-smoke/20 text-white font-sans focus:border-smoke focus:outline-none transition-colors"
                  placeholder="+91-"
                />
              </div>
              <div>
                <label className="block font-sans text-sm font-semibold text-white mb-2">
                  Project Type *
                </label>
                <select
                  required
                  className="w-full px-4 py-3 bg-charcoal border border-smoke/20 text-white font-sans focus:border-smoke focus:outline-none transition-colors"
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

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block font-sans text-sm font-semibold text-white mb-2">
                  Project Location
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 bg-charcoal border border-smoke/20 text-white font-sans focus:border-smoke focus:outline-none transition-colors"
                  placeholder="City, State"
                />
              </div>
              <div>
                <label className="block font-sans text-sm font-semibold text-white mb-2">
                  Budget Range
                </label>
                <select className="w-full px-4 py-3 bg-charcoal border border-smoke/20 text-white font-sans focus:border-smoke focus:outline-none transition-colors">
                  <option value="">Select Budget Range</option>
                  <option value="under-25">Under ₹25 Lakhs</option>
                  <option value="25-50">₹25 - 50 Lakhs</option>
                  <option value="50-100">₹50 Lakhs - 1 Crore</option>
                  <option value="1-5">₹1 - 5 Crores</option>
                  <option value="above-5">Above ₹5 Crores</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-sans text-sm font-semibold text-white mb-2">
                Message *
              </label>
              <textarea
                required
                rows={6}
                className="w-full px-4 py-3 bg-charcoal border border-smoke/20 text-white font-sans focus:border-smoke focus:outline-none transition-colors resize-none"
                placeholder="Tell us about your project..."
              />
            </div>

            <div className="text-center">
              <button
                type="submit"
                className="px-10 py-4 bg-white text-charcoal font-sans font-bold rounded-sm hover:bg-smoke hover:text-white transition-all duration-300 text-base uppercase tracking-wider"
              >
                Send Message
              </button>
            </div>
          </motion.form>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-charcoal">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-4xl md:text-5xl text-white mb-4 tracking-wider">
              FREQUENTLY ASKED QUESTIONS
            </h2>
          </motion.div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-charcoal-800 p-6 border border-smoke/20"
              >
                <h3 className="font-sans text-lg font-semibold text-white mb-3">
                  {faq.question}
                </h3>
                <p className="font-sans text-smoke/80 leading-relaxed">
                  {faq.answer}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call CTA */}
      <section className="py-24 bg-charcoal-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-4xl md:text-5xl text-white mb-6 tracking-wider">
              PREFER TO TALK?
            </h2>
            <p className="font-sans text-lg text-smoke mb-8">
              Call us directly for immediate assistance
            </p>
            <a
              href="tel:+919961910173"
              className="inline-block font-display text-3xl md:text-4xl text-white hover:text-smoke transition-colors duration-300"
            >
              +91-9961910173
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

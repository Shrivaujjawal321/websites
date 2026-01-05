"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { PulseBeams } from "@/components/ui/pulse-beams";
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
];

const gradientColors = {
  start: "#de3163",
  middle: "#c41e3a",
  end: "#fdf5f7",
};

export default function Contact() {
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
    // Form submission logic would go here
    console.log("Form submitted:", formData);
    alert("Thank you for reaching out! We'll contact you within 24 hours.");
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section with Pulse Beams */}
      <PulseBeams
        beams={beams}
        gradientColors={gradientColors}
        className="bg-gradient-to-b from-cerise-950 to-cherry-900"
        baseColor="#4c0817"
        accentColor="#c41e3a"
      >
        <div className="text-center max-w-3xl mx-auto px-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold font-heading text-white mb-6"
          >
            Let's Start a Conversation
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-cerise-100 font-body"
          >
            We'd love to hear about your project
          </motion.p>
        </div>
      </PulseBeams>

      {/* Contact Information & Form */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold font-heading text-cherry-700 mb-8">
                Get in Touch
              </h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-cerise-100 p-3 rounded-lg">
                    <MapPin className="w-6 h-6 text-cerise-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg font-heading text-cherry-700 mb-1">
                      Office Address
                    </h3>
                    <p className="text-gray-600 font-body">
                      Innovative Building Designers<br />
                      Paschim Vihar<br />
                      Delhi NCR, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-cerise-100 p-3 rounded-lg">
                    <Phone className="w-6 h-6 text-cerise-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg font-heading text-cherry-700 mb-1">
                      Phone
                    </h3>
                    <p className="text-gray-600 font-body">
                      Office: <a href="tel:+911161233331" className="hover:text-cerise-600">+91-11-61233331</a><br />
                      Mobile: <a href="tel:+918825879158" className="hover:text-cerise-600">+91-8825879158</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-cerise-100 p-3 rounded-lg">
                    <Mail className="w-6 h-6 text-cerise-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg font-heading text-cherry-700 mb-1">
                      Email
                    </h3>
                    <p className="text-gray-600 font-body">
                      <a href="mailto:contact@innovativebuild@rediffmail.com" className="hover:text-cerise-600">
                        contact@innovativebuild@rediffmail.com
                      </a><br />
                      <a href="mailto:projects@innovativebuildingdesigners.com" className="hover:text-cerise-600">
                        projects@innovativebuildingdesigners.com
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-cerise-100 p-3 rounded-lg">
                    <Clock className="w-6 h-6 text-cerise-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg font-heading text-cherry-700 mb-1">
                      Business Hours
                    </h3>
                    <p className="text-gray-600 font-body">
                      Monday - Friday: 10:00 AM - 6:00 PM<br />
                      Saturday: 10:00 AM - 2:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 bg-gradient-to-br from-cerise-50 to-cherry-50 p-6 rounded-xl border border-cerise-200">
                <h3 className="font-semibold text-lg font-heading text-cherry-700 mb-2">
                  Free Consultation Available
                </h3>
                <p className="text-gray-700 font-body">
                  We offer a complimentary initial consultation to understand your project needs and explain our process and approach.
                </p>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-cerise-50 p-8 rounded-2xl border border-cerise-100"
            >
              <h2 className="text-3xl font-bold font-heading text-cherry-700 mb-6">
                Send us a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold font-body text-gray-700 mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-cerise-200 focus:border-cerise-600 focus:ring-2 focus:ring-cerise-200 outline-none transition-all font-body"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold font-body text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-cerise-200 focus:border-cerise-600 focus:ring-2 focus:ring-cerise-200 outline-none transition-all font-body"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold font-body text-gray-700 mb-2">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-cerise-200 focus:border-cerise-600 focus:ring-2 focus:ring-cerise-200 outline-none transition-all font-body"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="projectType" className="block text-sm font-semibold font-body text-gray-700 mb-2">
                      Project Type *
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      required
                      value={formData.projectType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-cerise-200 focus:border-cerise-600 focus:ring-2 focus:ring-cerise-200 outline-none transition-all font-body"
                    >
                      <option value="">Select...</option>
                      <option value="Residential">Residential</option>
                      <option value="Commercial">Commercial</option>
                      <option value="Institutional">Institutional</option>
                      <option value="Interior Design">Interior Design</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="budget" className="block text-sm font-semibold font-body text-gray-700 mb-2">
                      Budget Range
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-cerise-200 focus:border-cerise-600 focus:ring-2 focus:ring-cerise-200 outline-none transition-all font-body"
                    >
                      <option value="">Select...</option>
                      <option value="Under ₹25 Lakhs">Under ₹25 Lakhs</option>
                      <option value="₹25 - 50 Lakhs">₹25 - 50 Lakhs</option>
                      <option value="₹50 Lakhs - 1 Crore">₹50 Lakhs - 1 Crore</option>
                      <option value="₹1 - 5 Crores">₹1 - 5 Crores</option>
                      <option value="Above ₹5 Crores">Above ₹5 Crores</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="location" className="block text-sm font-semibold font-body text-gray-700 mb-2">
                    Project Location
                  </label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-cerise-200 focus:border-cerise-600 focus:ring-2 focus:ring-cerise-200 outline-none transition-all font-body"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold font-body text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg border border-cerise-200 focus:border-cerise-600 focus:ring-2 focus:ring-cerise-200 outline-none transition-all font-body resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-cerise-600 text-white px-6 py-4 rounded-lg font-semibold font-body hover:bg-cherry-700 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                >
                  Send Message
                  <Send size={20} />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-cerise-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold font-heading text-cherry-700 mb-12 text-center">
              Frequently Asked Questions
            </h2>
            <div className="space-y-6">
              {[
                {
                  question: "How do I start a project with Innovative Building Designers?",
                  answer: "Simply fill out the contact form or call us to schedule an initial consultation. We'll discuss your requirements, timeline, and budget to understand how we can help.",
                },
                {
                  question: "Do you offer free consultations?",
                  answer: "Yes, we offer a complimentary initial consultation to understand your project needs and explain our process and approach.",
                },
                {
                  question: "What areas do you serve?",
                  answer: "We primarily serve Delhi NCR including Paschim Vihar, but also take on projects across India based on scope and requirements.",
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
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white p-6 rounded-xl shadow-md border border-cerise-100"
                >
                  <h3 className="text-lg font-semibold font-heading text-cherry-700 mb-3">
                    {faq.question}
                  </h3>
                  <p className="text-gray-600 font-body">{faq.answer}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

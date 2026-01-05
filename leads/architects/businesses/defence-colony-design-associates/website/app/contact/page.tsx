"use client";

import { useState } from "react";
import { PulseBeams } from "@/components/ui/pulse-beams";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";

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
  start: "#8e8e8e",
  middle: "#3d3d3d",
  end: "#f7f7f7",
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

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setShowSuccess(true);
    setFormData({
      name: "",
      email: "",
      phone: "",
      projectType: "",
      location: "",
      budget: "",
      message: "",
    });

    setTimeout(() => setShowSuccess(false), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const faqs = [
    {
      question: "How do I start a project with Defence Colony Design Associates?",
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
        "We primarily serve Delhi NCR including Model Town, but also take on projects across India based on scope and requirements.",
    },
    {
      question: "How long does a typical project take?",
      answer:
        "Project timelines vary based on scope and complexity. A residential project typically takes 8-12 months from design to completion, while larger commercial projects may take 18-24 months.",
    },
  ];

  return (
    <>
      {/* Hero Section with Pulse Beams */}
      <section className="relative">
        <PulseBeams
          beams={beams}
          gradientColors={gradientColors}
          className="bg-graphite-900 min-h-screen"
          baseColor="#3d3d3d"
          accentColor="#8e8e8e"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-ash-light mb-6">
              Let's Start a Conversation
            </h1>
            <p className="font-body text-xl text-ash-medium">We'd love to hear about your project</p>
          </div>
        </PulseBeams>
      </section>

      {/* Contact Information */}
      <section className="py-20 bg-ash-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 border-l-4 border-graphite">
              <MapPin className="w-10 h-10 text-graphite mb-4" />
              <h3 className="font-heading text-lg font-bold text-graphite mb-3">Office Address</h3>
              <p className="font-body text-ash-dark">
                Model Town
                <br />
                Delhi NCR, India
              </p>
            </div>

            <div className="bg-white p-8 border-l-4 border-graphite">
              <Phone className="w-10 h-10 text-graphite mb-4" />
              <h3 className="font-heading text-lg font-bold text-graphite mb-3">Phone</h3>
              <p className="font-body text-ash-dark">
                Office: <a href="tel:+911188474849" className="hover:text-graphite">+91-11-88474849</a>
                <br />
                Mobile: <a href="tel:+918826024401" className="hover:text-graphite">+91-8826024401</a>
              </p>
            </div>

            <div className="bg-white p-8 border-l-4 border-graphite">
              <Mail className="w-10 h-10 text-graphite mb-4" />
              <h3 className="font-heading text-lg font-bold text-graphite mb-3">Email</h3>
              <p className="font-body text-ash-dark break-all">
                <a href="mailto:contact@defencecolonyde@outlook.com" className="hover:text-graphite">
                  contact@defencecolonyde@outlook.com
                </a>
              </p>
            </div>

            <div className="bg-white p-8 border-l-4 border-graphite">
              <Clock className="w-10 h-10 text-graphite mb-4" />
              <h3 className="font-heading text-lg font-bold text-graphite mb-3">Business Hours</h3>
              <p className="font-body text-ash-dark">
                Mon - Fri: 10:00 AM - 6:00 PM
                <br />
                Sat: 10:00 AM - 2:00 PM
                <br />
                Sun: Closed
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-graphite mb-4">Send Us a Message</h2>
            <p className="font-body text-lg text-ash-dark">Fill out the form below and we'll get back to you within 24 hours</p>
          </div>

          {showSuccess && (
            <div className="mb-8 p-4 bg-green-50 border-l-4 border-green-500 text-green-800">
              <p className="font-body">
                Thank you for reaching out! We've received your message and will contact you within 24 hours.
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block font-body text-sm font-medium text-graphite mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 font-body border border-graphite-300 focus:border-graphite focus:outline-none focus:ring-1 focus:ring-graphite"
                />
              </div>

              <div>
                <label htmlFor="email" className="block font-body text-sm font-medium text-graphite mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 font-body border border-graphite-300 focus:border-graphite focus:outline-none focus:ring-1 focus:ring-graphite"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="phone" className="block font-body text-sm font-medium text-graphite mb-2">
                  Phone *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 font-body border border-graphite-300 focus:border-graphite focus:outline-none focus:ring-1 focus:ring-graphite"
                />
              </div>

              <div>
                <label htmlFor="projectType" className="block font-body text-sm font-medium text-graphite mb-2">
                  Project Type *
                </label>
                <select
                  id="projectType"
                  name="projectType"
                  required
                  value={formData.projectType}
                  onChange={handleChange}
                  className="w-full px-4 py-3 font-body border border-graphite-300 focus:border-graphite focus:outline-none focus:ring-1 focus:ring-graphite"
                >
                  <option value="">Select a type</option>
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
                <label htmlFor="location" className="block font-body text-sm font-medium text-graphite mb-2">
                  Project Location
                </label>
                <input
                  type="text"
                  id="location"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  className="w-full px-4 py-3 font-body border border-graphite-300 focus:border-graphite focus:outline-none focus:ring-1 focus:ring-graphite"
                />
              </div>

              <div>
                <label htmlFor="budget" className="block font-body text-sm font-medium text-graphite mb-2">
                  Budget Range
                </label>
                <select
                  id="budget"
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  className="w-full px-4 py-3 font-body border border-graphite-300 focus:border-graphite focus:outline-none focus:ring-1 focus:ring-graphite"
                >
                  <option value="">Select a range</option>
                  <option value="under-25">Under ₹25 Lakhs</option>
                  <option value="25-50">₹25 - 50 Lakhs</option>
                  <option value="50-100">₹50 Lakhs - 1 Crore</option>
                  <option value="100-500">₹1 - 5 Crores</option>
                  <option value="above-500">Above ₹5 Crores</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block font-body text-sm font-medium text-graphite mb-2">
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={6}
                value={formData.message}
                onChange={handleChange}
                className="w-full px-4 py-3 font-body border border-graphite-300 focus:border-graphite focus:outline-none focus:ring-1 focus:ring-graphite"
              />
            </div>

            <div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full md:w-auto px-10 py-4 bg-graphite text-ash-light font-heading font-semibold rounded-none hover:bg-graphite-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
                <Send className="w-5 h-5" />
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-graphite-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-graphite mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white p-6 border-l-4 border-graphite">
                <h3 className="font-heading text-lg font-bold text-graphite mb-3">{faq.question}</h3>
                <p className="font-body text-ash-dark leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-graphite text-ash-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">Prefer to Talk?</h2>
          <p className="font-body text-lg text-ash-medium mb-8">Call us directly for immediate assistance</p>
          <a
            href="tel:+918826024401"
            className="inline-block font-heading text-4xl md:text-5xl font-bold text-ash-light hover:text-white transition-colors"
          >
            +91-8826024401
          </a>
        </div>
      </section>
    </>
  );
}

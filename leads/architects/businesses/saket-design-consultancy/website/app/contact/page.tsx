"use client";

import { motion } from "framer-motion";
import { PulseBeams } from "@/components/ui/pulse-beams";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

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
      { cx: 269, cy: 220.5, r: 6 }
    ]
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
      { cx: 568, cy: 200, r: 6 }
    ]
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
      { cx: 425.5, cy: 274, r: 6 }
    ]
  },
];

const gradientColors = {
  start: "#C9A961",
  middle: "#E6D5A8",
  end: "#F5F1E8"
};

export default function Contact() {
  return (
    <main className="min-h-screen pt-20">
      {/* Hero Section with Pulse Beams */}
      <PulseBeams
        beams={beams}
        gradientColors={gradientColors}
        className="bg-raisin-black h-[60vh] min-h-[500px]"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h1 className="text-5xl md:text-6xl font-lora font-bold text-cream mb-6">
            Let's Start a Conversation
          </h1>
          <p className="text-xl text-gold font-barlow">
            We'd love to hear about your project
          </p>
        </motion.div>
      </PulseBeams>

      {/* Contact Information & Form */}
      <section className="py-24 bg-raisin-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-lora font-bold text-cream mb-8">
                Get in Touch
              </h2>

              <div className="space-y-6">
                {/* Office Address */}
                <div className="flex items-start space-x-4">
                  <div className="bg-raisin-black border border-raisin-light/20 p-3 rounded-lg">
                    <MapPin className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <h3 className="text-lg font-lora font-semibold text-cream mb-1">
                      Office Address
                    </h3>
                    <p className="text-cream/70 font-barlow">
                      Saket Design Consultancy<br />
                      South Extension<br />
                      Delhi NCR, India
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start space-x-4">
                  <div className="bg-raisin-black border border-raisin-light/20 p-3 rounded-lg">
                    <Phone className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <h3 className="text-lg font-lora font-semibold text-cream mb-1">
                      Phone
                    </h3>
                    <p className="text-cream/70 font-barlow">
                      Office: <a href="tel:+911163727239" className="hover:text-gold transition-colors">+91-11-63727239</a><br />
                      Mobile: <a href="tel:+918884470985" className="hover:text-gold transition-colors">+91-8884470985</a>
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start space-x-4">
                  <div className="bg-raisin-black border border-raisin-light/20 p-3 rounded-lg">
                    <Mail className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <h3 className="text-lg font-lora font-semibold text-cream mb-1">
                      Email
                    </h3>
                    <p className="text-cream/70 font-barlow">
                      General: <a href="mailto:contact@saketdesigncons@yahoo.com" className="hover:text-gold transition-colors break-all">contact@saketdesigncons@yahoo.com</a><br />
                      Projects: <a href="mailto:projects@saketdesignconsultancy.com" className="hover:text-gold transition-colors">projects@saketdesignconsultancy.com</a>
                    </p>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="flex items-start space-x-4">
                  <div className="bg-raisin-black border border-raisin-light/20 p-3 rounded-lg">
                    <Clock className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <h3 className="text-lg font-lora font-semibold text-cream mb-1">
                      Business Hours
                    </h3>
                    <p className="text-cream/70 font-barlow">
                      Monday - Friday: 10:00 AM - 6:00 PM<br />
                      Saturday: 10:00 AM - 2:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-raisin-black border border-raisin-light/20 p-8 rounded-lg"
            >
              <h2 className="text-3xl font-lora font-bold text-cream mb-6">
                Send us a Message
              </h2>

              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-cream font-barlow mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="w-full bg-raisin-dark border border-raisin-light/20 rounded-md px-4 py-3 text-cream font-barlow focus:outline-none focus:border-gold transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-cream font-barlow mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full bg-raisin-dark border border-raisin-light/20 rounded-md px-4 py-3 text-cream font-barlow focus:outline-none focus:border-gold transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="phone" className="block text-cream font-barlow mb-2">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    className="w-full bg-raisin-dark border border-raisin-light/20 rounded-md px-4 py-3 text-cream font-barlow focus:outline-none focus:border-gold transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="project-type" className="block text-cream font-barlow mb-2">
                      Project Type *
                    </label>
                    <select
                      id="project-type"
                      name="project-type"
                      required
                      className="w-full bg-raisin-dark border border-raisin-light/20 rounded-md px-4 py-3 text-cream font-barlow focus:outline-none focus:border-gold transition-colors"
                    >
                      <option value="">Select type</option>
                      <option value="residential">Residential</option>
                      <option value="commercial">Commercial</option>
                      <option value="institutional">Institutional</option>
                      <option value="interior">Interior Design</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="budget" className="block text-cream font-barlow mb-2">
                      Budget Range
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      className="w-full bg-raisin-dark border border-raisin-light/20 rounded-md px-4 py-3 text-cream font-barlow focus:outline-none focus:border-gold transition-colors"
                    >
                      <option value="">Select range</option>
                      <option value="under-25">Under ₹25 Lakhs</option>
                      <option value="25-50">₹25 - 50 Lakhs</option>
                      <option value="50-100">₹50 Lakhs - 1 Crore</option>
                      <option value="100-500">₹1 - 5 Crores</option>
                      <option value="above-500">Above ₹5 Crores</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="location" className="block text-cream font-barlow mb-2">
                    Project Location
                  </label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    className="w-full bg-raisin-dark border border-raisin-light/20 rounded-md px-4 py-3 text-cream font-barlow focus:outline-none focus:border-gold transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-cream font-barlow mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    className="w-full bg-raisin-dark border border-raisin-light/20 rounded-md px-4 py-3 text-cream font-barlow focus:outline-none focus:border-gold transition-colors resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gold text-raisin-dark px-8 py-4 rounded-md font-barlow font-semibold text-lg hover:bg-gold-light transition-all duration-300"
                >
                  Send Message
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-raisin-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-lora font-bold text-cream mb-4">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="space-y-6">
            {[
              {
                question: "How do I start a project with Saket Design Consultancy?",
                answer: "Simply fill out the contact form or call us to schedule an initial consultation. We'll discuss your requirements, timeline, and budget to understand how we can help.",
              },
              {
                question: "Do you offer free consultations?",
                answer: "Yes, we offer a complimentary initial consultation to understand your project needs and explain our process and approach.",
              },
              {
                question: "What areas do you serve?",
                answer: "We primarily serve Delhi NCR including South Extension, but also take on projects across India based on scope and requirements.",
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
                className="bg-raisin-dark border border-raisin-light/20 p-6 rounded-lg"
              >
                <h3 className="text-xl font-lora font-semibold text-gold mb-3">
                  {faq.question}
                </h3>
                <p className="text-cream/70 font-barlow">
                  {faq.answer}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-raisin-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-lora font-bold text-cream mb-6">
              Prefer to Talk?
            </h2>
            <p className="text-xl text-cream/70 font-barlow mb-8">
              Call us directly for immediate assistance
            </p>
            <a
              href="tel:+918884470985"
              className="bg-gold text-raisin-dark px-10 py-5 rounded-md font-barlow font-semibold text-2xl hover:bg-gold-light transition-all duration-300 inline-block"
            >
              +91-8884470985
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

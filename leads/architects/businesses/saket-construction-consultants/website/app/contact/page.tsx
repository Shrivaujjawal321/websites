"use client";

import { motion } from "framer-motion";
import { PulseBeams } from "@/components/ui/pulse-beams";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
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
  start: "#3AA8C1",
  middle: "#267A8D",
  end: "#6DC4D6",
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
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section with Pulse Beams */}
      <section className="relative">
        <PulseBeams
          beams={beams}
          gradientColors={gradientColors}
          className="bg-neutral-950 h-[50vh]"
          baseColor="#1A242C"
          accentColor="#3AA8C1"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto px-4"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Let's Start a Conversation
            </h1>
            <p className="text-xl md:text-2xl text-moonstone-light">
              We'd love to hear about your project
            </p>
          </motion.div>
        </PulseBeams>
      </section>

      {/* Contact Form & Info Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-neutral-50 p-8 rounded-2xl"
            >
              <h2 className="text-3xl font-bold text-neutral-900 mb-6">Send us a Message</h2>

              {submitted ? (
                <div className="bg-moonstone-primary/10 border border-moonstone-primary p-6 rounded-lg text-center">
                  <div className="text-moonstone-primary text-5xl mb-4">✓</div>
                  <p className="text-xl font-semibold text-neutral-900 mb-2">
                    Thank you for reaching out!
                  </p>
                  <p className="text-neutral-700">
                    We've received your message and will contact you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-neutral-700 mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-moonstone-primary"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-neutral-700 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-moonstone-primary"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-neutral-700 mb-2">
                        Phone *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-moonstone-primary"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-neutral-700 mb-2">
                        Project Type *
                      </label>
                      <select
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-moonstone-primary"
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
                      <label className="block text-sm font-semibold text-neutral-700 mb-2">
                        Budget Range
                      </label>
                      <select
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-moonstone-primary"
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
                    <label className="block text-sm font-semibold text-neutral-700 mb-2">
                      Project Location
                    </label>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-moonstone-primary"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-neutral-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-moonstone-primary resize-none"
                    />
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full px-8 py-4 bg-moonstone-primary hover:bg-moonstone-dark text-white rounded-full font-semibold text-lg transition duration-200 flex items-center justify-center gap-2"
                  >
                    Send Message
                    <Send size={20} />
                  </motion.button>
                </form>
              )}
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl font-bold text-neutral-900 mb-6">Get in Touch</h2>
                <p className="text-lg text-neutral-700 mb-8">
                  Our team is here to help you bring your architectural vision to life. Reach
                  out to us for a free consultation.
                </p>
              </div>

              <div className="space-y-6">
                <ContactInfoCard
                  icon={<MapPin className="w-6 h-6 text-moonstone-primary" />}
                  title="Office Address"
                  content={["Malviya Nagar", "Delhi NCR, India"]}
                />

                <ContactInfoCard
                  icon={<Phone className="w-6 h-6 text-moonstone-primary" />}
                  title="Phone"
                  content={[
                    <a
                      key="office"
                      href="tel:+911182097553"
                      className="hover:text-moonstone-primary"
                    >
                      Office: +91-11-82097553
                    </a>,
                    <a
                      key="mobile"
                      href="tel:+918893042958"
                      className="hover:text-moonstone-primary"
                    >
                      Mobile: +91-8893042958
                    </a>,
                  ]}
                />

                <ContactInfoCard
                  icon={<Mail className="w-6 h-6 text-moonstone-primary" />}
                  title="Email"
                  content={[
                    <a
                      key="email"
                      href="mailto:contact@saketconstructi@outlook.com"
                      className="hover:text-moonstone-primary break-all"
                    >
                      contact@saketconstructi@outlook.com
                    </a>,
                  ]}
                />

                <ContactInfoCard
                  icon={<Clock className="w-6 h-6 text-moonstone-primary" />}
                  title="Business Hours"
                  content={[
                    "Monday - Friday: 10:00 AM - 6:00 PM",
                    "Saturday: 10:00 AM - 2:00 PM",
                    "Sunday: Closed",
                  ]}
                />
              </div>

              <div className="bg-gradient-moonstone p-8 rounded-2xl text-white">
                <h3 className="text-2xl font-bold mb-4">Prefer to Talk?</h3>
                <p className="text-moonstone-light mb-4">Call us directly for immediate assistance</p>
                <a
                  href="tel:+918893042958"
                  className="text-3xl font-bold hover:text-moonstone-pale transition-colors"
                >
                  +91-8893042958
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-neutral-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-neutral-900 text-center mb-12"
          >
            Frequently Asked Questions
          </motion.h2>

          <div className="space-y-6">
            <FAQItem
              question="How do I start a project with Saket Construction Consultants?"
              answer="Simply fill out the contact form or call us to schedule an initial consultation. We'll discuss your requirements, timeline, and budget to understand how we can help."
            />
            <FAQItem
              question="Do you offer free consultations?"
              answer="Yes, we offer a complimentary initial consultation to understand your project needs and explain our process and approach."
            />
            <FAQItem
              question="What areas do you serve?"
              answer="We primarily serve Delhi NCR including Malviya Nagar, but also take on projects across India based on scope and requirements."
            />
            <FAQItem
              question="How long does a typical project take?"
              answer="Project timelines vary based on scope and complexity. A residential project typically takes 8-12 months from design to completion, while larger commercial projects may take 18-24 months."
            />
            <FAQItem
              question="What information should I prepare for the first meeting?"
              answer="It's helpful to have your site details, approximate budget, timeline expectations, and any reference images or ideas you'd like to share."
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function ContactInfoCard({
  icon,
  title,
  content,
}: {
  icon: React.ReactNode;
  title: string;
  content: (string | React.ReactNode)[];
}) {
  return (
    <div className="bg-neutral-50 p-6 rounded-xl">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">{icon}</div>
        <div>
          <h3 className="font-bold text-lg text-neutral-900 mb-2">{title}</h3>
          <div className="space-y-1 text-neutral-700">
            {content.map((item, index) => (
              <div key={index}>{item}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white p-6 rounded-xl"
    >
      <h3 className="font-bold text-lg text-neutral-900 mb-2">{question}</h3>
      <p className="text-neutral-700">{answer}</p>
    </motion.div>
  );
}

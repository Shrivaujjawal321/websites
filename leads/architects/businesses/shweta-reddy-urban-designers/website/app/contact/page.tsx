"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { PulseBeams } from "@/components/ui/pulse-beams";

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
      { cx: 269, cy: 220.5, r: 6 }
    ]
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
      { cx: 568, cy: 200, r: 6 }
    ]
  },
];

const gradientColors = {
  start: "#CB6D51",
  middle: "#E09B84",
  end: "#9A4E38"
};

export default function Contact() {
  return (
    <main className="min-h-screen pt-20">
      {/* Hero Section with Pulse Beams */}
      <section className="relative">
        <PulseBeams
          beams={beams}
          gradientColors={gradientColors}
          className="bg-gradient-to-br from-copper-50 to-white h-[60vh]"
          baseColor="#9A4E38"
          accentColor="#CB6D51"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto px-4"
          >
            <h1 className="text-5xl md:text-7xl font-heading font-bold text-copper-900 mb-6">
              Get In Touch
            </h1>
            <p className="text-xl md:text-2xl text-gray-700">
              Let's discuss how we can bring your architectural vision to life
            </p>
          </motion.div>
        </PulseBeams>
      </section>

      {/* Contact Form and Info */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow-xl"
            >
              <h2 className="text-3xl font-heading font-bold text-copper-900 mb-6">
                Send Us a Message
              </h2>
              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-copper-600 focus:border-transparent outline-none transition"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-copper-600 focus:border-transparent outline-none transition"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-copper-600 focus:border-transparent outline-none transition"
                    placeholder="+91 98765 43210"
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-copper-600 focus:border-transparent outline-none transition"
                    placeholder="Project Inquiry"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-copper-600 focus:border-transparent outline-none transition resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-copper-600 text-white px-8 py-4 rounded-full hover:bg-copper-700 transition-all hover:shadow-xl hover:scale-105 flex items-center justify-center gap-2 text-lg font-semibold"
                >
                  Send Message
                  <Send size={20} />
                </button>
              </form>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl font-heading font-bold text-copper-900 mb-6">
                  Contact Information
                </h2>
                <p className="text-lg text-gray-700 mb-8">
                  Have a question or want to discuss a project? We're here to help. Reach out to us through any of the following channels.
                </p>
              </div>

              <div className="space-y-6">
                <ContactInfo
                  icon={<MapPin className="w-6 h-6" />}
                  title="Office Address"
                  content="Rajouri Garden, New Delhi, India"
                />
                <ContactInfo
                  icon={<Phone className="w-6 h-6" />}
                  title="Phone Number"
                  content="+91 99999 99999"
                  link="tel:+919999999999"
                />
                <ContactInfo
                  icon={<Mail className="w-6 h-6" />}
                  title="Email Address"
                  content="info@shwetareddy.com"
                  link="mailto:info@shwetareddy.com"
                />
                <ContactInfo
                  icon={<Clock className="w-6 h-6" />}
                  title="Business Hours"
                  content="Monday - Friday: 9:00 AM - 6:00 PM"
                />
              </div>

              {/* Map Placeholder */}
              <div className="mt-8 bg-gray-200 h-64 rounded-2xl overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14007.834405156775!2d77.11223!3d28.64129!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d03ddd6c6c5d1%3A0x84fc8de6b1bd8d8b!2sRajouri%20Garden%2C%20New%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-heading font-bold text-copper-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Quick answers to common questions
            </p>
          </div>

          <div className="space-y-6">
            <FAQItem
              question="What services do you offer?"
              answer="We specialize in landscape architecture, urban planning, commercial spaces, and educational facilities. Our comprehensive services cover everything from initial concept to final implementation."
            />
            <FAQItem
              question="How long does a typical project take?"
              answer="Project timelines vary depending on scope and complexity. Residential projects typically take 3-6 months, while larger commercial or urban planning projects can take 12-24 months."
            />
            <FAQItem
              question="Do you work on projects outside Delhi?"
              answer="Yes, we undertake projects across India and have successfully completed projects in major cities including Mumbai, Bangalore, Pune, and more."
            />
            <FAQItem
              question="What is your design approach?"
              answer="We believe in sustainable design that respects environment and culture. Our approach combines traditional wisdom with modern innovation to create timeless spaces."
            />
          </div>
        </div>
      </section>
    </main>
  );
}

function ContactInfo({ icon, title, content, link }: { icon: React.ReactNode; title: string; content: string; link?: string }) {
  const ContentWrapper = link ? "a" : "div";
  const props = link ? { href: link, className: "hover:text-copper-600 transition-colors" } : {};

  return (
    <div className="flex gap-4">
      <div className="text-copper-600 mt-1 flex-shrink-0">{icon}</div>
      <div>
        <h3 className="font-heading font-semibold text-copper-900 mb-1">{title}</h3>
        <ContentWrapper {...props}>
          <p className="text-gray-700">{content}</p>
        </ContentWrapper>
      </div>
    </div>
  );
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="bg-white p-6 rounded-xl shadow-md"
    >
      <h3 className="text-lg font-heading font-bold text-copper-900 mb-2">{question}</h3>
      <p className="text-gray-700">{answer}</p>
    </motion.div>
  );
}

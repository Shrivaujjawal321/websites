"use client";

import { motion } from "framer-motion";
import { PulseBeams } from "@/components/ui/pulse-beams";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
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
  start: "#967969",
  middle: "#c3aa9a",
  end: "#f9f6f3"
};

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Add form submission logic here
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="pt-20">
      {/* Hero Section with Pulse Beams */}
      <PulseBeams
        beams={beams}
        gradientColors={gradientColors}
        className="bg-espresso h-[60vh]"
        baseColor="#967969"
        accentColor="#654e43"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center px-4"
        >
          <h1 className="font-heading text-5xl md:text-6xl font-bold text-cream mb-6">
            Contact Us
          </h1>
          <p className="font-body text-xl text-cream-dark max-w-3xl mx-auto leading-relaxed">
            We&apos;d love to hear about your project. Get in touch with us today.
          </p>
        </motion.div>
      </PulseBeams>

      {/* Contact Section */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-heading text-4xl font-bold text-espresso mb-8">Get in Touch</h2>

              <div className="space-y-6">
                <ContactInfo
                  icon={MapPin}
                  title="Address"
                  content={["Connaught Place", "Delhi NCR, India"]}
                />
                <ContactInfo
                  icon={Phone}
                  title="Phone"
                  content={["+91-11-69133122", "+91-9989895631"]}
                />
                <ContactInfo
                  icon={Mail}
                  title="Email"
                  content={["info@innovativespace.com"]}
                />
                <ContactInfo
                  icon={Clock}
                  title="Hours"
                  content={["Mon-Fri: 10AM - 6PM", "Sat: 10AM - 2PM"]}
                />
              </div>

              <div className="mt-12 p-8 bg-mocha-50 rounded-2xl">
                <h3 className="font-heading text-2xl font-bold text-espresso mb-4">
                  Why Choose Us?
                </h3>
                <ul className="space-y-3 font-body text-espresso-light">
                  <li className="flex items-start gap-2">
                    <span className="text-mocha mt-1">✓</span>
                    <span>9 years of architectural excellence</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-mocha mt-1">✓</span>
                    <span>57+ successfully completed projects</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-mocha mt-1">✓</span>
                    <span>Expert team of 3 professionals</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-mocha mt-1">✓</span>
                    <span>Innovative solutions for modern challenges</span>
                  </li>
                </ul>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block font-body font-medium text-espresso mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-mocha-200 focus:border-mocha focus:ring-2 focus:ring-mocha-100 outline-none transition-all font-body"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block font-body font-medium text-espresso mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-mocha-200 focus:border-mocha focus:ring-2 focus:ring-mocha-100 outline-none transition-all font-body"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block font-body font-medium text-espresso mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-mocha-200 focus:border-mocha focus:ring-2 focus:ring-mocha-100 outline-none transition-all font-body"
                    placeholder="+91-XXXXXXXXXX"
                  />
                </div>

                <div>
                  <label htmlFor="projectType" className="block font-body font-medium text-espresso mb-2">
                    Project Type *
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    required
                    value={formData.projectType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-mocha-200 focus:border-mocha focus:ring-2 focus:ring-mocha-100 outline-none transition-all font-body bg-white"
                  >
                    <option value="">Select Project Type</option>
                    <option value="residential">Residential</option>
                    <option value="commercial">Commercial</option>
                    <option value="healthcare">Healthcare</option>
                    <option value="urban-planning">Urban Planning</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block font-body font-medium text-espresso mb-2">
                    Your Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-mocha-200 focus:border-mocha focus:ring-2 focus:ring-mocha-100 outline-none transition-all font-body resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-espresso text-cream px-8 py-4 rounded-lg hover:bg-espresso-light transition-colors font-body font-medium text-lg"
                >
                  Send Message
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}

function ContactInfo({ icon: Icon, title, content }: { icon: any; title: string; content: string[] }) {
  return (
    <div className="flex items-start gap-4">
      <div className="bg-mocha-100 p-3 rounded-lg">
        <Icon className="w-6 h-6 text-mocha" />
      </div>
      <div>
        <h3 className="font-heading text-xl font-bold text-espresso mb-2">{title}</h3>
        {content.map((line, idx) => (
          <p key={idx} className="font-body text-espresso-light">
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}

"use client";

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
      { cx: 425.5, cy: 274, r: 6 }
    ]
  },
];

const gradientColors = {
  start: "#353935",
  middle: "#4a4e4a",
  end: "#353935"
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
    console.log("Form submitted:", formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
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
          className="bg-onyx h-screen"
          baseColor="#353935"
          accentColor="#4a4e4a"
        >
          <div className="max-w-4xl mx-auto text-center px-4">
            <h1 className="text-5xl md:text-7xl font-heading font-bold text-white mb-6">
              Let's Start a Conversation
            </h1>
            <p className="text-xl md:text-2xl text-white/80 font-body mb-8">
              We'd love to hear about your project
            </p>
            <a
              href="#contact-form"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-onyx rounded-lg font-body font-semibold hover:bg-light-gray transition-all duration-300 shadow-lg"
            >
              Get in Touch
              <Send size={20} />
            </a>
          </div>
        </PulseBeams>
      </section>

      {/* Contact Information Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-8 bg-light rounded-xl">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-onyx rounded-full mb-6">
                <MapPin className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-heading font-bold text-onyx mb-3">
                Visit Us
              </h3>
              <p className="text-charcoal/70 font-body">
                Model Town<br />
                Delhi NCR, India
              </p>
            </div>

            <div className="text-center p-8 bg-light rounded-xl">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-onyx rounded-full mb-6">
                <Phone className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-heading font-bold text-onyx mb-3">
                Call Us
              </h3>
              <p className="text-charcoal/70 font-body">
                <a href="tel:+911174301500" className="hover:text-onyx transition-colors">
                  +91-11-74301500
                </a>
                <br />
                <a href="tel:+919922275522" className="hover:text-onyx transition-colors">
                  +91-9922275522
                </a>
              </p>
            </div>

            <div className="text-center p-8 bg-light rounded-xl">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-onyx rounded-full mb-6">
                <Mail className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-heading font-bold text-onyx mb-3">
                Email Us
              </h3>
              <p className="text-charcoal/70 font-body">
                <a href="mailto:info@modernarchitect.com" className="hover:text-onyx transition-colors">
                  info@modernarchitect.com
                </a>
                <br />
                <a href="mailto:projects@modernarchitecturalservices.com" className="hover:text-onyx transition-colors text-sm">
                  projects@...
                </a>
              </p>
            </div>

            <div className="text-center p-8 bg-light rounded-xl">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-onyx rounded-full mb-6">
                <Clock className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-heading font-bold text-onyx mb-3">
                Business Hours
              </h3>
              <p className="text-charcoal/70 font-body text-sm">
                Mon - Fri: 10 AM - 6 PM<br />
                Sat: 10 AM - 2 PM<br />
                Sun: Closed
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact-form" className="py-24 bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm">
              <h2 className="text-4xl font-heading font-bold text-onyx mb-6">
                Send Us a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-body font-semibold text-charcoal mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-onyx/20 rounded-lg focus:outline-none focus:border-onyx transition-colors font-body"
                    placeholder="Your name"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-body font-semibold text-charcoal mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-onyx/20 rounded-lg focus:outline-none focus:border-onyx transition-colors font-body"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-body font-semibold text-charcoal mb-2">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-onyx/20 rounded-lg focus:outline-none focus:border-onyx transition-colors font-body"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="projectType" className="block text-sm font-body font-semibold text-charcoal mb-2">
                      Project Type *
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      required
                      value={formData.projectType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-onyx/20 rounded-lg focus:outline-none focus:border-onyx transition-colors font-body"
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
                    <label htmlFor="budget" className="block text-sm font-body font-semibold text-charcoal mb-2">
                      Budget Range
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-onyx/20 rounded-lg focus:outline-none focus:border-onyx transition-colors font-body"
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
                  <label htmlFor="location" className="block text-sm font-body font-semibold text-charcoal mb-2">
                    Project Location
                  </label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-onyx/20 rounded-lg focus:outline-none focus:border-onyx transition-colors font-body"
                    placeholder="City, State"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-body font-semibold text-charcoal mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="w-full px-4 py-3 border border-onyx/20 rounded-lg focus:outline-none focus:border-onyx transition-colors font-body resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-onyx text-white rounded-lg font-body font-semibold hover:bg-onyx-light transition-all duration-300 flex items-center justify-center gap-2"
                >
                  Send Message
                  <Send size={20} />
                </button>
              </form>
            </div>

            {/* Info & FAQ */}
            <div className="space-y-8">
              <div className="bg-white p-8 rounded-2xl shadow-sm">
                <h3 className="text-2xl font-heading font-bold text-onyx mb-6">
                  Frequently Asked Questions
                </h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="font-body font-semibold text-onyx mb-2">
                      Do you offer free consultations?
                    </h4>
                    <p className="text-charcoal/70 font-body text-sm">
                      Yes, we offer a complimentary initial consultation to understand your project needs and explain our process.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-body font-semibold text-onyx mb-2">
                      What areas do you serve?
                    </h4>
                    <p className="text-charcoal/70 font-body text-sm">
                      We primarily serve Delhi NCR including Model Town, but also take on projects across India based on scope.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-body font-semibold text-onyx mb-2">
                      How long does a typical project take?
                    </h4>
                    <p className="text-charcoal/70 font-body text-sm">
                      Timelines vary based on scope. Residential projects typically take 8-12 months, while larger commercial projects may take 18-24 months.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-body font-semibold text-onyx mb-2">
                      What should I prepare for the first meeting?
                    </h4>
                    <p className="text-charcoal/70 font-body text-sm">
                      Site details, approximate budget, timeline expectations, and any reference images or ideas you'd like to share.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-onyx text-white p-8 rounded-2xl">
                <h3 className="text-2xl font-heading font-bold mb-4">
                  Prefer to Talk?
                </h3>
                <p className="text-white/80 font-body mb-6">
                  Call us directly for immediate assistance
                </p>
                <a
                  href="tel:+919922275522"
                  className="inline-flex items-center gap-2 text-3xl font-heading font-bold hover:text-white/80 transition-colors"
                >
                  <Phone size={32} />
                  +91-9922275522
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-heading font-bold text-onyx mb-4">
              Visit Our Office
            </h2>
            <p className="text-lg text-charcoal/70 font-body">
              Located in the heart of Model Town, Delhi NCR
            </p>
          </div>
          <div className="bg-light rounded-2xl h-96 flex items-center justify-center">
            <p className="text-charcoal/50 font-body">
              [Google Maps Embed - Model Town, Delhi NCR]
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

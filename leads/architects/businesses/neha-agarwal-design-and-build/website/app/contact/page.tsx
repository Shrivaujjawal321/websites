"use client";

import { PulseBeams } from "@/components/ui/pulse-beams";
import { useState } from "react";
import { Mail, Phone, MapPin, Clock, ChevronDown } from "lucide-react";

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
  start: "#eba832",
  middle: "#f4c430",
  end: "#eba832",
};

const faqs = [
  {
    question: "How do I start a project with Neha Agarwal Design & Build?",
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
  {
    question: "What information should I prepare for the first meeting?",
    answer:
      "It's helpful to have your site details, approximate budget, timeline expectations, and any reference images or ideas you'd like to share.",
  },
];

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
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you for reaching out! We've received your message and will contact you within 24 hours.");
    setFormData({
      name: "",
      email: "",
      phone: "",
      projectType: "",
      location: "",
      budget: "",
      message: "",
    });
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <>
      {/* Hero Section with Pulse Beams */}
      <section className="relative">
        <PulseBeams
          beams={beams}
          gradientColors={gradientColors}
          className="bg-dark min-h-[60vh]"
          baseColor="#3d3521"
          accentColor="#7d7256"
        >
          <div className="max-w-4xl mx-auto text-center px-6 pt-32">
            <h1 className="font-heading text-4xl md:text-6xl text-marigold mb-6">
              Let&apos;s Start a Conversation
            </h1>
            <p className="font-body text-xl text-saffron">
              We&apos;d love to hear about your project
            </p>
          </div>
        </PulseBeams>
      </section>

      {/* Contact Info & Form Section */}
      <section className="py-20 bg-dark-900">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="font-heading text-3xl text-marigold mb-8">
                Contact Information
              </h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-marigold/10 rounded-lg flex items-center justify-center">
                    <MapPin className="h-6 w-6 text-marigold" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg text-saffron mb-1">
                      Office Address
                    </h3>
                    <p className="font-body text-neutral-300">
                      Neha Agarwal Design & Build
                      <br />
                      Model Town
                      <br />
                      Delhi NCR, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-marigold/10 rounded-lg flex items-center justify-center">
                    <Phone className="h-6 w-6 text-marigold" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg text-saffron mb-1">
                      Phone
                    </h3>
                    <p className="font-body text-neutral-300">
                      Office:{" "}
                      <a
                        href="tel:+911152211317"
                        className="hover:text-marigold transition-colors"
                      >
                        +91-11-52211317
                      </a>
                    </p>
                    <p className="font-body text-neutral-300">
                      Mobile:{" "}
                      <a
                        href="tel:+919823901419"
                        className="hover:text-marigold transition-colors"
                      >
                        +91-9823901419
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-marigold/10 rounded-lg flex items-center justify-center">
                    <Mail className="h-6 w-6 text-marigold" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg text-saffron mb-1">
                      Email
                    </h3>
                    <p className="font-body text-neutral-300">
                      General:{" "}
                      <a
                        href="mailto:info@nehaagarwaldesi.com"
                        className="hover:text-marigold transition-colors"
                      >
                        info@nehaagarwaldesi.com
                      </a>
                    </p>
                    <p className="font-body text-neutral-300">
                      Projects:{" "}
                      <a
                        href="mailto:projects@nehaagarwaldesignbuild.com"
                        className="hover:text-marigold transition-colors"
                      >
                        projects@nehaagarwaldesignbuild.com
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-marigold/10 rounded-lg flex items-center justify-center">
                    <Clock className="h-6 w-6 text-marigold" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg text-saffron mb-1">
                      Business Hours
                    </h3>
                    <p className="font-body text-neutral-300">
                      Monday - Friday: 10:00 AM - 6:00 PM
                      <br />
                      Saturday: 10:00 AM - 2:00 PM
                      <br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-dark border border-marigold/20 rounded-lg p-8">
              <h2 className="font-heading text-2xl text-marigold mb-6">
                Send us a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block font-body text-sm text-neutral-300 mb-2"
                  >
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-dark-900 border border-marigold/20 rounded-lg text-neutral-200 focus:outline-none focus:border-marigold transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block font-body text-sm text-neutral-300 mb-2"
                  >
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-dark-900 border border-marigold/20 rounded-lg text-neutral-200 focus:outline-none focus:border-marigold transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block font-body text-sm text-neutral-300 mb-2"
                  >
                    Phone *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-dark-900 border border-marigold/20 rounded-lg text-neutral-200 focus:outline-none focus:border-marigold transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="projectType"
                    className="block font-body text-sm text-neutral-300 mb-2"
                  >
                    Project Type *
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    required
                    value={formData.projectType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-dark-900 border border-marigold/20 rounded-lg text-neutral-200 focus:outline-none focus:border-marigold transition-colors"
                  >
                    <option value="">Select a project type</option>
                    <option value="residential">Residential</option>
                    <option value="commercial">Commercial</option>
                    <option value="institutional">Institutional</option>
                    <option value="interior">Interior Design</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="location"
                    className="block font-body text-sm text-neutral-300 mb-2"
                  >
                    Project Location
                  </label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-dark-900 border border-marigold/20 rounded-lg text-neutral-200 focus:outline-none focus:border-marigold transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="budget"
                    className="block font-body text-sm text-neutral-300 mb-2"
                  >
                    Budget Range
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-dark-900 border border-marigold/20 rounded-lg text-neutral-200 focus:outline-none focus:border-marigold transition-colors"
                  >
                    <option value="">Select a budget range</option>
                    <option value="under-25">Under ₹25 Lakhs</option>
                    <option value="25-50">₹25 - 50 Lakhs</option>
                    <option value="50-100">₹50 Lakhs - 1 Crore</option>
                    <option value="1-5">₹1 - 5 Crores</option>
                    <option value="above-5">Above ₹5 Crores</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block font-body text-sm text-neutral-300 mb-2"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-dark-900 border border-marigold/20 rounded-lg text-neutral-200 focus:outline-none focus:border-marigold transition-colors"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-marigold hover:bg-marigold-600 transition duration-200 rounded-lg text-dark font-semibold"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-dark">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <h2 className="font-heading text-3xl md:text-4xl text-marigold mb-12 text-center">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-dark-900 border border-marigold/20 rounded-lg overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-dark-800 transition-colors"
                >
                  <h3 className="font-heading text-lg text-saffron pr-4">
                    {faq.question}
                  </h3>
                  <ChevronDown
                    className={`h-5 w-5 text-marigold flex-shrink-0 transition-transform ${
                      openFaq === index ? "transform rotate-180" : ""
                    }`}
                  />
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-6">
                    <p className="font-body text-neutral-300">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-marigold via-saffron to-marigold">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl md:text-4xl text-dark mb-6">
            Prefer to Talk?
          </h2>
          <p className="font-body text-lg text-dark-800 mb-8">
            Call us directly for immediate assistance
          </p>
          <a
            href="tel:+919823901419"
            className="inline-block px-8 py-4 bg-dark hover:bg-dark-800 transition duration-200 rounded-lg text-marigold font-semibold shadow-xl font-heading text-xl"
          >
            +91-9823901419
          </a>
        </div>
      </section>
    </>
  );
}

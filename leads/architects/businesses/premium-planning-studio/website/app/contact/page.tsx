"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { useState } from "react";

const teamMembers = [
  {
    id: 1,
    name: "Rajesh Kumar",
    designation: "Principal Architect",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
  },
  {
    id: 2,
    name: "Priya Sharma",
    designation: "Senior Designer",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
  },
  {
    id: 3,
    name: "Amit Patel",
    designation: "Project Manager",
    image:
      "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=400&q=80",
  },
  {
    id: 4,
    name: "Neha Singh",
    designation: "Interior Designer",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
  },
  {
    id: 5,
    name: "Vikram Malhotra",
    designation: "Sustainability Expert",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
  },
];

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
    // Handle form submission
    console.log(formData);
    alert("Thank you for your message! We will contact you within 24 hours.");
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
    <main>
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-xanadu-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-cardo font-bold text-xanadu-800 mb-6">
              Let's Start a Conversation
            </h1>
            <p className="text-xl text-gray-600 font-quicksand max-w-3xl mx-auto mb-12">
              We'd love to hear about your project
            </p>

            {/* Team Members with Animated Tooltips */}
            <div className="flex justify-center mb-8">
              <AnimatedTooltip items={teamMembers} />
            </div>
            <p className="text-sm text-gray-500 font-quicksand">
              Our expert team is ready to help
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <div className="lg:col-span-1 space-y-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl font-cardo font-bold text-xanadu-800 mb-8">
                  Contact Information
                </h2>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-xanadu-100 rounded-lg flex items-center justify-center">
                      <MapPin className="h-6 w-6 text-xanadu-600" />
                    </div>
                    <div>
                      <h3 className="font-cardo font-bold text-gray-900 mb-1">
                        Office Address
                      </h3>
                      <p className="text-gray-600 font-quicksand">
                        Vasant Kunj
                        <br />
                        Delhi NCR, India
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-xanadu-100 rounded-lg flex items-center justify-center">
                      <Phone className="h-6 w-6 text-xanadu-600" />
                    </div>
                    <div>
                      <h3 className="font-cardo font-bold text-gray-900 mb-1">
                        Phone
                      </h3>
                      <p className="text-gray-600 font-quicksand">
                        <a
                          href="tel:+917035595667"
                          className="hover:text-xanadu-600 transition-colors"
                        >
                          +91-7035595667
                        </a>
                        <br />
                        <a
                          href="tel:+911147721079"
                          className="hover:text-xanadu-600 transition-colors"
                        >
                          +91-11-47721079
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-xanadu-100 rounded-lg flex items-center justify-center">
                      <Mail className="h-6 w-6 text-xanadu-600" />
                    </div>
                    <div>
                      <h3 className="font-cardo font-bold text-gray-900 mb-1">
                        Email
                      </h3>
                      <p className="text-gray-600 font-quicksand">
                        <a
                          href="mailto:info@premiumplanning.com"
                          className="hover:text-xanadu-600 transition-colors"
                        >
                          info@premiumplanning.com
                        </a>
                        <br />
                        <a
                          href="mailto:projects@premiumplanningstudio.com"
                          className="hover:text-xanadu-600 transition-colors"
                        >
                          projects@premiumplanningstudio.com
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-xanadu-100 rounded-lg flex items-center justify-center">
                      <Clock className="h-6 w-6 text-xanadu-600" />
                    </div>
                    <div>
                      <h3 className="font-cardo font-bold text-gray-900 mb-1">
                        Business Hours
                      </h3>
                      <p className="text-gray-600 font-quicksand">
                        Mon - Fri: 10:00 AM - 6:00 PM
                        <br />
                        Sat: 10:00 AM - 2:00 PM
                        <br />
                        Sun: Closed
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <form
                onSubmit={handleSubmit}
                className="bg-gradient-to-br from-xanadu-50 to-white p-8 rounded-lg shadow-lg"
              >
                <h2 className="text-3xl font-cardo font-bold text-xanadu-800 mb-6">
                  Send us a Message
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-gray-700 font-quicksand font-medium mb-2"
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
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-xanadu-500 focus:border-transparent outline-none transition-all font-quicksand"
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-gray-700 font-quicksand font-medium mb-2"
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
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-xanadu-500 focus:border-transparent outline-none transition-all font-quicksand"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-gray-700 font-quicksand font-medium mb-2"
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
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-xanadu-500 focus:border-transparent outline-none transition-all font-quicksand"
                      placeholder="+91-XXXXXXXXXX"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="projectType"
                      className="block text-gray-700 font-quicksand font-medium mb-2"
                    >
                      Project Type *
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      required
                      value={formData.projectType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-xanadu-500 focus:border-transparent outline-none transition-all font-quicksand"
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

                <div className="mb-6">
                  <label
                    htmlFor="message"
                    className="block text-gray-700 font-quicksand font-medium mb-2"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-xanadu-500 focus:border-transparent outline-none transition-all font-quicksand resize-none"
                    placeholder="Tell us about your project..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-xanadu-600 text-white px-8 py-4 rounded-md hover:bg-xanadu-700 transition-colors font-quicksand font-semibold shadow-lg hover:shadow-xl"
                >
                  Send Message
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-xanadu-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-cardo font-bold text-xanadu-800 mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-6">
            {[
              {
                question: "How do I start a project with Premium Planning Studio?",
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
                  "We primarily serve Delhi NCR including Vasant Kunj, but also take on projects across India based on scope and requirements.",
              },
              {
                question: "How long does a typical project take?",
                answer:
                  "Project timelines vary based on scope and complexity. A residential project typically takes 8-12 months from design to completion, while larger commercial projects may take 18-24 months.",
              },
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-lg shadow-md"
              >
                <h3 className="text-lg font-cardo font-bold text-xanadu-800 mb-2">
                  {faq.question}
                </h3>
                <p className="text-gray-600 font-quicksand">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

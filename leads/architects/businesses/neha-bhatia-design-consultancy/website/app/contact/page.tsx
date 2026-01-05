"use client";

import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export default function ContactPage() {
  const teamMembers = [
    {
      id: 1,
      name: "Neha Bhatia",
      designation: "Principal Architect",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
    },
    {
      id: 2,
      name: "Rajesh Kumar",
      designation: "Senior Architect",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    },
    {
      id: 3,
      name: "Priya Sharma",
      designation: "Interior Designer",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
    },
    {
      id: 4,
      name: "Amit Verma",
      designation: "Project Manager",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
    },
  ];

  return (
    <main>
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-plum-100 via-plum-50 to-white">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 font-vidaloka text-plum-950">
              Contact Us
            </h1>
            <p className="text-xl md:text-2xl text-plum-700 max-w-3xl mx-auto font-rubik">
              We&apos;d love to hear about your project. Get in touch with us today.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold mb-8 font-vidaloka text-plum-950">
                Get in Touch
              </h2>

              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="bg-plum-100 p-3 rounded-lg mr-4">
                    <MapPin className="w-6 h-6 text-plum-700" />
                  </div>
                  <div>
                    <h3 className="font-bold text-plum-950 mb-1 font-vidaloka">Address</h3>
                    <p className="text-plum-700 font-rubik">
                      Civil Lines, Delhi NCR, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-plum-100 p-3 rounded-lg mr-4">
                    <Phone className="w-6 h-6 text-plum-700" />
                  </div>
                  <div>
                    <h3 className="font-bold text-plum-950 mb-1 font-vidaloka">Phone</h3>
                    <p className="text-plum-700 font-rubik">
                      <a href="tel:+911136014899" className="hover:text-plum-900">
                        +91-11-36014899
                      </a>
                      <br />
                      <a href="tel:+917032234742" className="hover:text-plum-900">
                        +91-7032234742
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-plum-100 p-3 rounded-lg mr-4">
                    <Mail className="w-6 h-6 text-plum-700" />
                  </div>
                  <div>
                    <h3 className="font-bold text-plum-950 mb-1 font-vidaloka">Email</h3>
                    <p className="text-plum-700 font-rubik break-all">
                      <a
                        href="mailto:contact@nehabhatiadesig@outlook.com"
                        className="hover:text-plum-900"
                      >
                        contact@nehabhatiadesig@outlook.com
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-plum-100 p-3 rounded-lg mr-4">
                    <Clock className="w-6 h-6 text-plum-700" />
                  </div>
                  <div>
                    <h3 className="font-bold text-plum-950 mb-1 font-vidaloka">Hours</h3>
                    <p className="text-plum-700 font-rubik">
                      Mon-Fri: 10AM - 6PM
                      <br />
                      Sat: 10AM - 2PM
                    </p>
                  </div>
                </div>
              </div>

              {/* Team Section with Animated Tooltip */}
              <div className="mt-12">
                <h3 className="text-2xl font-bold mb-6 font-vidaloka text-plum-950">
                  Meet Our Team
                </h3>
                <div className="flex justify-center lg:justify-start">
                  <AnimatedTooltip items={teamMembers} />
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <form className="bg-plum-50 p-8 rounded-2xl shadow-lg">
                <h2 className="text-3xl font-bold mb-6 font-vidaloka text-plum-950">
                  Send us a Message
                </h2>

                <div className="space-y-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-plum-900 font-rubik font-medium mb-2"
                    >
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-plum-200 focus:border-plum-700 focus:ring-2 focus:ring-plum-700/20 outline-none transition-all font-rubik"
                      placeholder="Enter your name"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-plum-900 font-rubik font-medium mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-plum-200 focus:border-plum-700 focus:ring-2 focus:ring-plum-700/20 outline-none transition-all font-rubik"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-plum-900 font-rubik font-medium mb-2"
                    >
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-plum-200 focus:border-plum-700 focus:ring-2 focus:ring-plum-700/20 outline-none transition-all font-rubik"
                      placeholder="+91 XXXXXXXXXX"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="project-type"
                      className="block text-plum-900 font-rubik font-medium mb-2"
                    >
                      Project Type
                    </label>
                    <select
                      id="project-type"
                      name="project-type"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-plum-200 focus:border-plum-700 focus:ring-2 focus:ring-plum-700/20 outline-none transition-all font-rubik"
                    >
                      <option value="">Select Project Type</option>
                      <option value="residential">Residential</option>
                      <option value="commercial">Commercial</option>
                      <option value="healthcare">Healthcare</option>
                      <option value="interior">Interior Design</option>
                      <option value="conservation">Heritage Conservation</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-plum-900 font-rubik font-medium mb-2"
                    >
                      Your Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-plum-200 focus:border-plum-700 focus:ring-2 focus:ring-plum-700/20 outline-none transition-all font-rubik resize-none"
                      placeholder="Tell us about your project..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-plum-700 text-white px-8 py-4 rounded-lg hover:bg-plum-800 transition-all font-rubik font-medium text-lg shadow-lg hover:shadow-xl"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section (Placeholder) */}
      <section className="py-20 bg-plum-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="bg-plum-200 rounded-2xl h-96 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-16 h-16 text-plum-700 mx-auto mb-4" />
              <p className="text-plum-900 font-rubik text-lg">
                Civil Lines, Delhi NCR, India
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

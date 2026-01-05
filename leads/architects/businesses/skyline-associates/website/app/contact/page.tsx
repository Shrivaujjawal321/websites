"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { AnimatedGridPattern } from "@/components/ui/animated-grid";
import { Mail, Phone, MapPin, Send, Clock, Award } from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    title: "Visit Us",
    details: ["Pitampura", "Delhi NCR, India"],
  },
  {
    icon: Phone,
    title: "Call Us",
    details: ["+91-11-83216915", "+91-9892937075"],
  },
  {
    icon: Mail,
    title: "Email Us",
    details: ["info@skylineassociat.com"],
  },
  {
    icon: Clock,
    title: "Working Hours",
    details: ["Monday - Saturday", "9:00 AM - 7:00 PM"],
  },
];

const projectTypes = [
  "Residential Project",
  "Commercial Project",
  "Healthcare Facility",
  "Interior Design",
  "Landscape Design",
  "Renovation",
  "Other",
];

const budgetRanges = [
  "Under ₹10 Lakhs",
  "₹10-25 Lakhs",
  "₹25-50 Lakhs",
  "₹50 Lakhs - 1 Crore",
  "Above 1 Crore",
  "Prefer to Discuss",
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    budget: "",
    location: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus("success");
      setFormData({
        name: "",
        email: "",
        phone: "",
        projectType: "",
        budget: "",
        location: "",
        message: "",
      });

      // Reset success message after 5 seconds
      setTimeout(() => setSubmitStatus("idle"), 5000);
    }, 2000);
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-iris-primary to-iris-dark text-white overflow-hidden">
        <AnimatedGridPattern className="absolute inset-0 opacity-20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="font-fahkwang text-5xl md:text-7xl font-bold mb-6">
              Let's Talk
            </h1>
            <p className="font-nunito text-xl md:text-2xl max-w-3xl mx-auto">
              Ready to transform your vision into reality? Get in touch with us today.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-6 rounded-xl shadow-lg border border-iris-200 hover:shadow-xl transition-shadow"
              >
                <info.icon className="h-10 w-10 text-iris-primary mb-4" />
                <h3 className="font-fahkwang text-lg font-bold text-gray-900 mb-3">
                  {info.title}
                </h3>
                <div className="space-y-1">
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="font-nunito text-sm text-gray-600">
                      {detail}
                    </p>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-iris-50 to-white p-8 rounded-2xl shadow-xl border border-iris-200"
            >
              <h2 className="font-fahkwang text-3xl font-bold text-gray-900 mb-6">
                Start Your Project
              </h2>
              <p className="font-nunito text-gray-600 mb-8">
                Fill out the form below and we'll get back to you within 24 hours.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block font-nunito font-semibold text-gray-700 mb-2"
                  >
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-iris-primary focus:border-transparent transition-all font-nunito"
                    placeholder="Enter your full name"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="email"
                      className="block font-nunito font-semibold text-gray-700 mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-iris-primary focus:border-transparent transition-all font-nunito"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block font-nunito font-semibold text-gray-700 mb-2"
                    >
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-iris-primary focus:border-transparent transition-all font-nunito"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="projectType"
                      className="block font-nunito font-semibold text-gray-700 mb-2"
                    >
                      Project Type *
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-iris-primary focus:border-transparent transition-all font-nunito"
                    >
                      <option value="">Select project type</option>
                      {projectTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="budget"
                      className="block font-nunito font-semibold text-gray-700 mb-2"
                    >
                      Budget Range
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-iris-primary focus:border-transparent transition-all font-nunito"
                    >
                      <option value="">Select budget range</option>
                      {budgetRanges.map((range) => (
                        <option key={range} value={range}>
                          {range}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="location"
                    className="block font-nunito font-semibold text-gray-700 mb-2"
                  >
                    Project Location
                  </label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-iris-primary focus:border-transparent transition-all font-nunito"
                    placeholder="City, Area"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block font-nunito font-semibold text-gray-700 mb-2"
                  >
                    Project Details *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-iris-primary focus:border-transparent transition-all font-nunito resize-none"
                    placeholder="Tell us about your project requirements, timeline, and any specific needs..."
                  />
                </div>

                {submitStatus === "success" && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg font-nunito"
                  >
                    Thank you! We'll get back to you within 24 hours.
                  </motion.div>
                )}

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-iris-primary text-white px-8 py-4 rounded-lg font-nunito font-bold text-lg hover:bg-iris-dark transition-colors shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {isSubmitting ? (
                    <span>Sending...</span>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="h-5 w-5" />
                    </>
                  )}
                </motion.button>
              </form>
            </motion.div>

            {/* Additional Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              {/* Why Choose Us */}
              <div className="bg-white p-8 rounded-2xl shadow-xl border border-iris-200">
                <Award className="h-12 w-12 text-iris-primary mb-4" />
                <h3 className="font-fahkwang text-2xl font-bold text-gray-900 mb-4">
                  Why Choose Skyline Associates?
                </h3>
                <ul className="space-y-3 font-nunito text-gray-700">
                  <li className="flex items-start space-x-3">
                    <span className="text-iris-primary font-bold">•</span>
                    <span>11+ years of proven expertise in architecture</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-iris-primary font-bold">•</span>
                    <span>29+ successfully completed projects</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-iris-primary font-bold">•</span>
                    <span>Award-winning design excellence</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-iris-primary font-bold">•</span>
                    <span>IGBC, IIA, and IIID certified professionals</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-iris-primary font-bold">•</span>
                    <span>Client-centric approach with transparent communication</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-iris-primary font-bold">•</span>
                    <span>Comprehensive support from concept to completion</span>
                  </li>
                </ul>
              </div>

              {/* Professional Credentials */}
              <div className="bg-gradient-to-br from-iris-primary to-iris-dark text-white p-8 rounded-2xl shadow-xl">
                <h3 className="font-fahkwang text-2xl font-bold mb-4">
                  Professional Credentials
                </h3>
                <div className="space-y-4 font-nunito">
                  <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20">
                    <p className="font-semibold mb-1">Council of Architecture</p>
                    <p className="text-sm text-iris-light">Registration: CA/40084/2010</p>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20 text-center">
                      <p className="font-fahkwang font-bold text-lg">IGBC</p>
                      <p className="text-xs text-iris-light">Since 2020</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20 text-center">
                      <p className="font-fahkwang font-bold text-lg">IIA</p>
                      <p className="text-xs text-iris-light">Since 2017</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20 text-center">
                      <p className="font-fahkwang font-bold text-lg">IIID</p>
                      <p className="text-xs text-iris-light">Since 2015</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* What Happens Next */}
              <div className="bg-white p-8 rounded-2xl shadow-xl border border-iris-200">
                <h3 className="font-fahkwang text-2xl font-bold text-gray-900 mb-4">
                  What Happens Next?
                </h3>
                <ol className="space-y-4 font-nunito text-gray-700">
                  <li className="flex items-start space-x-3">
                    <span className="flex-shrink-0 w-8 h-8 bg-iris-primary text-white rounded-full flex items-center justify-center font-bold text-sm">
                      1
                    </span>
                    <div>
                      <p className="font-semibold text-gray-900">We Review Your Inquiry</p>
                      <p className="text-sm text-gray-600">
                        Our team reviews your project details within 24 hours
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="flex-shrink-0 w-8 h-8 bg-iris-primary text-white rounded-full flex items-center justify-center font-bold text-sm">
                      2
                    </span>
                    <div>
                      <p className="font-semibold text-gray-900">Initial Consultation</p>
                      <p className="text-sm text-gray-600">
                        We schedule a call to discuss your vision and requirements
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="flex-shrink-0 w-8 h-8 bg-iris-primary text-white rounded-full flex items-center justify-center font-bold text-sm">
                      3
                    </span>
                    <div>
                      <p className="font-semibold text-gray-900">Proposal & Timeline</p>
                      <p className="text-sm text-gray-600">
                        Receive a detailed proposal with timeline and pricing
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="flex-shrink-0 w-8 h-8 bg-iris-primary text-white rounded-full flex items-center justify-center font-bold text-sm">
                      4
                    </span>
                    <div>
                      <p className="font-semibold text-gray-900">Project Kickoff</p>
                      <p className="text-sm text-gray-600">
                        Begin the design journey to bring your vision to life
                      </p>
                    </div>
                  </li>
                </ol>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section (Placeholder) */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-fahkwang text-4xl font-bold text-gray-900 mb-4">
              Visit Our Office
            </h2>
            <p className="font-nunito text-xl text-gray-600">
              Located in the heart of Pitampura, Delhi NCR
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative h-96 bg-gradient-to-br from-iris-100 to-iris-50 rounded-2xl overflow-hidden shadow-xl border border-iris-200 flex items-center justify-center"
          >
            <div className="text-center">
              <MapPin className="h-16 w-16 text-iris-primary mx-auto mb-4" />
              <p className="font-fahkwang text-2xl font-bold text-gray-900 mb-2">
                Skyline Associates
              </p>
              <p className="font-nunito text-gray-600">
                Pitampura, Delhi NCR, India
              </p>
              <p className="font-nunito text-sm text-gray-500 mt-4">
                Map integration available upon request
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

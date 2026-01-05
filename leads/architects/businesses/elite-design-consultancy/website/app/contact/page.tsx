"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    projectLocation: "",
    budgetRange: "",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        projectType: "",
        projectLocation: "",
        budgetRange: "",
        message: "",
      });
    }, 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-jade-600 to-jade-700 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 font-quicksand">
              Let's Start a Conversation
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto text-jade-100 font-hind">
              We'd love to hear about your project
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info & Form Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <div className="lg:col-span-1 space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-8 font-quicksand">
                  Get in Touch
                </h2>
              </div>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-jade-100 rounded-full flex items-center justify-center">
                    <MapPin className="text-jade-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1 font-quicksand">Office Address</h3>
                    <p className="text-gray-700 font-hind">
                      Elite Design Consultancy<br />
                      Okhla<br />
                      Delhi NCR, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-jade-100 rounded-full flex items-center justify-center">
                    <Phone className="text-jade-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1 font-quicksand">Phone</h3>
                    <p className="text-gray-700 font-hind">
                      Office: +91-11-52169399<br />
                      Mobile: +91-9827602156
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-jade-100 rounded-full flex items-center justify-center">
                    <Mail className="text-jade-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1 font-quicksand">Email</h3>
                    <p className="text-gray-700 font-hind">
                      info@elitedesigncons.com<br />
                      projects@elitedesignconsultancy.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-jade-100 rounded-full flex items-center justify-center">
                    <Clock className="text-jade-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1 font-quicksand">Business Hours</h3>
                    <p className="text-gray-700 font-hind">
                      Monday - Friday: 10:00 AM - 6:00 PM<br />
                      Saturday: 10:00 AM - 2:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2 bg-seafoam-light p-8 rounded-2xl">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 font-quicksand">
                Send us a Message
              </h2>

              {isSubmitted ? (
                <div className="bg-jade-100 border-2 border-jade-300 rounded-lg p-8 text-center">
                  <div className="w-16 h-16 bg-jade-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send className="text-white" size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2 font-quicksand">
                    Thank You!
                  </h3>
                  <p className="text-gray-700 font-hind">
                    We've received your message and will contact you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-bold text-gray-900 mb-2 font-quicksand">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-jade-300 rounded-lg focus:ring-2 focus:ring-jade-500 focus:border-transparent font-hind"
                      placeholder="Your full name"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="email" className="block text-sm font-bold text-gray-900 mb-2 font-quicksand">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-jade-300 rounded-lg focus:ring-2 focus:ring-jade-500 focus:border-transparent font-hind"
                        placeholder="your@email.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-bold text-gray-900 mb-2 font-quicksand">
                        Phone *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-jade-300 rounded-lg focus:ring-2 focus:ring-jade-500 focus:border-transparent font-hind"
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="projectType" className="block text-sm font-bold text-gray-900 mb-2 font-quicksand">
                        Project Type *
                      </label>
                      <select
                        id="projectType"
                        name="projectType"
                        required
                        value={formData.projectType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-jade-300 rounded-lg focus:ring-2 focus:ring-jade-500 focus:border-transparent font-hind"
                      >
                        <option value="">Select project type</option>
                        <option value="residential">Residential</option>
                        <option value="commercial">Commercial</option>
                        <option value="institutional">Institutional</option>
                        <option value="interior">Interior Design</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="projectLocation" className="block text-sm font-bold text-gray-900 mb-2 font-quicksand">
                        Project Location
                      </label>
                      <input
                        type="text"
                        id="projectLocation"
                        name="projectLocation"
                        value={formData.projectLocation}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-jade-300 rounded-lg focus:ring-2 focus:ring-jade-500 focus:border-transparent font-hind"
                        placeholder="City, State"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="budgetRange" className="block text-sm font-bold text-gray-900 mb-2 font-quicksand">
                      Budget Range
                    </label>
                    <select
                      id="budgetRange"
                      name="budgetRange"
                      value={formData.budgetRange}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-jade-300 rounded-lg focus:ring-2 focus:ring-jade-500 focus:border-transparent font-hind"
                    >
                      <option value="">Select budget range</option>
                      <option value="under-25">Under ₹25 Lakhs</option>
                      <option value="25-50">₹25 - 50 Lakhs</option>
                      <option value="50-100">₹50 Lakhs - 1 Crore</option>
                      <option value="1-5">₹1 - 5 Crores</option>
                      <option value="above-5">Above ₹5 Crores</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-bold text-gray-900 mb-2 font-quicksand">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-jade-300 rounded-lg focus:ring-2 focus:ring-jade-500 focus:border-transparent font-hind resize-none"
                      placeholder="Tell us about your project..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-jade-600 text-white px-8 py-4 rounded-lg hover:bg-jade-700 transition-colors duration-200 font-hind font-bold text-lg shadow-lg flex items-center justify-center"
                  >
                    Send Message
                    <Send className="ml-2" size={20} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-seafoam-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12 text-center font-quicksand">
            Frequently Asked Questions
          </h2>

          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-3 font-quicksand">
                How do I start a project with Elite Design Consultancy?
              </h3>
              <p className="text-gray-700 font-hind leading-relaxed">
                Simply fill out the contact form or call us to schedule an initial consultation. We'll discuss
                your requirements, timeline, and budget to understand how we can help.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-3 font-quicksand">
                Do you offer free consultations?
              </h3>
              <p className="text-gray-700 font-hind leading-relaxed">
                Yes, we offer a complimentary initial consultation to understand your project needs and explain
                our process and approach.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-3 font-quicksand">
                What areas do you serve?
              </h3>
              <p className="text-gray-700 font-hind leading-relaxed">
                We primarily serve Delhi NCR including Okhla, but also take on projects across India based on
                scope and requirements.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-3 font-quicksand">
                How long does a typical project take?
              </h3>
              <p className="text-gray-700 font-hind leading-relaxed">
                Project timelines vary based on scope and complexity. A residential project typically takes 8-12
                months from design to completion, while larger commercial projects may take 18-24 months.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-3 font-quicksand">
                What information should I prepare for the first meeting?
              </h3>
              <p className="text-gray-700 font-hind leading-relaxed">
                It's helpful to have your site details, approximate budget, timeline expectations, and any
                reference images or ideas you'd like to share.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Direct Call CTA */}
      <section className="py-20 bg-gradient-to-br from-jade-600 to-jade-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-quicksand">
            Prefer to Talk?
          </h2>
          <p className="text-xl mb-8 text-jade-100 font-hind">
            Call us directly for immediate assistance
          </p>
          <a
            href="tel:+919827602156"
            className="inline-flex items-center px-8 py-4 bg-white text-jade-600 rounded-lg hover:bg-gray-100 transition-colors duration-200 font-hind font-bold text-2xl shadow-lg"
          >
            <Phone className="mr-3" size={28} />
            +91-9827602156
          </a>
        </div>
      </section>
    </div>
  );
}

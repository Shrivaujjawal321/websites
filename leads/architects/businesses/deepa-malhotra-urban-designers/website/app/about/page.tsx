"use client";
import { motion } from "framer-motion";
import { Vortex } from "@/components/ui/vortex";
import { Building2, Users, Calendar, Award, CheckCircle2 } from "lucide-react";

export default function AboutPage() {
  const credentials = [
    { icon: Building2, value: "61+", label: "Completed Projects" },
    { icon: Users, value: "4", label: "Professional Team Members" },
    { icon: Calendar, value: "10", label: "Years of Experience" },
    { icon: Award, value: "95%", label: "Client Satisfaction" },
  ];

  const values = [
    {
      title: "Innovation",
      description: "Pushing boundaries with cutting-edge design solutions",
    },
    {
      title: "Quality",
      description: "Uncompromising excellence in every project detail",
    },
    {
      title: "Sustainability",
      description: "Creating environmentally responsible spaces",
    },
    {
      title: "Client Focus",
      description: "Your vision is at the heart of everything we do",
    },
  ];

  return (
    <div className="w-full pt-16">
      {/* Hero Section with Vortex */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <Vortex
          backgroundColor="rgb(15, 23, 42)"
          rangeY={800}
          particleCount={500}
          baseHue={210}
          className="flex items-center flex-col justify-center px-4 md:px-10 w-full h-full"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-outfit font-bold text-4xl md:text-6xl text-white text-center mb-6"
          >
            About Deepa Malhotra Urban Designers
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-source text-lg md:text-xl text-steel-200 text-center max-w-3xl"
          >
            Creating spaces that blend functionality with aesthetic appeal. Based in Karol Bagh with a decade of architectural excellence.
          </motion.p>
        </Vortex>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-midnight-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="font-outfit font-bold text-4xl text-white mb-6">
                Our Story
              </h2>
              <div className="space-y-4 font-source text-steel-300 text-lg">
                <p>
                  Deepa Malhotra Urban Designers was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Karol Bagh, we have spent 10 years transforming this vision into reality through thoughtful design and meticulous execution.
                </p>
                <p>
                  Our approach combines innovative design thinking with practical execution, ensuring that every project not only meets but exceeds our clients&apos; expectations. We believe in creating spaces that tell stories, evoke emotions, and stand the test of time.
                </p>
                <p>
                  With a dedicated team of 4 professionals, we&apos;ve successfully completed over 61 projects across residential, commercial, hospitality, and landscape architecture domains.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative h-96 rounded-xl overflow-hidden"
            >
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80"
                alt="About Deepa Malhotra Urban Designers"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight-900 via-transparent to-transparent" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-20 bg-midnight-950">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-outfit font-bold text-4xl text-white mb-4">
              Our Credentials
            </h2>
            <p className="font-source text-steel-300 text-lg">
              A decade of excellence in architectural design
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {credentials.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-midnight-800 rounded-xl p-6 text-center border border-steel-800/30 hover:border-steel-600/50 transition-colors"
              >
                <item.icon className="w-12 h-12 text-steel-400 mx-auto mb-4" />
                <div className="font-outfit font-bold text-4xl text-white mb-2">
                  {item.value}
                </div>
                <div className="font-source text-steel-300">
                  {item.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-20 bg-midnight-900">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-outfit font-bold text-4xl text-white mb-4">
              Our Values
            </h2>
            <p className="font-source text-steel-300 text-lg max-w-2xl mx-auto">
              The principles that guide every project we undertake
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-midnight-800 rounded-xl p-6 border border-steel-800/30 hover:border-steel-600/50 transition-all hover:-translate-y-2"
              >
                <CheckCircle2 className="w-10 h-10 text-steel-400 mb-4" />
                <h3 className="font-outfit font-bold text-xl text-white mb-3">
                  {value.title}
                </h3>
                <p className="font-source text-steel-300">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Statement Section */}
      <section className="py-20 bg-steel-700">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-outfit font-bold text-4xl text-midnight-900 mb-6">
              Our Mission
            </h2>
            <p className="font-source text-xl text-midnight-800 leading-relaxed">
              To create transformative architectural experiences that harmonize form, function, and sustainability. We are committed to delivering innovative design solutions that not only meet our clients&apos; needs but also contribute positively to the built environment and community.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-midnight-950">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-outfit font-bold text-4xl text-white mb-4">
              Why Choose Us
            </h2>
            <p className="font-source text-steel-300 text-lg">
              Experience the difference of working with dedicated professionals
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Expertise",
                description: "10 years of proven experience in diverse architectural projects across multiple domains",
              },
              {
                title: "Personalized Service",
                description: "Direct collaboration with our team ensures your vision is perfectly realized",
              },
              {
                title: "Timely Delivery",
                description: "Commitment to deadlines without compromising on quality or attention to detail",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-midnight-800 rounded-xl p-8 border border-steel-800/30"
              >
                <h3 className="font-outfit font-bold text-2xl text-white mb-4">
                  {item.title}
                </h3>
                <p className="font-source text-steel-300 text-lg">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

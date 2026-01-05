import { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  delay?: number;
}

export default function ServiceCard({
  icon: Icon,
  title,
  description,
  delay = 0,
}: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-rust-100"
    >
      <div className="bg-rust-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
        <Icon className="w-8 h-8 text-rust-600" />
      </div>
      <h3 className="font-heading text-2xl text-earth-900 mb-4">{title}</h3>
      <p className="text-earth-700 leading-relaxed">{description}</p>
    </motion.div>
  );
}

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

interface ProjectCardProps {
  title: string;
  category: string;
  location: string;
  image: string;
  link?: string;
}

export default function ProjectCard({
  title,
  category,
  location,
  image,
  link = "/portfolio/",
}: ProjectCardProps) {
  return (
    <Link href={link}>
      <motion.div
        whileHover={{ y: -8, scale: 1.02 }}
        transition={{ duration: 0.3 }}
        className="group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer bg-white"
      >
        <div className="relative h-80 overflow-hidden">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-earth-900/90 via-earth-900/40 to-transparent" />
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <p className="text-rust-300 text-sm font-medium mb-2">{category}</p>
          <h3 className="font-heading text-2xl mb-2">{title}</h3>
          <p className="text-earth-200 text-sm">{location}</p>
        </div>

        <div className="absolute top-4 right-4 bg-rust-500 text-white px-4 py-2 rounded-full text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          View Project
        </div>
      </motion.div>
    </Link>
  );
}

'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface ProjectCardProps {
  title: string;
  category: string;
  location: string;
  image: string;
  href?: string;
}

export default function ProjectCard({
  title,
  category,
  location,
  image,
  href = '#'
}: ProjectCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="group relative overflow-hidden bg-sage-800 rounded-sm shadow-lg card-hover"
    >
      <Link href={href} className="block">
        {/* Image Container */}
        <div className="relative h-80 overflow-hidden">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-sage-900/90 via-sage-900/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
        </div>

        {/* Content Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 text-cream-50 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
          <p className="text-xs uppercase tracking-widest text-sage-200 mb-2 font-body">
            {category}
          </p>
          <h3 className="text-2xl font-heading mb-1 text-cream-50">
            {title}
          </h3>
          <p className="text-sm text-sage-200 font-body">
            {location}
          </p>

          <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="text-sm font-body uppercase tracking-wider text-cream-100 border-b border-cream-100 pb-1">
              View Project →
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

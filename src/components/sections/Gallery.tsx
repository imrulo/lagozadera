'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { galleryImages } from '@/lib/data';
import Image from 'next/image';

export default function Gallery() {
  const t = useTranslations('Gallery');

  return (
    <section id="gallery" className="py-20 bg-black text-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-bold tracking-wider uppercase text-sm mb-2 block">{t('subtitle')}</span>
          <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4">{t('title')}</h2>
          <div className="w-24 h-1 bg-secondary mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {galleryImages.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className={`relative overflow-hidden rounded-xl cursor-pointer group ${index % 3 === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}
            >
              <Image 
                src={img} 
                alt={`Gallery image ${index + 1}`} 
                fill 
                className="object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <span className="text-white font-bold text-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">La Gozadera Vibes</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

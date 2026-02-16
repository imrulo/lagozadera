'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { events } from '@/lib/data';
import { Calendar, Clock, MapPin, Ticket } from 'lucide-react';
import Image from 'next/image';

export default function Events() {
  const t = useTranslations('Events');

  return (
    <section id="events" className="py-20 bg-background text-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-secondary font-bold tracking-wider uppercase text-sm mb-2 block">{t('subtitle')}</span>
          <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4 text-white">{t('title')}</h2>
          <div className="w-24 h-1 bg-primary mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-primary/50 transition-all group hover:-translate-y-2"
            >
              <div className="relative h-64 w-full overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10 opacity-80"></div>
                <Image 
                  src={event.image} 
                  alt={event.title} 
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute top-4 right-4 z-20 bg-black/60 backdrop-blur-md text-white border border-white/20 px-3 py-1 rounded-full text-sm font-bold">
                  {event.price}
                </div>
              </div>
              
              <div className="p-6 relative">
                <h3 className="text-2xl font-bold mb-2 font-heading group-hover:text-primary transition-colors">{event.title}</h3>
                <p className="text-gray-400 mb-6 line-clamp-2 text-sm leading-relaxed">{event.description}</p>
                
                <div className="space-y-3 mb-8 text-sm text-gray-300">
                  <div className="flex items-center gap-3">
                    <Calendar className="text-primary w-4 h-4" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="text-primary w-4 h-4" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="text-primary w-4 h-4" />
                    <span>{event.location}</span>
                  </div>
                </div>

                <button className="w-full py-3 bg-white text-black hover:bg-primary hover:text-white font-bold rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 group-hover:shadow-primary/30">
                  <Ticket size={18} />
                  {t('book_now')}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

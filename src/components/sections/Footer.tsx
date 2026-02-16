'use client';

import { useTranslations } from 'next-intl';
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';

export default function Footer() {
  const t = useTranslations('Footer');
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black py-12 border-t border-white/10 text-white">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-bold font-heading mb-2">La <span className="text-primary">Gozadera</span></h2>
          <p className="text-gray-500 text-sm">© {currentYear} La Gozadera Events. {t('rights')}</p>
        </div>
        
        <div className="flex flex-col items-center md:items-end gap-4">
          <div className="flex gap-6">
            <a href="https://www.instagram.com/la_gozadera_events/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors text-xl"><FaInstagram /></a>
            <a href="https://www.facebook.com/profile.php?id=61584693636093" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors text-xl"><FaFacebook /></a>
            {/* <a href="#" className="text-gray-400 hover:text-white transition-colors text-xl"><FaTwitter /></a> */}
          </div>
          <a href="https://wa.link/6difl3" target="_blank" rel="noopener noreferrer" className="text-xs text-gray-600 hover:text-primary transition-colors">
            Made with ❤️ by imrulo.eth
          </a>
        </div>
      </div>
    </footer>
  );
}

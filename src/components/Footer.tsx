/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LocateIcon, MessageCircle, ArrowUp } from 'lucide-react';

export default function Footer() {

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent("Hello Godmark-Empaya! I am chatting from the Kumasi portal.");
    window.open(`https://wa.me/233549337392?text=${text}`, '_blank');
  };

  return (
    <footer className="bg-primary-dark text-white border-t border-white/5 relative">
      
      {/* Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          
          {/* Brand/Copyright Col */}
          <div className="md:col-span-5 flex flex-col items-start gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white rounded-lg p-0.5 overflow-hidden border border-white/10 shrink-0">
                <img
                  alt="Godmark-Empaya Logo"
                  className="w-full h-full object-contain"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCF1xf9125pZUVIl4mfcCkg6EAYJQFAlxrfbA0-M2A3aosimSqYwofrQpGGUJDrnwOM-eoJzgNw2IK2QsIjAM3qhayVReWm4Z0FNGHq4LYAHyUxBF4Vp8uzz60YzNaK7uZtwP5-gqScHr0tkGxoF006Epslegorf0hCYe75gW8n1gAmc2PkRHrCF4ou7b5DQavpH0RV-XuXWqB8D3TFNp1vZx08W8xNL-wpNVwpE_rvHjC9REWQTUI_ixiP3YnbXD9oFlGltcJ1rpA"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-extrabold text-lg text-white leading-none">
                  Godmark-Empaya
                </span>
                <span className="text-[9px] uppercase tracking-wider font-display font-bold text-secondary-light mt-0.5">
                  Enterprise
                </span>
              </div>
            </div>

            <p className="font-sans text-xs sm:text-sm text-gray-400 max-w-xs leading-relaxed mt-1">
              © 2024 Godmark-Empaya Enterprise. Premium Breeding in Kumasi, Ghana. Impeccable guard lineage, robust conformation, and expert consult.
            </p>
          </div>

          {/* Socials Col */}
          <div className="md:col-span-3 flex flex-col gap-4">
            <h4 className="font-display font-black text-xs uppercase tracking-widest text-secondary-light border-b border-white/10 pb-2">
              Socials
            </h4>
            <div className="flex flex-col gap-2 font-sans text-sm text-gray-300">
              <a
                href="https://instagram.com/empiredogsgh"
                target="_blank"
                rel="noreferrer"
                className="hover:text-secondary-light transition-colors"
                id="footer-ig"
              >
                Instagram @empiredogsgh
              </a>
              <a
                href="https://tiktok.com/@empiredogsgh"
                target="_blank"
                rel="noreferrer"
                className="hover:text-secondary-light transition-colors"
                id="footer-tiktok"
              >
                TikTok @empiredogsgh
              </a>
              <a
                href="#"
                className="hover:text-secondary-light transition-colors"
                id="footer-fb"
              >
                Facebook @empiredogsgh
              </a>
            </div>
          </div>

          {/* Connect Col */}
          <div className="md:col-span-3 flex flex-col gap-4">
            <h4 className="font-display font-black text-xs uppercase tracking-widest text-secondary-light border-b border-white/10 pb-2">
              Connect
            </h4>
            <div className="flex flex-col gap-2 font-sans text-sm text-gray-300">
              <button
                onClick={handleWhatsApp}
                className="hover:text-secondary-light transition-colors text-left bg-transparent border-none p-0 cursor-pointer"
                id="footer-whatsapp-support"
              >
                WhatsApp Support
              </button>
              <button
                onClick={() => {
                  const el = document.getElementById('contact');
                  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="hover:text-secondary-light transition-colors text-left bg-transparent border-none p-0 cursor-pointer"
              >
                Visit Our Kennel
              </button>
            </div>
          </div>

          {/* Scroll-to-Top Quick Button */}
          <div className="md:col-span-1 flex justify-end">
            <button
              onClick={handleScrollTop}
              className="p-3 bg-white/5 border border-white/10 rounded-full text-white hover:bg-white/10 hover:text-secondary-light transition-all cursor-pointer"
              title="Return to top"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
          </div>

        </div>
      </div>

      {/* Persistent global floating green action shortcut icon layout (Matches mockup) */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={handleWhatsApp}
          className="bg-[#25D366] text-white p-4.5 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-transform duration-300 flex items-center justify-center cursor-pointer group"
          title="Instant WhatsApp Consultation"
          id="global-floating-whatsapp-btn"
        >
          <MessageCircle className="w-6.5 h-6.5 fill-white group-hover:rotate-12 transition-transform duration-300" />
        </button>
      </div>

    </footer>
  );
}

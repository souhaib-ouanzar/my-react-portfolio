import React from 'react';
import { ArrowUp } from 'lucide-react'; // or replace if you want
import { socialLink } from '../constent/data';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Extend socialLink or override locally with links
  const socialLinksWithUrl = [
    { id: 1, icon: socialLink.find(l => l.id === 1).icon, href: 'https://github.com/souhaib-ouanzar', label: 'GitHub' },
    { id: 2, icon: socialLink.find(l => l.id === 2).icon, href: 'https://www.linkedin.com/in/souhaib-ouanzar/', label: 'LinkedIn' },
    // You can add more if needed
  ];

  return (
    <footer className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/10 via-transparent to-blue-900/10 dark:from-purple-900/20 dark:via-transparent dark:to-blue-900/20"></div>
      <div className="relative backdrop-blur-xl bg-white/30 dark:bg-zinc-900/30 border border-white/20 dark:border-white/10">
        <div className="container mx-auto px-4 py-16">
          <div className="grid md:grid-cols-2 gap-12 mb-12 items-center">
            <div className="space-y-4">
              <div>
                <h3 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 via-blue-500 to-purple-600 bg-clip-text text-transparent mb-2">
                  Souhaib Ouanzar
                </h3>
                <p className="text-lg text-gray-700 dark:text-gray-300">
                  Crafting AI-powered solutions and full-stack applications
                </p>
              </div>
              <p className="text-gray-600 dark:text-gray-400 max-w-md">
                Let's collaborate and build something exceptional together. Reach out anytime.
              </p>
            </div>
            <div className="flex gap-4 justify-start md:justify-end">
              {socialLinksWithUrl.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group size-12 flex items-center justify-center rounded-xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 border border-purple-500/40 text-gray-700 dark:text-gray-200 hover:border-purple-500/80 hover:from-purple-500/40 hover:to-blue-500/40 transition-all duration-300 transform hover:scale-110 hover:shadow-lg hover:shadow-purple-500/20"
                    title={link.label}
                  >
                    <Icon size={22} className="group-hover:text-blue-500 transition-colors" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent mb-8"></div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1">
              <p className="text-sm font-semibold text-gray-800 dark:text-white">
                © 2025 • Souhaib Ouanzar
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Designed & developed with creativity and passion
              </p>
            </div>

            <button
              onClick={scrollToTop}
              className="group size-12 flex items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-110 hover:-translate-y-1"
              title="Back to top"
            >
              <ArrowUp size={22} className="group-hover:animate-bounce" />
            </button>
          </div>
        </div>
      </div>
      <div className="h-px bg-gradient-to-r from-purple-500/0 via-blue-500/50 to-purple-500/0"></div>
    </footer>
  );
};

export default Footer;

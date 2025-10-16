import React, { useState } from 'react';
import { socialLink, navItems } from '../constent/data';
import ToggleTheme from './ToggleTheme';
import { RiMenuLine, RiCloseLine } from '@remixicon/react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const handleClick = () => setIsOpen(!isOpen);

  // Add your social URLs
  const socialLinksWithUrl = [
    { id: 1, icon: socialLink.find(l => l.id === 1).icon, href: 'https://github.com/souhaib-ouanzar', label: 'GitHub' },
    { id: 2, icon: socialLink.find(l => l.id === 2).icon, href: 'https://www.linkedin.com/in/souhaib-ouanzar/', label: 'LinkedIn' },
  ];

  return (
    <header className="fixed top-0 left-0 w-full pt-3 z-40">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between bg-zinc-100/80 rounded-full px-4 py-3 border border-zinc-200 dark:bg-zinc-900 dark:border-zinc-800 backdrop-blur-lg">
          
          {/* Social Icons */}
          <div className="flex items-center gap-3.5">
            {socialLinksWithUrl.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={item.label}
                  className="text-zinc-800 dark:text-zinc-400 hover:text-blue-500 transition-colors"
                >
                  <Icon size={22} />
                </a>
              );
            })}
          </div>

          {/* Mobile Menu */}
          <ul
            className={`lg:hidden absolute top-full right-6 bg-gradient-to-br from-purple-900 to-blue-900 min-w-36 mt-3 rounded-lg p-5 space-y-3 transition-transform origin-top-right ${
              isOpen ? 'scale-y-100' : 'scale-y-0'
            } border border-purple-500/30 shadow-lg`}
          >
            {navItems.map((item) => (
              <li key={item.id} onClick={handleClick}>
                <a
                  href={item.href}
                  className="text-gray-200 hover:text-blue-400 font-medium transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex gap-8 items-center">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className="font-semibold text-zinc-800 dark:text-zinc-400 hover:text-blue-500 transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Buttons */}
          <div className="flex items-center gap-2.5">
            <ToggleTheme />
            <button
              className="lg:hidden text-zinc-800 dark:text-zinc-400 hover:text-blue-500 transition-colors"
              onClick={handleClick}
            >
              {isOpen ? <RiCloseLine /> : <RiMenuLine />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

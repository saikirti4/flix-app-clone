import React, { useState, useEffect, useCallback, useMemo } from 'react';

/**
 * Navbar Component
 * Transparent header that turns opaque on scroll. Uses a pink logo and links.
 */
const Navbar = React.memo(() => {
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll event to change navbar background
  const handleScroll = useCallback(() => {
    if (window.scrollY > 50) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const navLinks = useMemo(() => ([
    { name: 'Home', href: '#' },
    { name: 'Movies', href: '#' },
    { name: 'TV Shows', href: '#' },
  ]), []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-20 transition-colors duration-500 ${
        isScrolled ? 'bg-black/90 shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="flex items-center justify-between h-16 md:h-20 px-4 md:px-8">
        {/* Logo updated to Fuchsia */}
        <div className="text-3xl font-black text-fuchsia-500 tracking-widest cursor-pointer">
          FLIX
        </div>

        {/* Navigation Links (Desktop/Tablet) */}
        <nav className="hidden sm:flex space-x-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              // Hover state updated to Fuchsia
              className="text-white text-lg font-medium hover:text-fuchsia-500 transition-colors duration-200"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Search Icon/Input */}
        <div className="flex items-center space-x-4">
          <button className="text-white p-2 rounded-full hover:bg-gray-800 transition">
            {/* Search Icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
          {/* User Profile/Menu Placeholder updated to Fuchsia */}
          <div className="w-8 h-8 bg-fuchsia-600 rounded-full cursor-pointer hover:ring-2 ring-fuchsia-500 transition" title="Profile" />
        </div>
      </div>
    </header>
  );
});

export default Navbar;

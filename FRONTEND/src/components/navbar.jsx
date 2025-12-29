import React, { useState } from 'react';
import logo from '../assets/imgs/nextGenIT.png.png';
import { FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-gray-200 shadow-md py-2 px-2 sm:px-4 md:px-6 flex justify-between items-center sticky top-0 z-50">
      {/* Logo */}
      <a href="#hero" onClick={closeMenu}>
        <img
          src={logo}
          alt="Logo"
          className="h-10 sm:h-12 md:h-14 object-contain"
        />
      </a>

      {/* Desktop Navigation Links */}
      <nav className="hidden lg:block">
        <ul className="flex space-x-2 xl:space-x-6 text-gray-800 font-bold text-xs sm:text-sm lg:text-base xl:text-lg">
          <li>
            <a
              href="#hero"
              className="hover:text-blue-600 text-gray-900 tracking-widest relative inline-block hover:before:w-full before:absolute before:bottom-0 before:left-1/2 before:bg-blue-600 before:h-[2px] before:w-0 before:transition-all before:duration-300 before:ease-in-out hover:before:left-0"
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#services"
              className="hover:text-blue-600 text-gray-900 tracking-widest relative inline-block hover:before:w-full before:absolute before:bottom-0 before:left-1/2 before:bg-blue-600 before:h-[2px] before:w-0 before:transition-all before:duration-300 before:ease-in-out hover:before:left-0"
            >
              Services
            </a>
          </li>
          <li>
            <a
              href="#technologies"
              className="hover:text-blue-600 text-gray-900 tracking-widest relative inline-block hover:before:w-full before:absolute before:bottom-0 before:left-1/2 before:bg-blue-600 before:h-[2px] before:w-0 before:transition-all before:duration-300 before:ease-in-out hover:before:left-0"
            >
              Technologies
            </a>
          </li>
          <li>
            <a
              href="#benefits"
              className="hover:text-blue-600 text-gray-900 tracking-widest relative inline-block hover:before:w-full before:absolute before:bottom-0 before:left-1/2 before:bg-blue-600 before:h-[2px] before:w-0 before:transition-all before:duration-300 before:ease-in-out hover:before:left-0"
            >
              Benefits
            </a>
          </li>
          <li>
            <a
              href="#about-us"
              className="hover:text-blue-600 text-gray-900 tracking-widest relative inline-block hover:before:w-full before:absolute before:bottom-0 before:left-1/2 before:bg-blue-600 before:h-[2px] before:w-0 before:transition-all before:duration-300 before:ease-in-out hover:before:left-0"
            >
              About Us
            </a>
          </li>
          <li>
            <a
              href="#contact"
              className="hover:text-blue-600 text-gray-900 tracking-widest relative inline-block hover:before:w-full before:absolute before:bottom-0 before:left-1/2 before:bg-blue-600 before:h-[2px] before:w-0 before:transition-all before:duration-300 before:ease-in-out hover:before:left-0"
            >
              Contact Us
            </a>
          </li>
        </ul>
      </nav>

      {/* Hamburger Menu Button */}
      <button
        className="lg:hidden text-gray-800 text-xl sm:text-2xl focus:outline-none p-2"
        onClick={toggleMenu}
        aria-label="Toggle menu"
      >
        {isMenuOpen ? <FaTimes /> : <FaBars />}
      </button>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <nav className="absolute top-full left-0 right-0 bg-gray-200 shadow-lg lg:hidden border-t border-gray-300">
          <ul className="flex flex-col space-y-0 text-gray-800 font-bold text-sm">
            <li>
              <a
                href="#hero"
                onClick={closeMenu}
                className="block px-3 sm:px-4 py-2.5 sm:py-3 hover:bg-blue-100 hover:text-blue-600 border-b border-gray-300 text-gray-900 active:bg-blue-50"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#services"
                onClick={closeMenu}
                className="block px-3 sm:px-4 py-2.5 sm:py-3 hover:bg-blue-100 hover:text-blue-600 border-b border-gray-300 text-gray-900 active:bg-blue-50"
              >
                Services
              </a>
            </li>
            <li>
              <a
                href="#technologies"
                onClick={closeMenu}
                className="block px-3 sm:px-4 py-2.5 sm:py-3 hover:bg-blue-100 hover:text-blue-600 border-b border-gray-300 text-gray-900 active:bg-blue-50"
              >
                Technologies
              </a>
            </li>
            <li>
              <a
                href="#benefits"
                onClick={closeMenu}
                className="block px-3 sm:px-4 py-2.5 sm:py-3 hover:bg-blue-100 hover:text-blue-600 border-b border-gray-300 text-gray-900 active:bg-blue-50"
              >
                Benefits
              </a>
            </li>
            <li>
              <a
                href="#about-us"
                onClick={closeMenu}
                className="block px-3 sm:px-4 py-2.5 sm:py-3 hover:bg-blue-100 hover:text-blue-600 border-b border-gray-300 text-gray-900 active:bg-blue-50"
              >
                About Us
              </a>
            </li>
            <li>
              <a
                href="#contact"
                onClick={closeMenu}
                className="block px-3 sm:px-4 py-2.5 sm:py-3 hover:bg-blue-100 hover:text-blue-600 text-gray-900 active:bg-blue-50"
              >
                Contact Us
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Navbar;

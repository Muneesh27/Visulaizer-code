import React, { useState, useEffect } from 'react';
import { IoMenu, IoClose } from 'react-icons/io5';
import Logo from '../assets/images/colored-logo (2).png';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : 'auto';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isMenuOpen]);

  return (
    <>
      <header className="font-sans text-white bg-gradient-to-b from-black/70 to-black/40 backdrop-blur-sm border-b border-white/20 
        md:fixed md:top-0 md:left-0 md:right-0 md:z-50">
        
        <div className="relative flex items-center justify-between px-4 md:px-8 py-4 max-w-7xl mx-auto">
          {/* Left group */}
          <div className="flex-1">
            <img
              src={Logo}
              alt="RS&C Logo"
              className="h-15 md:h-15 object-contain"
            />
          </div>

          {/* Desktop Nav - Now appears at the LG breakpoint */}
          <nav className="hidden lg:flex items-center space-x-8 lg:space-x-12 text-sm">
            <a href="https://livingbyrs.com/" className="font-light text-gray-200 hover:text-white">HOME</a>
            <a href="https://livingbyrs.com/collections" className="font-light text-gray-200 hover:text-white">THE COLLECTION</a>
            <a href="#" className="font-light text-white border-b border-white">FIND INSPIRATION</a>
            <a href="https://livingbyrs.com/our-story" className="font-light text-gray-200 hover:text-white">OUR STORY</a>
            <a href="https://livingbyrs.com/become-supplier" className="font-light text-gray-200 hover:text-white">JOIN US</a>
          </nav>

          {/* Right group */}
          <div className="flex-1 flex justify-end items-center">
            {/* Partner Access button - Now appears at the LG breakpoint */}
            <a
              href="https://rsgroupco.com/form"
              className="hidden lg:block px-6 py-2 border border-white text-white rounded-md hover:bg-white hover:text-gray-800 transition-colors duration-200 text-sm"
            >
              Partner Access
            </a>

            {/* Mobile Menu Button - Now hides at the LG breakpoint */}
            <div className="lg:hidden">
              <button
                onClick={toggleMenu}
                className="text-white focus:outline-none"
              >
                <IoMenu className="h-8 w-8" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* MOBILE/TABLET MENU - This does not need any changes */}
      <div
        className={`fixed inset-0 bg-[#2D2D2D] z-50 flex flex-col items-center justify-center space-y-6 transition-transform duration-300 ease-in-out ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <button
          onClick={toggleMenu}
          className="absolute top-4 right-4 text-white focus:outline-none"
        >
          <IoClose className="h-8 w-8" />
        </button>
        <a href="https://livingbyrs.com/" className="text-2xl font-light text-white" onClick={toggleMenu}>HOME</a>
        <a href="https://livingbyrs.com/collections" className="text-2xl font-light text-white" onClick={toggleMenu}>THE COLLECTION</a>
        <a href="#" className="text-2xl font-light text-white border-b-2 border-white" onClick={toggleMenu}>FIND INSPIRATION</a>
        <a href="https://livingbyrs.com/our-story" className="text-2xl font-light text-white" onClick={toggleMenu}>OUR STORY</a>
        <a href="https://livingbyrs.com/become-supplier" className="text-2xl font-light text-white" onClick={toggleMenu}>JOIN US</a>
        <a
          href="https://rsgroupco.com/form"
          className="mt-8 px-6 py-2 border border-white text-white rounded-md"
          onClick={toggleMenu}
        >
          Partner Access
        </a>
      </div>
    </>
  );
};

export default App;
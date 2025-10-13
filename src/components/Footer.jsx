import React from "react";
import Logo1 from '../assets/images/Footer1 (1).png';

const Footer = () => {
  return (
    // Changed border-b to border-t to create a top border
    <footer className="bg-white text-gray-800 font-sans border-t border-gray-300">
      {/* Main Footer Section */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 py-12 px-6 border-b border-gray-200">
        
        {/* Logo + Description */}
        <div>
          <img
            src={Logo1} // Replace with your image path
            alt="RS&C Logo"
            className="h-24 md:h-15 object-contain mb-4" // Added margin-bottom for spacing
          />         
          <p className="text-sm leading-relaxed text-gray-600 max-w-xs">
            Premium flooring and surfaces for exceptional spaces. Crafted with
            precision, designed for life.
          </p>
        </div>

        {/* Collections */}
        <div>
          <h3 className="font-semibold text-[22px] text-[#986543] mb-4">Collections</h3>
          <ul className="space-y-4 text-sm text-gray-600">
            <li><a href="https://livingbyrs.com/product/3133" className="hover:text-[#6b6b6b]">Autumn Ember – Straight Plank</a></li>
            <li><a href="https://livingbyrs.com/product/3129" className="hover:text-[#6b6b6b]">Cloud Stone – Straight Plank</a></li>
            <li><a href="https://livingbyrs.com/product/3128" className="hover:text-[#6b6b6b]">Misty Oak – Straight Plank</a></li>
            <li><a href="https://livingbyrs.com/product/6200" className="hover:text-[#6b6b6b]">Parched Oak – Herringbone</a></li>
            <li><a href="https://livingbyrs.com/product/6202" className="hover:text-[#6b6b6b]">Espresso Drift – Herringbone</a></li>
            <li><a href="https://livingbyrs.com/product/2838" className="hover:text-[#6b6b6b]">Winters Whisper – Herringbone</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-semibold text-[22px] text-[#986543] mb-4">Contact</h3>
          <ul className="space-y-4 text-sm text-gray-600">
            <li><a href="https://visualizer.rsgroupco.com/" className="hover:text-[#6b6b6b]">Find a Showroom</a></li>
            <li><a href="https://livingbyrs.com/become-supplier" className="hover:text-[#6b6b6b]">Request Samples</a></li>
            <li><a href="https://livingbyrs.com/become-supplier" className="hover:text-[#6b6b6b]">Design Consultation</a></li>
            <li><a href="https://livingbyrs.com/become-supplier" className="hover:text-[#6b6b6b]">Installation Services</a></li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="font-semibold text-[22px] text-[#986543] mb-4">Company</h3>
          <ul className="space-y-4 text-sm text-gray-600">
            <li><a href="https://livingbyrs.com/our-story" className="hover:text-[#6b6b6b]">About RS</a></li>
            <li><a href="https://livingbyrs.com/our-story" className="hover:text-[#6b6b6b]">Our Story</a></li>
            <li><a href="https://livingbyrs.com/become-supplier" className="hover:text-[#6b6b6b]">Contact</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center py-6 px-6 text-sm text-gray-500 space-y-4 md:space-y-0">
        <p className="text-center md:text-left">
          © 2026 RS Flooring. All rights reserved.
        </p>
        <div className="flex flex-wrap justify-center md:justify-end space-x-6">
          <a href="https://livingbyrs.com/privacy-policy" className="hover:text-[#6b6b6b]">Privacy Policy</a>
          <a href="https://livingbyrs.com/terms-and-conditions" className="hover:text-[#6b6b6b]">Terms of Service</a>
          <a href="https://livingbyrs.com/cookies-Policy" className="hover:text-[#6b6b6b]">Cookie Policy</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
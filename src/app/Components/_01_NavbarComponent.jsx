import Image from 'next/image';
import React from 'react';

export default function _01_NavbarComponent() {
  return (
    <nav className="w-full bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
        {/* Logo */}
        <div className="text-2xl font-extrabold text-blue-600 font-sans tracking-tight">
          NextMerce
        </div>

        {/* Menu Links */}
        <ul className="flex gap-6 text-sm font-medium text-gray-700 font-sans">
          <li className="cursor-pointer hover:text-blue-600 transition-colors">
            Popular
          </li>
          <li className="cursor-pointer hover:text-blue-600 transition-colors">
            Shop
          </li>
          <li className="cursor-pointer hover:text-blue-600 transition-colors">
            Contact
          </li>
          <li className="cursor-pointer hover:text-blue-600 transition-colors">
            Pages
          </li>
          <li className="cursor-pointer hover:text-blue-600 transition-colors">
            Blogs
          </li>
        </ul>

        {/* CTA (Sale) */}
        <div className="flex items-center gap-2 text-red-600 font-semibold font-sans">
          Best Selling
          <span className="bg-red-500 text-white px-2 py-0.5 text-xs rounded-full font-bold">
            SALE
          </span>
        </div>
      </div>
    </nav>
  );
}

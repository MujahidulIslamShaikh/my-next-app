"use client";

import { useState } from "react";
import Link from "next/link";

export default function _04_DropdownComponent({ label, items }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleItemClick = (onClick) => {
    if (onClick) onClick();   // logout jaisa function
    setIsOpen(false);         // dropdown close
  };

  
  return (
    <div className="relative inline-block text-left">
      {/* Dropdown Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="px-4 py-2 bg-gray-700 text-white rounded-md hover:bg-gray-600"
      >
        {label} ▼
      </button>

      {/* Dropdown Items */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-40 bg-white text-black border rounded-md shadow-lg z-50">
          {items.map((item, index) =>
            item.href ? (
              <Link
                key={index}
                href={item.href}
                onClick={() => handleItemClick(item.onClick)}
                className="block px-4 py-2 text-sm hover:bg-gray-100"
              >
                {item.label}
              </Link>
            ) : (
              <button
                key={index}
                onClick={() => handleItemClick(item.onClick)}
                className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
              >
                {item.label}
              </button>
            )
          )}
        </div>
      )}
    </div>
  );
}

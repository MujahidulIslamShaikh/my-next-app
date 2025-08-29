"use client";
import React from "react";

export default function DropdownComponent({ label, items }) {
    return (
        <li className="relative group cursor-pointer font-medium text-gray-700 hover:text-blue-600 transition-colors">
            {/* Label with arrow */}
            <span className="flex items-center gap-1">
                {label}
                <svg
                    className="w-3 h-3 transition-transform duration-200 group-hover:rotate-180"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
            </span>

            {/* Dropdown Menu */}
            <ul className="absolute left-0 top-full mt-0 hidden w-40 rounded-lg bg-white shadow-lg shadow-gray-500/50 z-10 group-hover:block">
                {items.map((item, index) => (
                    <li
                        key={index}
                        className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                    >
                        {item}
                    </li>
                ))}
            </ul>


        </li>
    );
}

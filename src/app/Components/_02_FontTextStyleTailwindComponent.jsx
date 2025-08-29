import Image from 'next/image';
import React from 'react';

export default function _02_FontTextStyleTailwindComponent() {
  return (
    <div className="p-8 space-y-6">
      {/* Heading Fonts */}
      <h1 className="text-4xl font-extrabold tracking-tight text-gray-900">
        Beautiful Heading
      </h1>
      <h2 className="text-2xl font-semibold text-gray-700">
        Sub Heading
      </h2>

      {/* Paragraph Fonts */}
      <p className="text-base text-gray-600 leading-relaxed">
        This is a normal paragraph with Tailwind font styling. You can adjust
        size, weight, spacing and color easily.
      </p>

      {/* Stylish Fonts */}
      <p className="text-lg font-light italic tracking-wide text-indigo-600">
        Elegant light italic text
      </p>

      <p className="text-xl font-mono text-green-700">
        Mono-space developer style font
      </p>

      <p className="text-xl font-serif text-pink-700">
        Serif styled text for classy look
      </p>
    </div>
  );
}

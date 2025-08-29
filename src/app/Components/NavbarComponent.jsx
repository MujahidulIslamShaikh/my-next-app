"use client";
import React from "react";
import { ShoppingCart, Heart, User } from "lucide-react";
import DropdownComponent from "./DropdownComponent";

export default function NavbarComponent() {
  const [catDropdownOpen, setCatDropdownOpen] = React.useState(false);
  const [selectedCategory, setSelectedCategory] = React.useState('All Categories');
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const categories = [
    'Laptop & PC',
    'Watches',
    'Mobile & Tablets',
    'Health & Sports',
    'Home Appliances',
    'Games & Videos',
    'Televisions',
  ];

  return (
    <header className="w-full shadow-sm border-b bg-white">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between px-4 md:px-6 py-3 gap-2 md:gap-0">
        {/* Logo */}
        <div className="flex items-center gap-2 w-full md:w-auto justify-between md:justify-start">
          <span className="bg-blue-600 text-white px-2 py-1 rounded-full font-bold">N</span>
          <h1 className="text-xl font-bold text-gray-800">NextMerce</h1>
        </div>



        <div className="flex flex-col md:flex-row items-center w-full md:flex-1 max-w-2xl md:mx-6 gap-2">
          <div className="relative w-full md:w-auto">
            <button
              type="button"
              className="flex items-center bg-gray-50 rounded-full px-4 py-2 shadow-sm border border-gray-200 font-bold text-gray-800 focus:outline-none min-w-[180px] w-full md:w-auto"
              onClick={() => setCatDropdownOpen((open) => !open)}
            >
              <span className="text-lg text-gray-500 mr-2">
                <svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='currentColor' className='w-5 h-5'><path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M4 6h16M4 12h16M4 18h16' /></svg>
              </span>
              {selectedCategory}
              <span className="ml-2 text-gray-400">
                <svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='currentColor' className={`w-4 h-4 transition-transform duration-200 ${catDropdownOpen ? 'rotate-180' : ''}`}><path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M19 9l-7 7-7-7' /></svg>
              </span>
            </button>
            {catDropdownOpen && (
              <ul className="absolute left-0 mt-2 w-full md:w-56 rounded-xl bg-white shadow-lg border z-20 py-2 text-gray-700 animate-fade-in">
                {categories.map((cat) => (
                  <li
                    key={cat}
                    className="px-5 py-2 cursor-pointer hover:bg-gray-100 rounded-lg"
                    onClick={() => { setSelectedCategory(cat); setCatDropdownOpen(false); }}
                  >
                    {cat}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="flex items-center bg-gray-50 rounded-full px-4 py-2 shadow-sm border border-gray-200 flex-1 w-full mt-2 md:mt-0">
            <input
              type="text"
              placeholder="I am shopping for..."
              className="bg-transparent flex-1 font-medium text-gray-700 focus:outline-none border-none"
            />
            <span className="text-gray-400 ml-2">
              <svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='currentColor' className='w-5 h-5'><circle cx='11' cy='11' r='8' stroke='currentColor' strokeWidth='2' fill='none' /><path stroke='currentColor' strokeWidth='2' strokeLinecap='round' d='M21 21l-4.35-4.35' /></svg>
            </span>
          </div>
        </div>

        {/* Account / Wishlist / Cart */}
        <div className="flex items-center gap-4 md:gap-6 mt-2 md:mt-0 w-full md:w-auto justify-end">
          <div className="flex items-center gap-1 cursor-pointer text-sm text-gray-600">
            <User className="w-5 h-5" />
            <span className="hidden sm:inline">Sign In / Register</span>
          </div>
          <div className="relative cursor-pointer">
            <Heart className="w-6 h-6" />
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1 rounded-full">
              0
            </span>
          </div>
          <div className="relative cursor-pointer">
            <ShoppingCart className="w-6 h-6" />
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1 rounded-full">
              0
            </span>
          </div>
        </div>
      </div>

      {/* Mobile Menu Toggle */}
      <nav className="w-full bg-white border-t">
        <div className="max-w-7xl mx-auto font-medium font-sans flex items-center justify-between px-4 md:px-6 py-2 text-sm text-gray-700">
          <button className="md:hidden p-2 rounded text-gray-700" onClick={() => setMobileMenuOpen((open) => !open)} aria-label="Open menu">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <div className="hidden md:flex items-center gap-2 text-red-600 font-medium">
            Best Selling
            <span className="bg-red-500 text-white px-2 py-0.5 text-xs rounded-full">
              SALE
            </span>
          </div>
        </div>
        {/* Desktop Menu */}
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          {/* Desktop Menu */}
          <ul className="hidden md:flex gap-6 items-center py-2">
            <li className="cursor-pointer hover:text-blue-600">Popular</li>
            <li className="cursor-pointer hover:text-blue-600">Shop</li>
            <li className="cursor-pointer hover:text-blue-600">Contact</li>

            <DropdownComponent
              label="Pages"
              items={["About Us", "FAQ", "Pricing", "404 Page"]}
            />

            <DropdownComponent
              label="Blogs"
              items={["About Us", "FAQ", "Pricing", "404 Page"]}
            />


          </ul>
        </div>
        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden w-full bg-white border-t">
            <ul className="flex flex-col gap-2 py-2 px-4">
              <li className="cursor-pointer hover:text-blue-600">Popular</li>
              <li className="cursor-pointer hover:text-blue-600">Shop</li>
              <li className="cursor-pointer hover:text-blue-600">Contact</li>
              <DropdownComponent
                label="Pages"
                items={["About Us", "FAQ", "Pricing", "404 Page"]}
                mobile
              />
              <DropdownComponent
                label="Blogs"
                items={["About Us", "FAQ", "Pricing", "404 Page"]}
                mobile
              />
            </ul>
            <div className="flex items-center gap-2 text-red-600 font-medium px-4 pb-2">
              Best Selling
              <span className="bg-red-500 text-white px-2 py-0.5 text-xs rounded-full">
                SALE
              </span>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}










// "use client";

// import DropdownComponent from "./DropdownComponent";

// export default function NavbarComponent() {
//   const handleLogout = () => {
//     console.log("Logout clicked!");
//     // yaha dispatch(logout()) bhi kar sakte ho
//   };

//   return (
//     <nav className="flex justify-between items-center px-6 py-4 bg-gray-800 text-white">
//       <div className="text-lg font-bold">MyApp</div>

//       <DropdownComponent
//         label="Account"
//         items={[
//           { label: "Profile", href: "/profile" },  // direct redirect
//           { label: "Settings", href: "/settings" },
//           { label: "Logout", onClick: handleLogout, href: "/login" }, // pehle logout then redirect
//         ]}
//       />
//     </nav>
//   );
// }








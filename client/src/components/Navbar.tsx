import React from "react";

function Navbar() {
  return (
    <div className="flex items-center justify-between px-6 py-4 bg-gray-500">
      <img
        src="/blogify.webp"
        alt="Blogify Logo"
        width="150"
        height="150"
      />

      <button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-10 rounded-lg transition-all duration-300 cursor-pointer shadow-md">
        Login
      </button>
    </div>
  );
}

export default Navbar;
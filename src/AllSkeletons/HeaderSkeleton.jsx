import React from "react";

export default function HeaderSkeleton() {
  return (
    <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-md border-b shadow-sm animate-pulse">

      <div className="flex items-center justify-between px-4 md:px-6 py-4 max-w-7xl mx-auto">

        {/* 🔥 Logo */}
        <div className="h-6 w-28 bg-gray-200 rounded"></div>

        {/* 🔥 Navigation */}
        <div className="hidden md:flex gap-6 items-center">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-4 w-14 bg-gray-200 rounded"></div>
          ))}
        </div>

        {/* 🔥 Search */}
        <div className="hidden lg:flex flex-1 max-w-md mx-4">
          <div className="h-10 w-full bg-gray-200 rounded-full"></div>
        </div>

        {/* 🔥 Right Section */}
        <div className="flex items-center gap-4 md:gap-5">

          {/* Wishlist */}
          <div className="h-6 w-6 bg-gray-200 rounded-full"></div>

          {/* Cart */}
          <div className="h-6 w-6 bg-gray-200 rounded-full"></div>

          {/* Login */}
          <div className="hidden md:block h-8 w-16 bg-gray-200 rounded-lg"></div>

          {/* Signup */}
          <div className="hidden md:block h-8 w-20 bg-gray-200 rounded-lg"></div>

          {/* Mobile Menu */}
          <div className="md:hidden h-6 w-6 bg-gray-200 rounded"></div>

        </div>

      </div>

      {/* 🔥 Mobile Skeleton Menu */}
      <div className="md:hidden px-6 pb-6 flex flex-col gap-4 border-t pt-4 bg-white">

        {/* Search */}
        <div className="h-10 w-full bg-gray-200 rounded-lg"></div>

        {/* Links */}
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-4 w-24 bg-gray-200 rounded"></div>
        ))}

        {/* Buttons */}
        <div className="flex gap-3 mt-2">
          <div className="h-10 w-full bg-gray-200 rounded-lg"></div>
          <div className="h-10 w-full bg-gray-200 rounded-lg"></div>
        </div>

      </div>

    </header>
  );
}
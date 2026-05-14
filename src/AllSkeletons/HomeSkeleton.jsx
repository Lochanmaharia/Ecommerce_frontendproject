import React from "react";

export default function HomeSkeleton() {
  return (
    <div className="animate-pulse">

      {/* 🔥 HERO SKELETON */}
      <div className="w-full h-[250px] md:h-[350px] bg-gray-200 rounded-xl mb-10"></div>

      {/* 🔥 CATEGORY SECTIONS */}
      <div className="max-w-7xl mx-auto px-4 md:px-6">

        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="mb-12">

            {/* Title + Button */}
            <div className="flex justify-between items-center mb-6">

              <div className="h-6 w-40 bg-gray-200 rounded"></div>

              <div className="h-4 w-20 bg-gray-200 rounded"></div>

            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

              {Array.from({ length: 4 }).map((_, j) => (
                <div
                  key={j}
                  className="bg-white p-4 rounded-xl shadow-sm"
                >

                  {/* Image */}
                  <div className="w-full h-[120px] bg-gray-200 rounded mb-3"></div>

                  {/* Title */}
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>

                  {/* Price */}
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>

                </div>
              ))}

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}
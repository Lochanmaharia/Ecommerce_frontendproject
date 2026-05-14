import React from "react";

export default function StoreSkeleton() {
  return (
    <section className="max-w-7xl mx-auto px-4 md:px-6 py-10 animate-pulse">

      {/* 🔥 TITLE */}
      <div className="mb-10 text-center">
        <div className="h-8 w-60 bg-gray-200 mx-auto rounded mb-3"></div>
        <div className="h-4 w-80 bg-gray-200 mx-auto rounded"></div>
      </div>

      {/* 🔥 LAYOUT */}
      <div className="flex flex-col lg:flex-row gap-6">

        {/* 🔥 SIDEBAR */}
        <div className="hidden lg:block w-64 bg-white p-4 rounded-xl shadow-sm h-fit">

          <div className="h-5 w-28 bg-gray-200 rounded mb-4"></div>

          <div className="space-y-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-4 w-full bg-gray-200 rounded"></div>
            ))}
          </div>

        </div>

        {/* 🔥 MOBILE CATEGORY */}
        <div className="lg:hidden flex gap-3 overflow-x-auto pb-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-8 w-20 bg-gray-200 rounded-full"></div>
          ))}
        </div>

        {/* 🔥 PRODUCTS */}
        <div className="flex-1">

          {/* 🔥 TOP BAR */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">

            <div className="h-6 w-40 bg-gray-200 rounded"></div>

            <div className="flex items-center gap-3">
              <div className="h-4 w-32 bg-gray-200 rounded hidden sm:block"></div>
              <div className="h-10 w-32 bg-gray-200 rounded-full"></div>
            </div>

          </div>

          {/* 🔥 GRID */}
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">

            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="bg-white p-4 rounded-xl shadow-sm">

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

      </div>

    </section>
  );
}
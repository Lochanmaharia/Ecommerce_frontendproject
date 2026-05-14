import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

export default function HeroSection() {

  const images = [
    "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop"
  ];

  const [current, setCurrent] = useState(0);

  // 🔥 Auto Slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 2000); // 3 sec

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">

      {/* 🔥 Background Images */}
      {images.map((img, index) => (
        <img
          key={index}
          src={img}
          alt="hero"
          className={`absolute w-full h-full object-cover transition-opacity duration-1000 
            ${index === current ? "opacity-100 scale-105" : "opacity-0"}`}
        />
      ))}

      {/* 🔥 Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/70" />

      {/* 🔥 Content */}
      <div className="relative z-10 text-center text-white px-4 md:px-6 max-w-3xl">

        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
          Upgrade Your Style
        </h1>

        <p className="mt-4 text-gray-200 text-sm sm:text-base md:text-lg leading-relaxed">
          Discover premium fashion and lifestyle products with exclusive
          deals crafted just for you.
        </p>

        {/* 🔥 Buttons */}
        <div className="flex gap-4 mt-6 justify-center">

          <Link to="/store">
            <button className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 rounded-lg font-medium hover:opacity-90 transition shadow-lg">
              Shop Now
            </button>
          </Link>

          <Link to="/store">
            <button className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-black transition">
              Explore
            </button>
          </Link>

        </div>

      </div>

      {/* 🔥 Bottom Blur */}
      <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-black/70 to-transparent" />

    </section>
  );
}
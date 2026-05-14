import { Facebook, Twitter, Instagram, Youtube } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-950 to-black text-gray-400">

      {/* MAIN */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

        {/* BRAND */}
        <div>
          <h2 className="text-2xl font-extrabold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent mb-4">
            ShopEase
          </h2>

          <p className="text-sm leading-relaxed text-gray-400">
            Discover premium products at unbeatable prices. Shop smarter with
            curated collections and exclusive deals.
          </p>

          {/* SOCIAL */}
          <div className="flex gap-3 mt-6">

            <div className="p-2 bg-gray-800 rounded-lg hover:scale-110 hover:bg-blue-600 transition cursor-pointer">
              <Facebook size={18} />
            </div>

            <div className="p-2 bg-gray-800 rounded-lg hover:scale-110 hover:bg-sky-500 transition cursor-pointer">
              <Twitter size={18} />
            </div>

            <div className="p-2 bg-gray-800 rounded-lg hover:scale-110 hover:bg-gradient-to-r from-[#f58529] via-[#dd2a7b] to-[#8134af] transition cursor-pointer">
              <Instagram size={18} />
            </div>

            <div className="p-2 bg-gray-800 rounded-lg hover:scale-110 hover:bg-red-500 transition cursor-pointer">
              <Youtube size={18} />
            </div>

          </div>
        </div>

        {/* LINKS */}
        <div>
          <h3 className="text-white font-semibold mb-4">Quick Links</h3>

          <ul className="space-y-3 text-sm">
            <li><Link to="/" className="hover:text-white hover:translate-x-1 transition inline-block">Home</Link></li>
            <li><Link to="/store" className="hover:text-white hover:translate-x-1 transition inline-block">Shop</Link></li>
            <li><Link to="/about" className="hover:text-white hover:translate-x-1 transition inline-block">About</Link></li>
            <li><Link to="/contact" className="hover:text-white hover:translate-x-1 transition inline-block">Contact</Link></li>
          </ul>
        </div>

        {/* CUSTOMER */}
        <div>
          <h3 className="text-white font-semibold mb-4">Customer Service</h3>

          <ul className="space-y-3 text-sm">
            <li><span className="hover:text-white hover:translate-x-1 transition inline-block cursor-pointer">Contact Us</span></li>
            <li><span className="hover:text-white hover:translate-x-1 transition inline-block cursor-pointer">Order Tracking</span></li>
            <li><span className="hover:text-white hover:translate-x-1 transition inline-block cursor-pointer">Returns</span></li>
            <li><span className="hover:text-white hover:translate-x-1 transition inline-block cursor-pointer">FAQs</span></li>
          </ul>
        </div>

        {/* NEWSLETTER */}
        <div>
          <h3 className="text-white font-semibold mb-4">Newsletter</h3>

          <p className="text-sm mb-4 text-gray-400">
            Subscribe to get updates, offers & exclusive deals.
          </p>

          <div className="flex overflow-hidden rounded-lg border border-gray-700">

            <input
              type="email"
              placeholder="Your email"
              className="w-full px-4 py-2 bg-gray-800 outline-none text-sm"
            />

            <button className="bg-gradient-to-r from-blue-600 to-purple-600 px-5 text-white hover:opacity-90 transition">
              Subscribe
            </button>

          </div>

        </div>
      </div>

      {/* 🔥 DIVIDER */}
      <div className="border-t border-gray-800"></div>

      {/* BOTTOM */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-5 flex flex-col md:flex-row justify-between items-center gap-3 text-sm text-gray-500">

        <p>
          © {new Date().getFullYear()} ShopEase. All rights reserved.
        </p>

        {/* EXTRA LINKS */}
        <div className="flex gap-4">
          <span className="hover:text-white cursor-pointer">Privacy Policy</span>
          <span className="hover:text-white cursor-pointer">Terms</span>
        </div>

      </div>

    </footer>
  );
}
import { useContext, useState } from "react";
import { ShoppingCart, Menu, X, Search } from "lucide-react";
import { FaRegHeart } from "react-icons/fa";
import { NavLink, Link } from "react-router-dom";
import { StoreContext } from "../Context/Context";
import HeaderSkeleton from "../AllSkeletons/HeaderSkeleton";

export default function Header() {
  const { cart, wishlist } = useContext(StoreContext);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navClass = ({ isActive }) =>
    isActive
      ? "text-blue-600 font-bold bg-blue-100 px-2 py-1 rounded-xl"
      : "text-gray-800 hover:text-blue-600 transition";

  return (
    <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-md border-b shadow-sm">

      <div className="flex items-center justify-between px-4 md:px-6 py-4 max-w-7xl mx-auto">

        {/* Logo */}
        <NavLink
          to="/"
          className="text-2xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
        >
          ShopEase
        </NavLink>

        {/* Navigation */}
        <nav className="hidden md:flex gap-6 items-center text-sm">
          <NavLink to="/" className={navClass}>Home</NavLink>
          <NavLink to="/about" className={navClass}>About</NavLink>
          <NavLink to="/store" className={navClass}>Store</NavLink>
          <NavLink to="/contact" className={navClass}>Contact</NavLink>
        </nav>

        {/* Search */}
        <div className="hidden lg:flex flex-1 max-w-md items-center bg-gray-100 rounded-full px-4 py-2 mx-4 focus-within:ring-2 focus-within:ring-blue-500">
          <Search size={18} className="text-gray-400 mr-2" />
          <input
            type="text"
            placeholder="Search products..."
            className="bg-transparent outline-none w-full text-sm"
          />
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4 md:gap-5">

          {/* Wishlist */}
          <Link to="/wishlist">
            <div className="relative group cursor-pointer">
              <FaRegHeart className="text-gray-700 text-xl group-hover:text-pink-500 transition" />
              {wishlist.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs px-1.5 rounded-full">
                  {wishlist.length}
                </span>
              )}
            </div>
          </Link>

          {/* Cart */}
          <Link to="/cart">
            <div className="relative group cursor-pointer">
              <ShoppingCart className="text-gray-700 group-hover:text-blue-600 transition" />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs px-1.5 rounded-full">
                  {cart.length}
                </span>
              )}
            </div>
          </Link>

          {/* Auth Buttons */}
          <Link to="/login">
            <button className="hidden md:block px-4 py-2 text-sm border rounded-lg hover:bg-gray-100 transition">
              Login
            </button>
          </Link>

          <Link to="/signup">
            <button className="hidden md:block px-4 py-2 text-sm bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:opacity-90 transition">
              Sign Up
            </button>
          </Link>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X /> : <Menu />}
          </button>

        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden px-6 pb-6 flex flex-col gap-4 border-t pt-4 bg-white animate-slideDown">

          {/* Search */}
          <div className="flex items-center bg-gray-100 rounded-lg px-3 py-2">
            <Search size={18} className="text-gray-400 mr-2" />
            <input
              type="text"
              placeholder="Search..."
              className="bg-transparent outline-none w-full"
            />
          </div>

          <NavLink to="/" className={navClass}>Home</NavLink>
          <NavLink to="/about" className={navClass}>About</NavLink>
          <NavLink to="/store" className={navClass}>Store</NavLink>
          <NavLink to="/contact" className={navClass}>Contact</NavLink>

          <div className="flex gap-3 mt-2">
            <Link to="/login">
              <button className="border px-4 py-2 rounded-lg w-full">
                Login
              </button>
            </Link>
            <Link to="/signup">
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg w-full">
                Sign Up
              </button>
            </Link>
          </div>

        </div>
      )}
    </header>
  );
}
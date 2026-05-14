import { ShoppingCart, Heart } from "lucide-react";
import { useContext } from "react";
import { Link } from "react-router-dom";
import { StoreContext } from "../Context/Context";

export default function ProductCard({ image, title, price, discount, id }) {

  const { wishlist, addToCart, addToWishlist, removeFromWishlist } =
    useContext(StoreContext);

  const discountedPrice = discount
    ? (price - price * (discount / 100)).toFixed(2)
    : price;

  const isWishlisted = wishlist.some((item) => item.id === id);

  return (
    <div className="group bg-white rounded-2xl border border-gray-100 hover:shadow-xl transition duration-300 overflow-hidden">

      {/* IMAGE */}
      <div className="relative overflow-hidden">

        {/* CLICKABLE IMAGE */}
        <Link to={`/overview/${id}`}>
          <img
            src={image}
            alt={title}
            className="h-52 w-full object-cover group-hover:scale-110 transition duration-500"
          />
        </Link>

        {/* FIXED OVERLAY (click block nahi karega) */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition duration-300 pointer-events-none" />

        {/* DISCOUNT */}
        {discount && (
          <span className="absolute top-3 left-3 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs px-2 py-1 rounded-md font-semibold shadow">
            {discount}% OFF
          </span>
        )}

        {/* WISHLIST */}
        <button
          onClick={() =>
            isWishlisted
              ? removeFromWishlist(id)
              : addToWishlist({ image, title, price, discount, id })
          }
          className="absolute top-3 right-3 bg-white/90 backdrop-blur p-2 rounded-full shadow hover:scale-110 transition"
        >
          <Heart
            size={16}
            className={`transition ${
              isWishlisted
                ? "text-pink-500 fill-pink-500 scale-110"
                : "text-gray-600"
            }`}
          />
        </button>

      </div>

      {/* CONTENT */}
      <div className="p-4">

        {/* TITLE */}
        <h3 className="font-semibold text-gray-800 text-sm md:text-base line-clamp-1 group-hover:text-blue-600 transition">
          {title}
        </h3>

        {/* PRICE */}
        <div className="flex items-center gap-2 mt-2">
          <span className="text-lg font-bold text-gray-900">
            ${discountedPrice}
          </span>

          {discount && (
            <span className="text-sm text-gray-400 line-through">
              ${price}
            </span>
          )}
        </div>

        {/* ADD TO CART */}
        <button
          onClick={() =>
            addToCart({ image, title, price, discount, id, qty: 1 })
          }
          className="mt-4 w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2.5 rounded-lg font-medium hover:opacity-90 transition shadow-md hover:shadow-lg"
        >
          <ShoppingCart size={18} />
          Add to Cart
        </button>

      </div>
    </div>
  );
}
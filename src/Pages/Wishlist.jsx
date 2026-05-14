import { useContext } from "react";
import { StoreContext } from "../Context/Context";
import { ShoppingCart, Trash2 } from "lucide-react";

export default function Wishlist() {

  const { wishlist, removeFromWishlist, moveToCart } = useContext(StoreContext);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-12">

      {/* Title */}
      <h1 className="text-3xl md:text-4xl font-bold mb-10">
        ❤️ My Wishlist
      </h1>

      {/* EMPTY STATE */}
      {wishlist.length === 0 ? (
        <div className="text-center py-20">

          <h2 className="text-2xl font-semibold mb-3">
            Your Wishlist is Empty 💔
          </h2>

          <p className="text-gray-500">
            Browse products and add your favorites here.
          </p>

        </div>
      ) : (

        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">

          {wishlist.map((item) => (

            <div
              key={item.id}
              className="group bg-white rounded-2xl border border-gray-100 hover:shadow-xl transition p-4"
            >

              {/* Image */}
              <div className="relative overflow-hidden rounded-xl">

                <img
                  src={item.image || item.thumbnail}
                  alt={item.title}
                  className="h-48 w-full object-cover rounded-xl group-hover:scale-110 transition duration-500"
                />

                {/* Remove Button */}
                <button
                  onClick={() => removeFromWishlist(item.id)}
                  className="absolute top-3 right-3 bg-white p-2 rounded-full shadow hover:bg-gray-100 transition"
                >
                  <Trash2 size={16} className="text-red-500" />
                </button>

              </div>

              {/* Info */}
              <h3 className="mt-4 font-semibold text-gray-800 line-clamp-1">
                {item.title}
              </h3>

              <p className="text-lg font-bold text-gray-900 mt-2">
                ${item.price}
              </p>

              {/* Actions */}
              <div className="flex gap-2 mt-4">

                <button
                  onClick={() => moveToCart(item)}
                  className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 rounded-lg hover:opacity-90 transition text-sm"
                >
                  <ShoppingCart size={16} />
                  Add to Cart
                </button>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}
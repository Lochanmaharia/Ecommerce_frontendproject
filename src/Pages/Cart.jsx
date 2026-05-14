import { useContext } from "react";
import { StoreContext } from "../Context/Context";

export default function Cart() {

  const { cart, removeFromCart, changeQty, cartTotal } = useContext(StoreContext);

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-10">

      {/* Title */}
      <h1 className="text-3xl md:text-4xl font-bold mb-10">
        🛒 Shopping Cart
      </h1>

      {/* EMPTY STATE */}
      {cart.length === 0 ? (
        <div className="text-center py-20">
          <h2 className="text-2xl font-semibold mb-3">
            Your Cart is Empty 🛒
          </h2>
          <p className="text-gray-500">
            Add some products to get started.
          </p>
        </div>
      ) : (

        <>
          {/* ITEMS */}
          <div className="space-y-6">

            {cart.map((item) => (
              <div
                key={item.id}
                className="group flex flex-col md:flex-row md:items-center justify-between gap-6 border rounded-xl p-4 hover:shadow-lg transition duration-300 bg-white"
              >

                {/* LEFT */}
                <div className="flex items-center gap-4 md:w-1/3">

                  <div className="overflow-hidden rounded-lg">
                    <img
                      src={item.image || item.thumbnail}   
                      alt={item.title}
                      className="w-20 h-20 object-cover group-hover:scale-110 transition duration-300"
                    />
                  </div>

                  <div>
                    <h2 className="font-semibold text-lg line-clamp-1">
                      {item.title}
                    </h2>

                    <p className="text-gray-500 text-sm mt-1">
                      ${item.price}
                    </p>
                  </div>

                </div>

                {/* QTY */}
                <div className="flex items-center gap-3 bg-gray-100 px-3 py-2 rounded-lg">

                  <button
                    onClick={() => changeQty("dec", item.id)}
                    className="w-8 h-8 flex items-center justify-center border rounded hover:bg-gray-200 transition"
                  >
                    -
                  </button>

                  <span className="font-medium w-6 text-center">
                    {item.qty}
                  </span>

                  <button
                    onClick={() => changeQty("inc", item.id)}
                    className="w-8 h-8 flex items-center justify-center border rounded hover:bg-gray-200 transition"
                  >
                    +
                  </button>

                </div>

                {/* RIGHT */}
                <div className="flex items-center justify-between md:justify-end gap-6 w-full md:w-auto">

                  <p className="font-semibold text-lg text-gray-900">
                    ${(item.price * item.qty).toFixed(2)}
                  </p>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 hover:text-red-600 hover:underline text-sm transition"
                  >
                    Remove
                  </button>

                </div>

              </div>
            ))}

          </div>

          {/* TOTAL */}
          <div className="mt-12 border-t pt-6 flex flex-col md:flex-row items-center justify-between gap-4">

            <h2 className="text-2xl font-bold">
              Total: <span className="text-blue-600">${cartTotal}</span>
            </h2>

            <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-xl font-medium hover:opacity-90 transition shadow-md hover:shadow-lg">
              Proceed to Checkout
            </button>

          </div>
        </>
      )}

    </div>
  );
}
import { useState, useEffect, useContext } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { Star, Heart, ShoppingCart } from "lucide-react";
import { StoreContext } from "../Context/Context";

export default function ProductDetails() {

  const { id } = useParams();
  const { wishlist,addToCart, addToWishlist } = useContext(StoreContext);

  const [product, setProduct] = useState(null);
  const [activeImg, setActiveImg] = useState("");

  useEffect(() => {
    axios
      .get(`https://dummyjson.com/products/${id}`)
      .then((res) => {
        setProduct(res.data);
        setActiveImg(res.data.thumbnail);
      })
      .catch(() => setProduct(null));
  }, [id]);

  if (!product) {
    return <div className="text-center p-10 text-gray-500">Loading...</div>;
  }

  const discountPrice = (
    product.price -
    (product.price * product.discountPercentage) / 100
  ).toFixed(2);

  const isWishlisted = wishlist.some(
    (item) => item.id === product?.id
  );

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-12">

      <div className="grid lg:grid-cols-2 gap-12 items-start">

        {/* 🔥 IMAGE SECTION */}
        <div>

          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <img
              src={activeImg}
              alt={product.title}
              className="w-full h-[400px] object-contain rounded-xl"
            />
          </div>

          {/* Thumbnails */}
          <div className="flex gap-3 mt-4 overflow-x-auto">
            {product.images?.map((img, i) => (
              <img
                key={i}
                src={img}
                alt=""
                onClick={() => setActiveImg(img)}
                className={`w-20 h-20 object-cover rounded-lg border cursor-pointer transition
                  ${activeImg === img ? "border-blue-600" : ""}`}
              />
            ))}
          </div>

        </div>

        {/* 🔥 INFO SECTION */}
        <div className="space-y-4">

          <h1 className="text-3xl md:text-4xl font-bold">
            {product.title}
          </h1>

          <p className="text-gray-600 leading-relaxed">
            {product.description}
          </p>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <Star className="text-yellow-500 fill-yellow-500" size={18} />
            <span className="font-semibold">{product.rating}</span>
            <span className="text-gray-500 text-sm">
              ({product.reviews?.length} Reviews)
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-4 mt-3">
            <span className="text-3xl font-bold text-green-600">
              ${discountPrice}
            </span>

            <span className="line-through text-gray-400">
              ${product.price}
            </span>

            <span className="text-red-500 font-medium text-sm">
              {product.discountPercentage}% OFF
            </span>
          </div>

          {/* Extra Info */}
          <div className="text-sm text-gray-700 space-y-1">
            <p>Stock: <span className="font-medium">{product.stock}</span></p>
            <p>Brand: <span className="font-medium">{product.brand}</span></p>
            <p>SKU: <span className="font-medium">{product.sku}</span></p>
          </div>

          {/* Shipping Box */}
          <div className="bg-gray-50 border rounded-xl p-4 space-y-1 text-sm">
            <p>🚚 {product.shippingInformation}</p>
            <p>🛡 {product.warrantyInformation}</p>
            <p>🔁 {product.returnPolicy}</p>
          </div>

          {/* 🔥 BUTTONS */}
          <div className="flex gap-4 pt-4">

            <button
              onClick={() => addToCart({ ...product, qty: 1 })}
              className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 transition shadow-md"
            >
              <ShoppingCart size={18} />
              Add to Cart
            </button>

            <button
              onClick={() => {
                isWishlisted
                  ? removeFromWishlist(product.id)
                  : addToWishlist({
                    id: product.id,
                    image: product.thumbnail,
                    title: product.title,
                    price: product.price,
                    discount: product.discountPercentage,
                  });
              }}
              className="p-3 rounded-full bg-gray-100 hover:bg-gray-200 transition"
            >
              <Heart
                size={20}
                className={`transition ${isWishlisted
                    ? "text-pink-500 fill-pink-500 scale-110"
                    : "text-gray-600"
                  }`}
              />
            </button>

          </div>

        </div>

      </div>

      {/* 🔥 REVIEWS */}
      <div className="mt-16">

        <h2 className="text-2xl font-bold mb-6">
          Customer Reviews
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {product.reviews?.map((review, index) => (
            <div
              key={index}
              className="p-5 bg-white border rounded-xl shadow-sm hover:shadow-md transition"
            >

              <p className="font-semibold">
                {review.reviewerName}
              </p>

              <p className="text-yellow-500 text-sm mt-1">
                ⭐ {review.rating}
              </p>

              <p className="text-gray-600 mt-2 text-sm">
                {review.comment}
              </p>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
}
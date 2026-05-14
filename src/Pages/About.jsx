import { Link } from "react-router-dom";

export default function About() {
  return (
    <section className="max-w-7xl mx-auto px-4 md:px-6 py-16">

      {/* 🔥 HERO TITLE */}
      <div className="text-center mb-16">

        <h1 className="text-3xl md:text-5xl font-bold">
          About{" "}
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            ShopEase
          </span>
        </h1>

        <p className="text-gray-600 mt-4 max-w-2xl mx-auto leading-relaxed">
          ShopEase is your trusted online store for the latest fashion,
          electronics and lifestyle products. We aim to deliver the best
          quality products at affordable prices.
        </p>

      </div>

      {/* 🔥 MAIN SECTION */}
      <div className="grid md:grid-cols-2 gap-12 items-center">

        {/* Image */}
        <div className="overflow-hidden rounded-2xl shadow-lg group">
          <img
            src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d"
            alt="about"
            className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
          />
        </div>

        {/* Text */}
        <div>

          <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">
            Who We Are
          </h2>

          <p className="mt-4 text-gray-600 leading-relaxed">
            At ShopEase, we believe shopping should be simple, fast and
            enjoyable. Our platform provides a wide range of products
            carefully selected to meet your everyday needs.
          </p>

          <p className="mt-4 text-gray-600 leading-relaxed">
            Our mission is to bring quality products and amazing deals
            to customers around the world while ensuring a smooth and
            secure shopping experience.
          </p>

          <Link to="/store">
            <button className="mt-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:opacity-90 transition shadow-md hover:shadow-lg">
              Explore Store →
            </button>
          </Link>

        </div>

      </div>

      {/* 🔥 FEATURES */}
      <div className="grid md:grid-cols-3 gap-8 mt-20">

        <div className="bg-white p-6 rounded-2xl text-center shadow-sm hover:shadow-lg transition">
          <h3 className="text-lg font-semibold">Quality Products</h3>
          <p className="text-gray-600 mt-2 text-sm">
            Carefully curated items to ensure top-notch quality.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl text-center shadow-sm hover:shadow-lg transition">
          <h3 className="text-lg font-semibold">Fast Delivery</h3>
          <p className="text-gray-600 mt-2 text-sm">
            Quick and reliable shipping for all your orders.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl text-center shadow-sm hover:shadow-lg transition">
          <h3 className="text-lg font-semibold">Secure Payment</h3>
          <p className="text-gray-600 mt-2 text-sm">
            Safe and secure payment methods for peace of mind.
          </p>
        </div>

      </div>

      {/* 🔥 EXTRA CTA SECTION */}
      <div className="mt-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl p-10 text-center">

        <h2 className="text-2xl md:text-3xl font-bold">
          Ready to start shopping?
        </h2>

        <p className="mt-3 text-sm md:text-base text-gray-100">
          Discover amazing products and deals today.
        </p>

        <Link to="/store">
          <button className="mt-6 bg-white text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition">
            Go to Store
          </button>
        </Link>

      </div>

    </section>
  );
}
import React, { useEffect, useState } from "react";
import axios from "axios";
import Hero from "../Components/Hero";
import ProductCard from "../Components/ProductCard";
import { Link } from "react-router-dom";

function Home() {

  const [categories, setCategories] = useState([]);
  const [categoryProducts, setCategoryProducts] = useState({});
  const [loading, setLoading] = useState(true);

  // 🔥 Get Categories
  const getCategories = async () => {
    try {
      const res = await axios.get("https://dummyjson.com/products/categories");
      setCategories(res.data);
    } catch {
      setCategories([]);
    }
  };

  // 🔥 Get Products Category-wise
  const getCategoryProducts = async () => {
    setLoading(true);

    try {
      const selectedCategories = categories.slice(0, 4);

      const requests = selectedCategories.map((cat) =>
        axios.get(`https://dummyjson.com/products/category/${cat.slug}`)
      );

      const responses = await Promise.all(requests);

      const data = {};

      responses.forEach((res, index) => {
        const catSlug = selectedCategories[index].slug;
        data[catSlug] = res.data.products.slice(0, 4);
      });

      setCategoryProducts(data);

    } catch {
      setCategoryProducts({});
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getCategories();
  }, []);

  useEffect(() => {
    if (categories.length > 0) {
      getCategoryProducts();
    }
  }, [categories]);

  return (
    <>
      {/* 🔥 HERO */}
      {loading ? (
        <div className="w-full h-[250px] md:h-[350px] bg-gray-200 animate-pulse rounded-xl mb-10"></div>
      ) : (
        <Hero />
      )}

      {/* 🔥 CATEGORY PRODUCTS */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-14">

        {loading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="mb-12 animate-pulse">

              {/* Title */}
              <div className="flex justify-between items-center mb-6">
                <div className="h-6 w-40 bg-gray-200 rounded"></div>
                <div className="h-4 w-20 bg-gray-200 rounded"></div>
              </div>

              {/* Skeleton Slider */}
              <div className="flex gap-6 overflow-x-auto pb-2">
                {Array.from({ length: 4 }).map((_, j) => (
                  <div key={j} className="w-[260px] bg-white p-4 rounded-xl shadow-sm">
                    <div className="w-full h-[120px] bg-gray-200 rounded mb-3"></div>
                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  </div>
                ))}
              </div>

            </div>
          ))
        ) : (
          Object.keys(categoryProducts).map((cat, index) => (

            <div key={index} className="mb-12">

              {/* Title */}
              <div className="flex justify-between items-center mb-6">

                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                  {cat.replace("-", " ").toUpperCase()}
                </h2>

                <Link
                  to={`/store/${cat}`}
                  className="text-blue-600 font-medium hover:underline"
                >
                  View All →
                </Link>

              </div>

              {/* 🔥 SLIDER (BIG CARDS) */}
              <div className="flex gap-6 overflow-x-auto scrollbar-hide pb-2">

                {categoryProducts[cat]?.map((prod) => (
                  <div
                    key={prod.id}
                    className="w-[260px] md:w-[280px] flex-shrink-0"
                  >
                    <ProductCard
                      id={prod.id}
                      image={prod.thumbnail}
                      title={prod.title}
                      price={prod.price}
                      discount={prod.discountPercentage}
                    />
                  </div>
                ))}

              </div>

            </div>

          ))
        )}

      </section>

      {/* 🔥 CTA */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-14">

        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">

          <div>
            <h2 className="text-2xl md:text-3xl font-bold">
              Special Offer 🔥
            </h2>

            <p className="mt-2 text-sm md:text-base text-gray-100">
              Get up to 50% off on selected items. Limited time only!
            </p>
          </div>

          <Link to="/store">
            <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition">
              Shop Now
            </button>
          </Link>

        </div>

      </section>
    </>
  );
}

export default Home;
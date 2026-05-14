import axios from "axios";
import ProductCard from "../Components/ProductCard";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ProductSkeleton from "../AllSkeletons/ProductSkeleton";

export default function Store() {

  const { slug } = useParams();

  const [product, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [limit, setLimit] = useState(30);

  function getProducts() {

    let API = `https://dummyjson.com/products?limit=${limit}`;

    if (slug) {
      API = `https://dummyjson.com/products/category/${slug}`;
    }

    setLoading(true);

    axios.get(API)
      .then((res) => setProducts(res.data.products))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }

  function getCategories() {
    axios.get("https://dummyjson.com/products/categories")
      .then((res) => setCategories(res.data))
      .catch(() => setCategories([]));
  }

  useEffect(() => {
    getProducts();
  }, [slug, limit]);

  useEffect(() => {
    getCategories();
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-4 md:px-6 py-10">

      {/* Title */}
      <div className="mb-10 text-center">
        <h1 className="text-3xl md:text-4xl font-bold">
          Welcome to{" "}
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            ShopEase
          </span>
        </h1>
        <p className="text-gray-500 mt-2">
          Browse our latest products
        </p>
      </div>

      {/* Layout */}
      <div className="flex flex-col lg:flex-row gap-6">

        {/* 🔥 DESKTOP SIDEBAR */}
        <div className="hidden lg:block w-64 bg-white p-4 rounded-xl shadow-sm h-fit">

          <h2 className="font-semibold mb-4">Categories</h2>

          <ul className="space-y-2 text-sm">

            <Link to="/store">
              <li className={`px-3 py-2 rounded-lg cursor-pointer transition
                ${!slug ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white" : "hover:bg-gray-100"}`}>
                All
              </li>
            </Link>

            {categories.map((cat, index) => (
              <Link key={index} to={`/store/${cat.slug}`}>
                <li className={`px-3 py-2 rounded-lg cursor-pointer transition
                  ${slug === cat.slug
                    ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                    : "hover:bg-gray-100"}`}>
                  {cat.name}
                </li>
              </Link>
            ))}

          </ul>
        </div>

        {/* 🔥 MOBILE CATEGORY SCROLL */}
        <div className="lg:hidden flex gap-3 overflow-x-auto pb-2">

          <Link to="/store">
            <button className={`px-4 py-2 rounded-full text-sm whitespace-nowrap
              ${!slug ? "bg-blue-600 text-white" : "bg-gray-100"}`}>
              All
            </button>
          </Link>

          {categories.map((cat, index) => (
            <Link key={index} to={`/store/${cat.slug}`}>
              <button className={`px-4 py-2 rounded-full text-sm whitespace-nowrap
                ${slug === cat.slug
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100"}`}>
                {cat.name}
              </button>
            </Link>
          ))}

        </div>

        {/* PRODUCTS */}
        <div className="flex-1">


          {/* 🔥 TOP BAR */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">

            {/* Title */}
            <h2 className="text-xl font-bold text-gray-800 tracking-wide">
              {slug
                ? slug.replace("-", " ").toUpperCase()
                : "ALL PRODUCTS"}
            </h2>

            {/* Right Controls */}
            <div className="flex items-center gap-3">

              <span className="text-sm text-gray-500 hidden sm:block">
                Items per products:
              </span>

              <select
                className="border border-gray-300 bg-white rounded-full px-4 py-2 text-sm 
                 outline-none focus:ring-2 focus:ring-green-500 
                 hover:border-green-500 transition"
                value={limit}
                onChange={(e) => setLimit(Number(e.target.value))}
              >
                <option value={30}>30 items</option>
                <option value={60}>60 items</option>
                <option value={90}>90 items</option>
                <option value={120}>120 items</option>
              </select>

            </div>
          </div>

          {/* GRID */}
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">

            {loading
              ? Array.from({ length: 8 }).map((_, i) => (
                <ProductSkeleton key={i} />
              ))
              : product.map((prod) => (
                <ProductCard
                  key={prod.id}
                  id={prod.id}
                  image={prod.thumbnail}
                  title={prod.title}
                  price={prod.price}
                  discount={prod.discountPercentage}
                />
              ))}

          </div>

        </div>

      </div>

    </section>
  );
}

import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useCart } from "../context/CartcContext";
import Navbar from "../components/Navbar";
import Productdata from "../datas/Productdata";
import { Heart, Search } from "lucide-react";

const Product = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  // Read category from URL
  const [searchParams] = useSearchParams();

  const [searchTerm, setSearchTerm] = useState("");

  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get("category") || "all"
  );

  // Update category when URL changes
  useEffect(() => {
    setSelectedCategory(searchParams.get("category") || "all");
  }, [searchParams]);

  // Search and Category Filtering
  const filteredProducts = Productdata.filter((product) => {
    const searchValue = searchTerm.toLowerCase();

    const matchesSearch =
      product.name.toLowerCase().includes(searchValue) ||
      product.category.toLowerCase().includes(searchValue) ||
      (product.weight || "").toLowerCase().includes(searchValue) ||
      (product.type || "").toLowerCase().includes(searchValue) ||
      (product.flavour || "").toLowerCase().includes(searchValue);

    const matchesCategory =
      selectedCategory === "all" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-[#F5F7F2] px-5 py-10 md:px-12">

        {/* Heading and Filters */}
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <p className="text-sm font-semibold uppercase tracking-[4px] text-[#65B515]">
              Potential Store
            </p>

            <h1 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">
              Our Products<span className="text-[#8BEA20]">.</span>
            </h1>
          </div>

          {/* Category and Search */}
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">

            {/* Category Filter */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-700 outline-none transition-all duration-300 hover:border-[#8BEA20] focus:border-[#8BEA20] focus:shadow-[0_0_0_3px_rgba(139,234,32,0.15)] sm:w-[190px]"
            >
              <option value="all">All Categories</option>
              <option value="protein">Protein</option>
              <option value="creatine">Creatine</option>
              <option value="preworkout">Pre-Workout</option>
              <option value="meal">Meal & Nutrition</option>
              <option value="merch">Merchandise</option>
              <option value="shoes">Shoes</option>
            </select>

            {/* Search Bar */}
            <div className="group flex w-full items-center gap-3 rounded-xl border border-gray-300 bg-white px-4 py-3 transition-all duration-300 hover:border-[#8BEA20] hover:shadow-md focus-within:border-[#8BEA20] focus-within:shadow-[0_0_0_3px_rgba(139,234,32,0.15)] sm:max-w-[350px]">

              <Search
                size={20}
                className="text-gray-400 transition-colors group-focus-within:text-[#65B515]"
              />

              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search products..."
                className="w-full bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
              />
            </div>
          </div>
        </div>

        {/* Product Count */}
        <p className="mb-5 text-sm text-gray-500">
          Showing {filteredProducts.length} products
        </p>

        {/* Product Grid */}
        <div className="grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group flex min-h-[410px] w-full max-w-[300px] flex-col overflow-hidden rounded-xl border border-gray-100 bg-white p-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#8BEA20]/60 hover:shadow-[0_10px_30px_rgba(139,234,32,0.12)]"
            >

              {/* Image Section */}
              <div className="relative h-[165px] shrink-0 overflow-hidden rounded-lg bg-white">

                <button
                  className="absolute right-1 top-1 z-10 rounded-full bg-white p-1.5 text-gray-700 shadow-sm transition hover:bg-[#8BEA20] hover:text-black"
                  aria-label="Add to wishlist"
                >
                  <Heart size={19} />
                </button>

                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Product Information */}
              <div className="mt-3 flex flex-1 flex-col">

                <div>
                  <h2 className="line-clamp-2 min-h-[40px] text-[15px] font-semibold leading-5 text-gray-900">
                    {product.name}
                  </h2>

                  <p className="mt-1 min-h-[20px] text-sm text-gray-700">
                    {product.weight}
                    {product.type && ` · ${product.type}`}
                    {product.flavour && ` · ${product.flavour}`}
                  </p>

                  {/* Price */}
                  <div className="mt-3 flex flex-wrap items-center gap-2">

                    <span className="text-sm font-bold text-gray-900">
                      ₹{product.offerPrice}
                    </span>

                    {product.discount > 0 && (
                      <>
                        <span className="text-xs text-gray-400 line-through">
                          ₹{product.price}
                        </span>

                        <span className="text-xs font-semibold text-green-600">
                          {product.discount}% off
                        </span>
                      </>
                    )}
                  </div>
                </div>

                {/* Buttons */}
                <div className="mt-auto pt-4">

                  <button
                    onClick={() => {
                      addToCart(product);
                      alert("Product added to cart!");
                    }}
                    className="w-full rounded-lg bg-[#8BEA20] py-3 text-sm font-bold text-gray-900 transition duration-300 hover:bg-[#75d414]"
                  >
                    ADD TO CART
                  </button>

                  <button
                    onClick={() => navigate(`/products/${product.id}`)}
                    className="mt-2 w-full rounded-lg border border-gray-300 py-3 text-sm font-bold text-gray-800 transition duration-300 hover:border-[#8BEA20] hover:bg-[#8BEA20]/10"
                  >
                    VIEW DETAILS
                  </button>

                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Search Results */}
        {filteredProducts.length === 0 && (
          <div className="py-16 text-center">

            <Search size={35} className="mx-auto mb-3 text-gray-400" />

            <h2 className="text-xl font-semibold text-gray-800">
              No products found
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Try another product name or category.
            </p>

          </div>
        )}

      </div>
    </>
  );
};

export default Product;

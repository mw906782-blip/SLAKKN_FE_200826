
import Navbar from "../components/Navbar";
import Productdata from "../datas/Productdata";
import { Heart, ShoppingCart, Eye } from "lucide-react";

const Product = () => {
  return (<>
    <Navbar/>
    <div className="min-h-screen bg-[#F5F7F2] px-5 py-10 md:px-12">
      

      {/* Page Heading */}
      <div className="mb-8">
        <p className="mb-2 text-sm font-semibold uppercase tracking-[4px] text-[#8BEA20]">
          Potential Store
        </p>

        <h1 className="text-3xl font-bold text-gray-900 md:text-5xl">
          Our Products<span className="text-[#8BEA20]">.</span>
        </h1>

        <p className="mt-3 text-gray-500">
          Discover products to fuel your performance.
        </p>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">

        {Productdata.map((product) => (

          <div
            key={product.id}
            className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#8BEA20]/50 hover:shadow-[0_10px_30px_rgba(139,234,32,0.10)]"
          >

            {/* Image Section */}
            <div className="relative m-2 overflow-hidden rounded-xl bg-white">

              {/* Discount Badge */}
              {product.discount > 0 && (
                <span className="absolute left-2 top-2 z-10 rounded-md bg-[#8BEA20] px-2 py-1 text-[10px] font-bold text-black">
                  {product.discount}% OFF
                </span>
              )}

              {/* Wishlist */}
              <button
                className="absolute right-2 top-2 z-10 rounded-full bg-white p-2 text-black shadow-sm transition hover:bg-[#8BEA20]"
                aria-label="Add to wishlist"
              >
                <Heart size={16} />
              </button>

              {/* Product Image */}
              <img
                src={product.image}
                alt={product.name}
                className="h-40 w-full cursor-pointer object-contain p-3 transition-transform duration-500 group-hover:scale-105 sm:h-48"
              />

            </div>

            {/* Product Information */}
            <div className="px-3 pb-4 sm:px-4">

              <p className="mb-1 text-[10px] font-medium uppercase tracking-wider text-[#65B515]">
                {product.category}
              </p>

              <h2 className="min-h-10 text-sm font-semibold text-gray-900 sm:text-base">
                {product.name}
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                {product.weight}
                {product.flavour && ` · ${product.flavour}`}
              </p>

              {/* Price */}
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="text-base font-bold text-gray-900 sm:text-lg">
                  ₹{product.offerPrice}
                </span>

                {product.discount > 0 && (
                  <span className="text-xs text-gray-400 line-through">
                    ₹{product.price}
                  </span>
                )}
              </div>

              {/* Buttons */}
              <div className="mt-4 grid grid-cols-2 gap-2">

                <button
                  className="flex items-center justify-center gap-1 rounded-lg bg-[#8BEA20] px-1 py-2.5 text-[11px] font-bold text-black transition hover:bg-[#75cf16] sm:gap-2 sm:text-xs"
                >
                  <ShoppingCart size={14} />
                  Add to Cart
                </button>

                <button
                  className="flex items-center justify-center gap-1 rounded-lg border border-gray-300 px-1 py-2.5 text-[11px] font-semibold text-gray-800 transition hover:border-[#8BEA20] hover:text-[#65B515] sm:gap-2 sm:text-xs"
                >
                  <Eye size={14} />
                  View Details
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>
    </div>
  </>);
  
};

export default Product;

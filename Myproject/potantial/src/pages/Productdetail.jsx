
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ShoppingCart } from "lucide-react";
import Navbar from "../components/Navbar";
import Productdata from "../datas/Productdata";
import { useCart } from "../context/CartcContext";

const Productdetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { addToCart } = useCart();

  const product = Productdata.find((item) => String(item.id) === id);

  // Get four related products from the same category
  const relatedProducts = Productdata
    .filter(
      (item) =>
        item.category === product?.category &&
        item.id !== product?.id
    )
    .slice(0, 8);

  if (!product) {
    return (
      <>
        <Navbar />

        <div className="flex min-h-screen flex-col items-center justify-center bg-[#F5F7F2]">
          <h1 className="text-2xl font-bold text-gray-800">
            Product Not Found
          </h1>

          <button
            onClick={() => navigate("/products")}
            className="mt-5 rounded-lg bg-[#8BEA20] px-6 py-3 font-bold"
          >
            Back to Products
          </button>
        </div>
      </>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
    alert("Product added to cart!");
  };

  const handleBuyNow = () => {
    addToCart(product);
    navigate("/cart");
  };

  const getVariantLabel = () => {
    if (product.category === "merch") {
      return "Design / Colour";
    }

    if (product.category === "shoes") {
      return "Colour";
    }

    return "Flavour";
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-[#F5F7F2] px-5 py-10 md:px-12">

        <button
          onClick={() => navigate("/products")}
          className="mb-8 flex items-center gap-2 font-semibold text-gray-700 hover:text-black"
        >
          <ArrowLeft size={20} />
          Back to Products
        </button>

        {/* MAIN PRODUCT DETAILS */}
        <div className="mx-auto grid max-w-6xl gap-10 rounded-2xl bg-white p-6 shadow-sm md:grid-cols-2 md:p-10">

          {/* Product Image */}
          <div className="flex min-h-[350px] items-center justify-center rounded-xl bg-white p-6">
            <img
              src={product.image}
              alt={product.name}
              className="max-h-[400px] w-full object-contain"
            />
          </div>

          {/* Product Information */}
          <div className="flex flex-col justify-center">

            <p className="mb-3 w-fit rounded-full bg-[#8BEA20]/20 px-4 py-2 text-sm font-bold capitalize text-gray-800">
              {product.category}
            </p>

            <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">
              {product.name}
            </h1>

            {/* Product Price */}
            <div className="mt-5 flex items-center gap-3">
              <span className="text-3xl font-bold text-gray-900">
                ₹{product.offerPrice}
              </span>

              {product.price > product.offerPrice && (
                <>
                  <span className="text-lg text-gray-400 line-through">
                    ₹{product.price}
                  </span>

                  <span className="rounded-md bg-[#8BEA20]/20 px-3 py-1 text-sm font-bold text-green-800">
                    {product.discount}% OFF
                  </span>
                </>
              )}
            </div>

            {/* Product Details */}
            <div className="my-6 space-y-3 border-y border-gray-200 py-5 text-gray-700">

              {product.weight && (
                <p>
                  <span className="font-bold">Weight / Size:</span>{" "}
                  {product.weight}
                </p>
              )}

              {product.type && (
                <p>
                  <span className="font-bold">Type:</span> {product.type}
                </p>
              )}

              {product.flavour && (
                <p>
                  <span className="font-bold">{getVariantLabel()}:</span>{" "}
                  {product.flavour}
                </p>
              )}

            </div>

            {/* Product Description */}
            <h2 className="mb-2 text-xl font-bold text-gray-900">
              Product Description
            </h2>

            <p className="mb-8 leading-7 text-gray-600">
              {product.description ||
                `Explore ${product.name} from Potential. Check the product details and choose the option that suits your needs.`}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col gap-4 sm:flex-row">

              <button
                onClick={handleAddToCart}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg border-2 border-[#8BEA20] px-5 py-4 font-bold text-gray-900 transition hover:bg-[#8BEA20]/20"
              >
                <ShoppingCart size={20} />
                ADD TO CART
              </button>

              <button
                onClick={handleBuyNow}
                className="flex-1 rounded-lg bg-[#8BEA20] px-5 py-4 font-bold text-gray-900 transition hover:bg-[#75d414]"
              >
                BUY NOW
              </button>

            </div>
          </div>
        </div>

        {/* RELATED PRODUCTS SECTION */}
        <section className="mx-auto mt-16 max-w-6xl">

          <h2 className="mb-8 text-2xl font-bold text-gray-900">
            You May Also Like
          </h2>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {relatedProducts.map((item) => (
              <div
                key={item.id}
                className="overflow-hidden rounded-xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >

                {/* Related Product Image */}
                <div className="flex h-56 items-center justify-center bg-white p-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-contain"
                  />
                </div>

                {/* Related Product Information */}
                <div className="p-4">

                  <p className="mb-2 text-sm capitalize text-gray-500">
                    {item.category}
                  </p>

                  <h3 className="mb-3 font-bold text-gray-900">
                    {item.name}
                  </h3>

                  {/* Price */}
                  <div className="mb-4 flex items-center gap-2">

                    <span className="text-lg font-bold">
                      ₹{item.offerPrice}
                    </span>

                    {item.price > item.offerPrice && (
                      <span className="text-sm text-gray-400 line-through">
                        ₹{item.price}
                      </span>
                    )}

                  </div>

                  {/* View Details Button */}
                  <button
                    onClick={() => navigate(`/products/${item.id}`)}
                    className="w-full rounded-lg bg-[#8BEA20] px-4 py-3 font-bold text-gray-900 transition hover:bg-[#75d414]"
                  >
                    VIEW DETAILS
                  </button>

                </div>
              </div>
            ))}

          </div>
        </section>

      </div>
    </>
  );
};

export default Productdetails;

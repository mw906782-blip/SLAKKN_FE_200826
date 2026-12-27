
import { useNavigate } from "react-router-dom";
import { Trash2, ArrowLeft } from "lucide-react";
import Navbar from "../components/Navbar";
import { useCart } from "../context/CartcContext";

const Cart = () => {
  const navigate = useNavigate();

  const { cartItems, removeFromCart, clearCart } = useCart();

  const totalPrice = cartItems.reduce(
    (total, item) =>
      total + Number(item.offerPrice ?? item.price) * item.quantity,
    0
  );

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-[#F5F7F2] px-5 py-10 md:px-12">
        <h1 className="mb-8 text-3xl font-bold text-gray-900">
          My Cart
        </h1>

        {cartItems.length === 0 ? (
          <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
            <h2 className="text-2xl font-bold text-gray-800">
              Your cart is empty
            </h2>

            <p className="mt-3 text-gray-500">
              Add some products to your cart to get started.
            </p>

            <button
              onClick={() => navigate("/products")}
              className="mt-6 rounded-lg bg-[#8BEA20] px-6 py-3 font-bold"
            >
              CONTINUE SHOPPING
            </button>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_320px]">

            {/* Cart Products */}
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-5 rounded-xl bg-white p-5 shadow-sm sm:flex-row sm:items-center"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-32 w-full rounded-lg bg-[#F5F7F2] object-contain sm:w-32"
                  />

                  <div className="flex-1">
                    <h2 className="text-lg font-bold text-gray-900">
                      {item.name}
                    </h2>

                    <p className="mt-2 text-gray-500">
                      Quantity: {item.quantity}
                    </p>

                    <p className="mt-2 font-bold text-gray-900">
                      ₹
                      {Number(
                        item.offerPrice ?? item.price
                      ).toLocaleString("en-IN")}
                    </p>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="flex items-center gap-2 font-semibold text-red-500 hover:text-red-700"
                  >
                    <Trash2 size={18} />
                    Remove
                  </button>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="h-fit rounded-xl bg-white p-6 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900">
                Order Summary
              </h2>

              <div className="mt-5 flex justify-between border-b border-gray-200 pb-4">
                <span className="text-gray-600">
                  Total Items
                </span>

                <span className="font-semibold">
                  {cartItems.reduce(
                    (total, item) => total + item.quantity,
                    0
                  )}
                </span>
              </div>

              <div className="mt-4 flex justify-between">
                <span className="font-bold text-gray-900">
                  Total Price
                </span>

                <span className="text-xl font-bold text-gray-900">
                  ₹{totalPrice.toLocaleString("en-IN")}
                </span>
              </div>

              {/* Proceed to Payment */}
              <button
                onClick={() => navigate("/payment")}
                className="mt-7 w-full rounded-lg bg-[#8BEA20] px-5 py-4 font-bold transition hover:bg-[#75d414]"
              >
                PROCEED TO CHECKOUT
              </button>

              <button
                onClick={clearCart}
                className="mt-4 w-full rounded-lg border border-gray-300 px-5 py-3 font-semibold text-gray-700 hover:bg-gray-100"
              >
                CLEAR CART
              </button>
            </div>
          </div>
        )}

        <button
          onClick={() => navigate("/products")}
          className="mt-8 flex items-center gap-2 font-semibold text-gray-700 hover:text-black"
        >
          <ArrowLeft size={20} />
          Continue Shopping
        </button>
      </div>
    </>
  );
};

export default Cart;

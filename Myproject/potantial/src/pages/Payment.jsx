import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ShieldCheck,
  CreditCard,
  Banknote,
  Smartphone,
  MapPin,
  Package,
  CheckCircle2,
} from "lucide-react";

import Navbar from "../components/Navbar";
import { useCart } from "../context/CartcContext";

const Payment = () => {
  const navigate = useNavigate();

  const { cartItems, clearCart } = useCart();

  const [deliveryData, setDeliveryData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    pincode: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("cod");

  const subtotal = cartItems.reduce(
    (total, item) =>
      total + Number(item.offerPrice ?? item.price) * item.quantity,
    0,
  );

  const deliveryCharge = subtotal >= 1000 ? 0 : 50;
  const totalAmount = subtotal + deliveryCharge;

  const handleChange = (e) => {
    setDeliveryData({
      ...deliveryData,
      [e.target.name]: e.target.value,
    });
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      navigate("/products");
      return;
    }

    alert(
      `Order placed successfully!\nTotal Amount: ₹${totalAmount}\nPayment Method: ${paymentMethod.toUpperCase()}`,
    );

    clearCart();
    navigate("/products");
  };

  const inputStyle =
    "w-full rounded-lg border border-gray-200 bg-[#FAFAFA] px-4 py-3.5 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#8BEA20] focus:bg-white";

  if (cartItems.length === 0) {
    return (
      <>
        <Navbar />

        <div className="flex min-h-screen flex-col items-center justify-center bg-[#F5F7F2] px-5 text-center">
          <Package size={55} className="text-gray-400" />

          <h1 className="mt-5 text-3xl font-black text-gray-900">
            Your Cart Is Empty
          </h1>

          <p className="mt-3 text-gray-500">
            Add some products before proceeding to checkout.
          </p>

          <button
            onClick={() => navigate("/products")}
            className="mt-7 rounded-lg bg-[#8BEA20] px-7 py-3.5 font-bold text-gray-900 transition hover:bg-[#75d414]"
          >
            EXPLORE PRODUCTS
          </button>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-[#F5F7F2] px-5 py-12 md:px-12">
        <div className="mx-auto max-w-6xl">
          {/* Page Heading */}
          <div className="mb-10">
            <button
              onClick={() => navigate("/cart")}
              className="mb-7 flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-black"
            >
              <ArrowLeft size={18} />
              Back to Cart
            </button>

            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-green-700">
              Potential Store
            </p>

            <h1 className="text-3xl font-black tracking-tight text-gray-900 md:text-5xl">
              CHECKOUT
            </h1>

            <p className="mt-3 text-sm text-gray-500">
              Complete your information and confirm your order.
            </p>
          </div>

          {/* Checkout Steps */}
          <div className="mb-10 flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-5 py-5">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="text-green-600" size={20} />
              <span className="text-sm font-bold text-gray-900">Cart</span>
            </div>

            <div className="h-px flex-1 bg-gray-200"></div>

            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#8BEA20] text-xs font-black">
                02
              </span>
              <span className="text-sm font-bold text-gray-900">Checkout</span>
            </div>

            <div className="h-px flex-1 bg-gray-200"></div>

            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-100 text-xs font-bold text-gray-500">
                03
              </span>
              <span className="hidden text-sm font-semibold text-gray-400 sm:block">
                Confirmation
              </span>
            </div>
          </div>

          <form onSubmit={handlePlaceOrder}>
            <div className="grid items-start gap-8 lg:grid-cols-[1fr_370px]">
              {/* LEFT SIDE */}
              <div className="space-y-7">
                {/* Delivery Information */}
                <div className="rounded-xl border border-gray-200 bg-white p-6 md:p-8">
                  <div className="mb-7 flex items-center gap-4">
                    <div className="rounded-lg bg-[#8BEA20]/20 p-3">
                      <MapPin size={23} />
                    </div>

                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-gray-400">
                        Step 01
                      </p>

                      <h2 className="mt-1 text-xl font-black text-gray-900">
                        Delivery Information
                      </h2>
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-gray-700">
                        Full Name
                      </label>

                      <input
                        type="text"
                        name="name"
                        value={deliveryData.name}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        required
                        className={inputStyle}
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-semibold text-gray-700">
                        Phone Number
                      </label>

                      <input
                        type="tel"
                        name="phone"
                        value={deliveryData.phone}
                        onChange={handleChange}
                        placeholder="10-digit mobile number"
                        pattern="[0-9]{10}"
                        maxLength={10}
                        required
                        className={inputStyle}
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="mb-2 block text-sm font-semibold text-gray-700">
                        Email Address
                      </label>

                      <input
                        type="email"
                        name="email"
                        value={deliveryData.email}
                        onChange={handleChange}
                        placeholder="Enter your email address"
                        required
                        className={inputStyle}
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="mb-2 block text-sm font-semibold text-gray-700">
                        Complete Address
                      </label>

                      <textarea
                        name="address"
                        value={deliveryData.address}
                        onChange={handleChange}
                        placeholder="House number, street, area..."
                        rows="3"
                        required
                        className={`${inputStyle} resize-none`}
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-semibold text-gray-700">
                        City
                      </label>

                      <input
                        type="text"
                        name="city"
                        value={deliveryData.city}
                        onChange={handleChange}
                        placeholder="Enter city"
                        required
                        className={inputStyle}
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-semibold text-gray-700">
                        PIN Code
                      </label>

                      <input
                        type="text"
                        name="pincode"
                        value={deliveryData.pincode}
                        onChange={handleChange}
                        placeholder="6-digit PIN code"
                        pattern="[0-9]{6}"
                        maxLength={6}
                        required
                        className={inputStyle}
                      />
                    </div>
                  </div>
                </div>

                {/* Payment Method */}
                <div className="rounded-xl border border-gray-200 bg-white p-6 md:p-8">
                  <div className="mb-7 flex items-center gap-4">
                    <div className="rounded-lg bg-[#8BEA20]/20 p-3">
                      <CreditCard size={23} />
                    </div>

                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-gray-400">
                        Step 02
                      </p>

                      <h2 className="mt-1 text-xl font-black text-gray-900">
                        Payment Method
                      </h2>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {/* COD */}
                    <label
                      className={`flex cursor-pointer items-center gap-4 rounded-xl border p-5 transition ${
                        paymentMethod === "cod"
                          ? "border-[#8BEA20] bg-[#8BEA20]/5"
                          : "border-gray-200 hover:border-gray-400"
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value="cod"
                        checked={paymentMethod === "cod"}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="accent-[#8BEA20]"
                      />

                      <Banknote size={25} className="text-gray-700" />

                      <div className="flex-1">
                        <p className="font-bold text-gray-900">
                          Cash on Delivery
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          Pay when your order arrives.
                        </p>
                      </div>

                      {paymentMethod === "cod" && (
                        <CheckCircle2 className="text-green-600" size={20} />
                      )}
                    </label>

                    {/* UPI */}
                    <label
                      className={`flex cursor-pointer items-center gap-4 rounded-xl border p-5 transition ${
                        paymentMethod === "upi"
                          ? "border-[#8BEA20] bg-[#8BEA20]/5"
                          : "border-gray-200 hover:border-gray-400"
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value="upi"
                        checked={paymentMethod === "upi"}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="accent-[#8BEA20]"
                      />

                      <Smartphone size={25} className="text-gray-700" />

                      <div className="flex-1">
                        <p className="font-bold text-gray-900">UPI Payment</p>

                        <p className="mt-1 text-xs text-gray-500">
                          Google Pay, PhonePe and Paytm.
                        </p>
                      </div>

                      {paymentMethod === "upi" && (
                        <CheckCircle2 className="text-green-600" size={20} />
                      )}
                    </label>

                    {/* Card */}
                    <label
                      className={`flex cursor-pointer items-center gap-4 rounded-xl border p-5 transition ${
                        paymentMethod === "card"
                          ? "border-[#8BEA20] bg-[#8BEA20]/5"
                          : "border-gray-200 hover:border-gray-400"
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value="card"
                        checked={paymentMethod === "card"}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="accent-[#8BEA20]"
                      />

                      <CreditCard size={25} className="text-gray-700" />

                      <div className="flex-1">
                        <p className="font-bold text-gray-900">
                          Debit / Credit Card
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          Visa, Mastercard and more.
                        </p>
                      </div>

                      {paymentMethod === "card" && (
                        <CheckCircle2 className="text-green-600" size={20} />
                      )}
                    </label>
                  </div>

                  <div className="mt-6 rounded-lg bg-gray-50 p-4 text-xs leading-6 text-gray-500">
                    Payment methods are currently for demonstration. No actual
                    payment will be collected.
                  </div>
                </div>
              </div>

              {/* RIGHT SIDE - ORDER SUMMARY */}
              <div className="h-fit rounded-xl border border-gray-200 bg-white p-6 md:p-7 lg:sticky lg:top-24">
                <h2 className="text-xl font-black text-gray-900">
                  Order Summary
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                  Review your selected products.
                </p>

                <div className="my-6 border-t border-gray-200"></div>

                <div className="space-y-5">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex items-center gap-4">
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-[#F5F7F2] p-2">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-contain"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="truncate text-sm font-bold text-gray-900">
                          {item.name}
                        </h3>

                        <p className="mt-1 text-xs text-gray-500">
                          Qty: {item.quantity}
                        </p>
                      </div>

                      <p className="text-sm font-bold text-gray-900">
                        ₹
                        {(
                          Number(item.offerPrice ?? item.price) * item.quantity
                        ).toLocaleString("en-IN")}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="my-6 border-t border-gray-200"></div>

                <div className="space-y-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Subtotal</span>

                    <span className="font-semibold text-gray-900">
                      ₹{subtotal.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-500">Delivery Charge</span>

                    <span className="font-semibold text-gray-900">
                      {deliveryCharge === 0 ? "FREE" : `₹${deliveryCharge}`}
                    </span>
                  </div>
                </div>

                <div className="my-6 border-t border-gray-200"></div>

                <div className="flex items-center justify-between">
                  <span className="font-bold text-gray-900">Total Amount</span>

                  <span className="text-2xl font-black text-gray-900">
                    ₹{totalAmount.toLocaleString("en-IN")}
                  </span>
                </div>

                <button
                  type="submit"
                  className="mt-7 w-full rounded-lg bg-[#8BEA20] px-5 py-4 text-sm font-black tracking-wide text-gray-900 transition hover:bg-[#75d414] hover:shadow-md"
                >
                  PLACE ORDER
                </button>

                <div className="mt-5 flex items-center justify-center gap-2 text-xs text-gray-500">
                  <ShieldCheck size={17} className="text-green-700" />
                  Secure Checkout Experience
                </div>

                <p className="mt-5 text-center text-xs leading-5 text-gray-400">
                  By placing your order, you agree to our store terms and
                  conditions.
                </p>
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default Payment;

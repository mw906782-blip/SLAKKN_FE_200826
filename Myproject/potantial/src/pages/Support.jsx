import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

import {
  Package,
  Dumbbell,
  CreditCard,
  RefreshCcw,
  ChevronDown,
  ArrowRight,
  MessageCircle,
  Mail,
  Headphones,
  HelpCircle,
} from "lucide-react";

const Support = () => {
  const navigate = useNavigate();

  const [activeFAQ, setActiveFAQ] = useState(null);

  // Support Categories
  const supportCategories = [
    {
      icon: Package,
      title: "Orders & Tracking",
      description: "Get help with your orders and delivery updates.",
    },
    {
      icon: Dumbbell,
      title: "Product Assistance",
      description: "Find information about our fitness products.",
    },
    {
      icon: CreditCard,
      title: "Payments",
      description: "Get assistance with payment-related questions.",
    },
    {
      icon: RefreshCcw,
      title: "Returns & Refunds",
      description: "Find guidance about returns and refunds.",
    },
  ];

  // Frequently Asked Questions
  const faqs = [
    {
      question: "How can I place an order?",
      answer:
        "Browse our product catalogue, select your preferred product, and add it to your cart. Follow the checkout process to complete your order.",
    },
    {
      question: "How can I track my order?",
      answer:
        "Once order tracking is available, you can use your order details to check its delivery status. Contact our support team if you need assistance.",
    },
    {
      question: "How do I choose the right product?",
      answer:
        "Explore our product categories and read the product descriptions, details, and specifications before making your choice.",
    },
    {
      question: "Can I cancel or return my order?",
      answer:
        "Cancellation and return eligibility depends on the applicable store policy. Please contact our support team for assistance.",
    },
    {
      question: "What payment methods are accepted?",
      answer:
        "Available payment methods will be displayed during checkout. Choose from the options provided at the time of purchase.",
    },
    {
      question: "How can I contact customer support?",
      answer:
        "You can reach our team through the contact section. Share your question and relevant order details so we can assist you.",
    },
  ];

  const toggleFAQ = (index) => {
    setActiveFAQ(activeFAQ === index ? null : index);
  };

  return (
    <>
      <Navbar />

      <main className="overflow-hidden bg-[#F5F7F2]">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-[#101010] px-6 py-24 text-white md:px-16">
          <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-[#8BEA20]/10 blur-[100px]"></div>

          <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
            <div>
              <p className="mb-6 flex items-center gap-3 text-sm font-bold uppercase tracking-[5px] text-[#8BEA20]">
                <span className="h-[2px] w-10 bg-[#8BEA20]"></span>
                Customer Support
              </p>

              <h1 className="text-5xl font-black leading-tight md:text-7xl">
                NEED
                <br />
                <span className="text-[#8BEA20]">HELP?</span>
                <br />
                WE'RE HERE.
              </h1>

              <p className="mt-7 max-w-lg leading-8 text-gray-400">
                Your experience matters to us. Find answers, explore helpful
                information, and get the assistance you need throughout your
                journey.
              </p>

              <button
                onClick={() =>
                  document.getElementById("faq")?.scrollIntoView({
                    behavior: "smooth",
                  })
                }
                className="mt-9 flex items-center gap-3 rounded-lg bg-[#8BEA20] px-7 py-4 font-bold text-black transition hover:bg-[#75d414]"
              >
                EXPLORE FAQs
                <ArrowRight size={20} />
              </button>
            </div>

            {/* HERO VISUAL */}
            <div className="flex min-h-[300px] items-center justify-center">
              <div className="relative flex h-64 w-64 items-center justify-center rounded-full border border-[#8BEA20]/30 bg-[#8BEA20]/5 md:h-80 md:w-80">
                <div className="absolute h-52 w-52 rounded-full border border-[#8BEA20]/20 md:h-64 md:w-64"></div>

                <div className="flex h-36 w-36 items-center justify-center rounded-3xl bg-[#8BEA20] text-black shadow-[0_0_70px_rgba(139,234,32,0.2)] md:h-44 md:w-44">
                  <Headphones size={85} strokeWidth={1.5} />
                </div>

                <div className="absolute -bottom-3 -right-5 rounded-xl border border-white/10 bg-[#202020] px-5 py-4">
                  <p className="text-xs uppercase tracking-widest text-gray-400">
                    We're listening
                  </p>
                  <p className="mt-1 font-bold text-[#8BEA20]">Here to help.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SUPPORT CATEGORIES */}
        <section className="px-6 py-24 md:px-16">
          <div className="mx-auto max-w-7xl">
            <div className="mb-14 text-center">
              <p className="mb-4 text-sm font-bold uppercase tracking-[4px] text-[#65B515]">
                How Can We Help?
              </p>

              <h2 className="text-4xl font-black text-gray-900 md:text-5xl">
                EXPLORE SUPPORT<span className="text-[#8BEA20]">.</span>
              </h2>

              <p className="mx-auto mt-5 max-w-xl leading-7 text-gray-500">
                Find the right assistance for your questions and make your
                shopping experience easier.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {supportCategories.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className="group rounded-2xl border border-gray-100 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-[#8BEA20] hover:shadow-[0_10px_30px_rgba(139,234,32,0.12)]"
                  >
                    <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-xl bg-[#8BEA20]/20 text-gray-900 transition group-hover:bg-[#8BEA20]">
                      <Icon size={27} />
                    </div>

                    <h3 className="text-lg font-bold text-gray-900">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-gray-500">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section id="faq" className="bg-white px-6 py-24 md:px-16">
          <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-[0.8fr_1.2fr]">
            {/* FAQ HEADING */}
            <div>
              <p className="mb-5 text-sm font-bold uppercase tracking-[4px] text-[#65B515]">
                Got Questions?
              </p>

              <h2 className="text-4xl font-black leading-tight text-gray-900 md:text-5xl">
                FREQUENTLY
                <br />
                ASKED
                <br />
                QUESTIONS<span className="text-[#8BEA20]">.</span>
              </h2>

              <p className="mt-7 max-w-sm leading-8 text-gray-500">
                Find quick answers to some of the most common questions about
                shopping with Potential.
              </p>

              <div className="mt-9 flex items-center gap-4 rounded-xl bg-[#F5F7F2] p-5">
                <HelpCircle size={35} className="text-[#65B515]" />

                <div>
                  <p className="font-bold text-gray-900">
                    Still have questions?
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    Get in touch with our team.
                  </p>
                </div>
              </div>
            </div>

            {/* FAQ ACCORDION */}
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className={`overflow-hidden rounded-xl border transition-all duration-300 ${
                    activeFAQ === index
                      ? "border-[#8BEA20] bg-[#F5F7F2]"
                      : "border-gray-200 bg-white"
                  }`}
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="flex w-full items-center justify-between gap-5 p-5 text-left"
                  >
                    <span className="font-semibold text-gray-900">
                      {faq.question}
                    </span>

                    <ChevronDown
                      size={21}
                      className={`shrink-0 transition-transform duration-300 ${
                        activeFAQ === index
                          ? "rotate-180 text-[#65B515]"
                          : "text-gray-500"
                      }`}
                    />
                  </button>

                  {activeFAQ === index && (
                    <div className="px-5 pb-5">
                      <div className="mb-4 h-[2px] w-12 bg-[#8BEA20]"></div>

                      <p className="text-sm leading-7 text-gray-600">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT SUPPORT */}
        <section className="px-6 py-24 md:px-16">
          <div className="mx-auto max-w-7xl rounded-3xl bg-[#101010] px-7 py-14 text-white md:px-16 md:py-16">
            <div className="grid items-center gap-12 md:grid-cols-2">
              <div>
                <p className="mb-5 text-sm font-bold uppercase tracking-[4px] text-[#8BEA20]">
                  Need More Assistance?
                </p>

                <h2 className="text-4xl font-black leading-tight md:text-5xl">
                  LET'S TALK.
                  <br />
                  <span className="text-[#8BEA20]">WE'RE LISTENING.</span>
                </h2>

                <p className="mt-6 max-w-lg leading-8 text-gray-400">
                  Couldn't find what you were looking for? Reach out to us and
                  let us know how we can help.
                </p>

                <button
                  onClick={() => navigate("/contact")}
                  className="mt-8 flex items-center gap-3 rounded-lg bg-[#8BEA20] px-7 py-4 font-bold text-black transition hover:bg-[#75d414]"
                >
                  CONTACT US
                  <ArrowRight size={20} />
                </button>
              </div>

              {/* CONTACT OPTIONS */}
              <div className="space-y-5">
                <div className="flex items-center gap-5 rounded-xl border border-white/10 bg-white/5 p-6">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#8BEA20] text-black">
                    <Mail size={27} />
                  </div>

                  <div>
                    <p className="text-sm text-gray-400">Email Support</p>

                    <h3 className="mt-1 font-bold">Get in touch with us</h3>
                  </div>
                </div>

                <div className="flex items-center gap-5 rounded-xl border border-white/10 bg-white/5 p-6">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#8BEA20] text-black">
                    <MessageCircle size={27} />
                  </div>

                  <div>
                    <p className="text-sm text-gray-400">Customer Assistance</p>

                    <h3 className="mt-1 font-bold">We're here to help</h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="px-6 pb-24 text-center md:px-16">
          <p className="mb-5 text-sm font-bold uppercase tracking-[4px] text-[#65B515]">
            Keep Moving Forward
          </p>

          <h2 className="text-4xl font-black text-gray-900 md:text-5xl">
            YOUR JOURNEY.
            <br />
            YOUR <span className="text-[#8BEA20]">POTENTIAL.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl leading-7 text-gray-500">
            Discover products that support your goals and keep moving towards a
            better you.
          </p>

          <button
            onClick={() => navigate("/products")}
            className="mt-8 inline-flex items-center gap-3 rounded-lg bg-[#8BEA20] px-8 py-4 font-bold text-black transition hover:bg-[#75d414]"
          >
            EXPLORE PRODUCTS
            <ArrowRight size={20} />
          </button>
        </section>
      </main>
    </>
  );
};

export default Support;

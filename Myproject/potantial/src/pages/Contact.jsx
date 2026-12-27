
import { useState } from "react";
import Navbar from "../components/Navbar";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  ArrowRight,
} from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(formData.subject);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage: ${formData.message}`
    );

    window.location.href = `mailto:mw906782@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-[#F5F7F2]">

        {/* Hero Section */}
        <section className="relative overflow-hidden bg-[#101010] px-6 py-24 text-white md:px-16">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#8BEA20]/10 blur-3xl"></div>

          <div className="relative mx-auto max-w-6xl">
            <p className="mb-5 font-bold uppercase tracking-[4px] text-[#8BEA20]">
              Get In Touch
            </p>

            <h1 className="max-w-3xl text-4xl font-black leading-tight md:text-6xl">
              LET'S START A
              <span className="text-[#8BEA20]"> CONVERSATION.</span>
            </h1>

            <p className="mt-6 max-w-xl leading-7 text-gray-400">
              Have a question about our products or need assistance?
              We're here to help you every step of the way.
            </p>
          </div>
        </section>

        {/* Contact Section */}
        <section className="px-6 py-20 md:px-16">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">

            {/* Contact Information */}
            <div>
              <p className="mb-3 font-bold uppercase tracking-widest text-green-700">
                Contact Information
              </p>

              <h2 className="text-3xl font-black text-gray-900 md:text-4xl">
                We'd Love To Hear From You.
              </h2>

              <p className="mt-5 leading-7 text-gray-600">
                Whether you have a question, feedback, or need help
                with an order, feel free to reach out to us.
              </p>

              <div className="mt-10 space-y-6">

                {/* Phone */}
                <a
                  href="tel:+918778341586"
                  className="flex items-center gap-5 rounded-xl bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="rounded-lg bg-[#8BEA20]/20 p-4">
                    <Phone className="text-gray-900" size={25} />
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900">Phone Number</h3>
                    <p className="mt-1 text-gray-600">+91 8778341586</p>
                  </div>
                </a>

                {/* Email */}
                <a
                  href="mailto:mw906782@gmail.com"
                  className="flex items-center gap-5 rounded-xl bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="rounded-lg bg-[#8BEA20]/20 p-4">
                    <Mail className="text-gray-900" size={25} />
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900">Email Address</h3>
                    <p className="mt-1 text-gray-600">
                      mw906782@gmail.com
                    </p>
                  </div>
                </a>

                {/* WhatsApp */}
                <a
                  href="https://wa.me/918778341586"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-5 rounded-xl bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="rounded-lg bg-[#8BEA20]/20 p-4">
                    <MessageCircle className="text-gray-900" size={25} />
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900">WhatsApp</h3>
                    <p className="mt-1 text-gray-600">
                      Chat with us directly
                    </p>
                  </div>
                </a>

              </div>
            </div>

            {/* Contact Form */}
            <div className="rounded-2xl bg-white p-7 shadow-sm md:p-10">
              <h2 className="text-2xl font-black text-gray-900">
                Send Us A Message
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Fill in the details below and we'll get in touch.
              </p>

              <form onSubmit={handleSubmit} className="mt-8 space-y-5">

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Your Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none transition focus:border-[#8BEA20] focus:ring-2 focus:ring-[#8BEA20]/20"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none transition focus:border-[#8BEA20] focus:ring-2 focus:ring-[#8BEA20]/20"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Subject
                  </label>

                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Enter subject"
                    required
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none transition focus:border-[#8BEA20] focus:ring-2 focus:ring-[#8BEA20]/20"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Message
                  </label>

                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message..."
                    rows="5"
                    required
                    className="w-full resize-none rounded-lg border border-gray-200 px-4 py-3 outline-none transition focus:border-[#8BEA20] focus:ring-2 focus:ring-[#8BEA20]/20"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-3 rounded-lg bg-[#8BEA20] px-6 py-4 font-bold text-gray-900 transition hover:bg-[#75d414]"
                >
                  SEND MESSAGE
                  <Send size={18} />
                </button>

              </form>
            </div>

          </div>
        </section>

        {/* Bottom CTA */}
        <section className="bg-[#101010] px-6 py-16 text-center text-white">
          <h2 className="text-3xl font-black md:text-4xl">
            NEED SOMETHING?
            <span className="text-[#8BEA20]"> WE'RE HERE.</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-gray-400">
            Your fitness journey matters. Let's make it better together.
          </p>

          <a
            href="/products"
            className="mt-8 inline-flex items-center gap-3 rounded-lg bg-[#8BEA20] px-7 py-4 font-bold text-gray-900 transition hover:bg-[#75d414]"
          >
            EXPLORE PRODUCTS
            <ArrowRight size={19} />
          </a>
        </section>

      </div>
    </>
  );
};

export default Contact;

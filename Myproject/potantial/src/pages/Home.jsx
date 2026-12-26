import { ChevronRight, Send } from "lucide-react";

import new1 from "../assets/Myassets/Images/new1.png";
import new2 from "../assets/Myassets/Images/new2.png";
import new3 from "../assets/Myassets/Images/new3.png";
import jog from "../assets/Myassets/Images/Newa.png"
import banner from "../assets/Myassets/Images/bannerpng.png";
import Catalogue from "../components/Catalogue";
import Navbar from "../components/Navbar";

const Home = () => {
  return (
    <>
      <section className="bg-[#F4F6F2] ">
        <section>
          <div className="bg-black flex flex-col gap-1 justify-center items-center">
            <div className="rounded-xl">
              <img src={banner} alt="banner" />
            </div>
          </div>
        </section>
        <Navbar />
        <section>
          <div>
            <Catalogue />
          </div>
        </section>
        <section>
          <div className="text-center p-10">
            <h1 className="text-4xl font-semibold">UNLOCK YOUR POTENTIAL</h1>
            <div className="w-120 mt-5 h-1 bg-[#8BEA20] mx-auto rounded-fill"></div>
          </div>
        </section>
        <section>
          <div className="flex justify-around gap-10 p-10 items-center">
            <div className="flex flex-col max-w-2xl">
              <h2 className="text-2xl font-semibold mb-7">WHO WE ARE</h2>
              <h1 className="text-3xl font-semibold mb-7">
                MORE THAN JUST FITNESS
              </h1>
              <p className="text-xl mb-7">
                POTENTIAL is built for individuals who believe in pushing beyond
                their limits. We bring together sports nutrition, fitness
                essentials and athletic wear to support your journey towards
                becoming stronger and better.
              </p>
              <p className="text-xl mb-7">
                We believe your potential isn't defined by where you start, but
                by how far you're willing to go.
              </p>
              <h3 className="text-2xl font-semibold mb-7">
                UNLOCK YOUR POTENTIAL.
              </h3>
            </div>
            <div>
              <img src={new1} alt="image" className="w-160 rounded-3xl" />
            </div>
          </div>
          <div className="w-300 h-1 bg-[#8BEA20] mx-auto rounded-flil"></div>
          <div className="flex justify-around gap-10 p-10 items-center">
            <div>
              <img src={new2} alt="image" className="w-160 rounded-3xl" />
            </div>
            <div className="flex flex-col max-w-2xl">
              <h2 className="text-2xl font-semibold mb-7">OUR PHILOSOPHY</h2>
              <h1 className="text-3xl font-semibold mb-7">
                PROGRESS IS BUILT, NOT GIVEN.
              </h1>
              <p className="text-xl mb-7">
                Every workout has a purpose. Every small step matters. And every
                day is another opportunity to improve.
              </p>
              <p className="text-xl mb-7">
                At POTENTIAL, we believe in three things: discipline to start,
                consistency to continue, and determination to achieve more.
              </p>
              <p className="text-xl mb-7">
                It's not about being perfect. It's about getting better every
                single day.
              </p>
              <h3 className="text-2xl font-semibold mb-7">
                STAY FOCUSED. KEEP PROGRESSING.
              </h3>
            </div>
          </div>
          <div className="w-300 h-1 bg-[#8BEA20] mx-auto rounded-flil"></div>
          <div className="flex justify-around gap-10 p-10 items-center">
            <div className="flex flex-col max-w-2xl">
              <h2 className="text-2xl font-semibold mb-7">OUR MISSION</h2>
              <h1 className="text-3xl font-semibold mb-7">
                BUILT TO SUPPORT YOUR JOURNEY
              </h1>
              <p className="text-xl mb-7">
                Our mission is to bring fitness, nutrition and performance
                together in one place.
              </p>
              <p className="text-xl mb-7">
                From your everyday nutrition to your training essentials,
                POTENTIAL aims to be part of every step of your fitness journey.
              </p>
              <p className="text-xl mb-7">
                Whether you're taking your first step or chasing your next
                milestone, we're here to keep you moving forward.
              </p>
              <h3 className="text-2xl font-semibold mb-7">
                UNLOCK YOUR POTENTIAL.
              </h3>
            </div>
            <div>
              <img src={new3} alt="image" className="w-160 rounded-3xl" />
            </div>
          </div>
        </section>
        <section>
          <div className="text-4xl font-semibold text-center p-8">
            <h1>NEW ARRIVAL</h1>
          </div>
          <div className="w-70 h-1 bg-[#8BEA20] mx-auto rounded-flil"></div>
          <section>
            <div className="flex justify-around items-center gap-10 p-10">
              <div>
                <img src={jog} alt="image" className="w-160 rounded-3xl" />
              </div>
              <div className="flex flex-col max-w-2xl">
                <h2 className="text-2xl font-semibold mb-7">
                  POTENTIAL Hybrid Utility Jogger
                </h2>
                <h1 className="text-3xl font-semibold mb-7">
                  Built for movement. Designed for performance.
                </h1>
                <h2 className="text-2xl font-semibold mb-3">Key Features</h2>
                <div className="w-40 h-1 bg-[#8BEA20] mx-right rounded-fill "></div>
                <div className="my-5">
                  <ul className="flex flex-col gap-4 list-disc pl-5">
                    <li>Flexible and breathable.</li>
                    <li>Secure storage for essentials.</li>
                    <li>Comfortable adjustable fit.</li>
                    <li>Better freedom of movement.</li>
                    <li>Snug tapered fit.</li>
                    <li>Signature lime-green detail.</li>
                  </ul>
                </div>
                <h3 className="text-2xl font-semibold mb-7">
                  MOVE FREELY. PERFORM BETTER.
                </h3>
              </div>
            </div>
          </section>
        </section>
        <section className="bg-black text-white">
          <div className="flex justify-around p-10">
            <div className="flex flex-col gap-4">
              <h1 className="text-3xl font-bold">POTENTIAL</h1>
              <p>
                BUILD YOUR STRENGTH.
                <br />
                UNLOCK YOUR POTENTIAL.
              </p>
            </div>
            <div className="w-1 bg-[#8BEA20] rounded-full"></div>
            <div className="flex flex-col gap-6">
              <h2 className="text-2xl font-semibold">QUICK LINKS</h2>
              <div className="flex items-center">
                <ChevronRight size={18} color="#8BEA20" />
                <p>Home</p>
              </div>
              <div className="flex items-center">
                <ChevronRight size={18} color="#8BEA20" />
                <p>Products</p>
              </div>
              <div className="flex items-center">
                <ChevronRight size={18} color="#8BEA20" />
                <p>About Us</p>
              </div>
              <div className="flex items-center">
                <ChevronRight size={18} color="#8BEA20" />
                <p>Support</p>
              </div>
              <div className="flex items-center">
                <ChevronRight size={18} color="#8BEA20" />
                <p>Contact Us</p>
              </div>
            </div>
            <div className="w-1 bg-[#8BEA20] rounded-full"></div>
            <div className="flex flex-col gap-6">
              <h2 className="text-2xl font-semibold">Shop Categories</h2>
              <div className="flex items-center">
                <ChevronRight size={18} color="#8BEA20" />
                <p>Whey Protein</p>
              </div>
              <div className="flex items-center">
                <ChevronRight size={18} color="#8BEA20" />
                <p>Creatine</p>
              </div>
              <div className="flex items-center">
                <ChevronRight size={18} color="#8BEA20" />
                <p>Pre-Workout</p>
              </div>
              <div className="flex items-center">
                <ChevronRight size={18} color="#8BEA20" />
                <p>Nutrition & Oats</p>
              </div>
              <div className="flex items-center">
                <ChevronRight size={18} color="#8BEA20" />
                <p>Accessories</p>
              </div>
            </div>
            <div className="w-1 bg-[#8BEA20] rounded-full"></div>
            <div className="flex flex-col gap-6">
              <h2 className="text-2xl font-semibold">Customer Support</h2>
              <div className="flex items-center">
                <ChevronRight size={18} color="#8BEA20" />
                <p>FAQs</p>
              </div>
              <div className="flex items-center">
                <ChevronRight size={18} color="#8BEA20" />
                <p>Shipping & Delivery</p>
              </div>
              <div className="flex items-center">
                <ChevronRight size={18} color="#8BEA20" />
                <p>Return Policy</p>
              </div>
              <div className="flex items-center">
                <ChevronRight size={18} color="#8BEA20" />
                <p>Privacy Policy</p>
              </div>
              <div className="flex items-center">
                <ChevronRight size={18} color="#8BEA20" />
                <p>Terms & Conditions</p>
              </div>
            </div>
            <div className="w-1 bg-[#8BEA20] rounded-full"></div>
            <div className="flex flex-col justify-around">
              <h2 className="text-2xl font-semibold">STAY CONNECTED</h2>
              <p>
                Get fitness tips,
                <br /> product updates and exclusive offers.
              </p>
              <div className="flex items-center border border-gray-500 rounded-full p-1 w-90 focus-within:border-[#8BEA20] transition-colors duration-300">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="bg-transparent text-white outline-none px-4 py-3 w-full placeholder:text-gray-400"
                />
                <button className="bg-[#8BEA20] text-black p-3 rounded-full hover:scale-105 transition-transform duration-200">
                  <Send size={20} />
                </button>
              </div>
            </div>
          </div>
          <div className="w-320 mt-5 h-1 bg-[#8BEA20] mx-auto rounded-fill"></div>
          <section className="bg-black h-30">
          <div className="flex my-5 justify-around p-10">
            <div>
              <h2>© 2026 POTENTIAL. All Rights Reserved.</h2>
            </div>
            <div className="w-1 bg-[#8BEA20] rounded-full"></div>
            <div>
              <h2>TRAIN HARD. STAY CONSISTENT. BE POTENTIAL.</h2>
            </div>
          </div>
        </section>
        </section>
      </section>
    </>
  );
};

export default Home;

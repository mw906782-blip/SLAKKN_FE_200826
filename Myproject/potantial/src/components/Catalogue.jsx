
import { useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";

import protein from "../assets/Myassets/Images/bioc.png";
import creatine from "../assets/Myassets/Images/cfk100.png";
import preworkout from "../assets/Myassets/Images/prec.png";
import meal from "../assets/Myassets/Images/oatsc.png";
import merchant from "../assets/Myassets/Images/t4.png";
import shoes from "../assets/Myassets/Images/ws.png";

const Catalogue = () => {
  const navigate = useNavigate();

  const [show, setShow] = useState(false);
  const sectionRef = useRef(null);

  const product = [
    { id: 1, Image: protein, name: "Whey Protein", category: "protein" },
    { id: 2, Image: creatine, name: "Creatine", category: "creatine" },
    { id: 3, Image: preworkout, name: "Preworkout", category: "preworkout" },
    { id: 4, Image: meal, name: "Meal", category: "meal" },
    { id: 5, Image: merchant, name: "Merch", category: "merch" },
    { id: 6, Image: shoes, name: "Shoes", category: "shoes" }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div>

        {/* Heading */}
        <div className="p-10 text-center">
          <h2 className="text-4xl font-semibold">
            Explore Our Products
          </h2>
        </div>

        {/* Product Catalogue */}
        <div
          ref={sectionRef}
          className="flex items-center justify-around text-center"
        >
          {product.map((item, index) => (
            <div
              key={item.id}
              onClick={() =>
                navigate(`/products?category=${item.category}`)
              }
              style={{
                transitionDelay: `${index * 50}ms`
              }}
              className={`flex cursor-pointer flex-col gap-2 rounded-2xl border border-gray-200 bg-white transition-all duration-400 hover:scale-110 hover:border-[#8BEA20] hover:shadow-[0_8px_25px_rgba(139,234,32,0.25)]
                ${show ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"}`}
            >
              <img
                src={item.Image}
                alt={item.name}
                className="h-60 w-45 rounded-2xl object-contain"
              />

              <p className="rounded-2xl">
                {item.name}
              </p>
            </div>
          ))}
        </div>

      </div>
    </>
  );
};

export default Catalogue;

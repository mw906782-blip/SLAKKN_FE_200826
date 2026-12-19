
import { useNavigate } from "react-router-dom"
import { useState, useEffect, useRef } from "react"

import protein from "../assets/Myassets/Images/bioc.png"
import creatine from "../assets/Myassets/Images/cfk100.png"
import preworkout from "../assets/Myassets/Images/prec.png"
import meal from "../assets/Myassets/Images/oatsc.png"
import merchant from "../assets/Myassets/Images/t4.png"
import shoes from "../assets/Myassets/Images/ws.png"

const Catalogue = () => {

  const navigate = useNavigate()

  // State for scroll animation
  const [show, setShow] = useState(false)

  // Reference for catalogue section
  const sectionRef = useRef(null)

  // Product details
  const product = [
    { id: 1, Image: protein, name: "Whey Protein" },
    { id: 2, Image: creatine, name: "Creatine" },
    { id: 3, Image: preworkout, name: "Preworkout" },
    { id: 4, Image: meal, name: "Meal" },
    { id: 5, Image: merchant, name: "Merch" },
    { id: 6, Image: shoes, name: "Shoes" }
  ]

  // Scroll animation
  useEffect(() => {

    const observer = new IntersectionObserver(
      ([entry]) => {

        if (entry.isIntersecting) {
          setShow(true)
          observer.disconnect()
        }

      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()

  }, [])

  return (
    <>
      <div>

        {/* Heading */}
        <div className="text-center p-10">
          <h2 className="font-semibold text-4xl">
            Explore Our Products
          </h2>
        </div>

        {/* Product Catalogue */}
        <div
          ref={sectionRef}
          className="flex justify-around text-center items-center"
        >

          {product.map((item, index) => (

            <div
              key={item.id}
              onClick={() => navigate(`/Product/${item.id}`)}

              style={{
                transitionDelay: `${index * 50}ms`
              }}

              className={`flex flex-col gap-2 bg-white rounded-2xl border border-gray-200 cursor-pointer 
                hover:border-[#8BEA20] hover:shadow-[0_8px_25px_rgba(139,234,32,0.25)] 
                hover:scale-110 transition-all duration-400 
                ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
            >

              <img
                src={item.Image}
                alt={item.name}
                className="w-45 h-60 rounded-2xl object-contain"
              />

              <p className="rounded-2xl">
                {item.name}
              </p>

            </div>

          ))}

        </div>

      </div>
    </>
  )
}

export default Catalogue

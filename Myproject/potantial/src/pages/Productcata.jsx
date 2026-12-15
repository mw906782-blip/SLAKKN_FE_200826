import product from "../Datas/Data"
import Catalogue from "../components/Catalogue"

const Productcata = () => {
  return (
    <div className="flex justify-around mt-10 items-center text-center bg-[#F4F6F2]">

        {product.map((item)=> (
            <Catalogue key={item.id} product={item}/>
        ))}
    </div>
  )
}

export default Productcata
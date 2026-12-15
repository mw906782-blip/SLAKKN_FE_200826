import { useNavigate } from "react-router-dom"

const Catalogue = ({product}) => {
  
  const navigate = useNavigate(); 
  return (<>
    <section>
      <div>
        <div onClick={()=> navigate(`/product/${product.id}`)} className="cursor-pointer">
            <img src={product.Image} alt={product.name} className="w-full h-64 object-contain"/>
            <div>
              <h3>{product.name}</h3>
            </div>
        </div>
      </div>
    </section>
  </>)
}

export default Catalogue
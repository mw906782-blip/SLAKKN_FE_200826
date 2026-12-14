import { Link } from "react-router-dom"
import logo from "../assets/Myassets/Images/brandlogo2.svg"
import { Search, UserRound, ShoppingCart} from "lucide-react";
const Navbar = () => {
  return (<>
    <div className="bg-[#080B08] p-1 text-[#FFFFFF] flex justify-between items-center border-y-2 border-[#8BEA20]">
      <div className="w-50">
          <img src={logo} alt="logo" />
      </div>
      <div className="flex flex-row gap-10">
        <Link to="/" className="w-12">Home</Link>
        <Link to="/Product" className="w-14">Product</Link>
        <Link to="/About" className="w-12">About</Link>
        <Link to="/Support" className="w-14">Support</Link>
        <Link to="/Contact" className="w-12">Contact</Link>
      </div>
      <div className="flex flex-row gap-7">
        <Link className="w-6"> 
        < Search size={21}/>
        </Link>
        <Link to="/Profile" className="w-6">
        <UserRound size={21} />
        </Link>
        <Link to="/Cart" className="w-6"><ShoppingCart size={21}/></Link>
      </div>
    </div>
 </> )
}

export default Navbar
import { Link } from "react-router-dom"
import logo from "../assets/Myassets/Images/brandlogo2.svg"
import { Search, UserRound, ShoppingCart } from "lucide-react";
const Navbar = () => {
  return (<>
    <div>
      <div>
          <img src={logo} alt="logo" />
      </div>
      <div>
        <Link to="/">Home</Link>
        <Link to="/Product">Product</Link>
        <Link to="/About">About</Link>
        <Link to="/Support">Support</Link>
        <Link to="/Contact">Contact</Link>
      </div>
      <div>
        <Link to="/Profile">
        <UserRound size={22} />
        </Link>
        <Link to="/Cart"><ShoppingCart size={22} /></Link>
      </div>
    </div>
 </> )
}

export default Navbar
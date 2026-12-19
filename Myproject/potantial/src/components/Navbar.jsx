import { Link, NavLink } from "react-router-dom"
import logo from "../assets/Myassets/Images/brandlogo2.svg"
import { Search, UserRound, ShoppingCart} from "lucide-react";
const Navbar = () => {
  const navStyle = ({isActive}) =>   `relative py-2 text-white
  after:content-['']
  after:absolute
  after:left-1/2
  after:-translate-x-1/2
  after:-bottom-1
  after:h-[4px]
  after:rounded-md
  after:bg-[#8BEA20]
  after:transition-all
  after:duration-300
  ${
    isActive
      ? "after:w-full"
      : "after:w-0 hover:after:w-full"
  }`;
  return (<>
    <div className="sticky top-0 z-50 bg-[#080B08] p-1 text-white flex justify-between items-center border-y-2 border-[#8BEA20]">
      <div className="w-50">
          <img src={logo} alt="logo" />
      </div>
      <div className="flex flex-row gap-10">
        <NavLink to="/" className={navStyle}>Home</NavLink>
        <NavLink to="/Product" className={navStyle}>Product</NavLink>
        <NavLink to="/About" className={navStyle}>About</NavLink>
        <NavLink to="/Support" className={navStyle}>Support</NavLink>
        <NavLink to="/Contact" className={navStyle}>Contact</NavLink>
      </div>
      <div className="flex flex-row gap-7">
        <NavLink className={navStyle}> 
        < Search size={21}/>
        </NavLink>
        <NavLink to="/Profile" className={navStyle}>
        <UserRound size={21} />
        </NavLink>
        <NavLink to="/Cart" className={navStyle}><ShoppingCart size={21}/></NavLink>
      </div>
    </div>
 </> )
}

export default Navbar
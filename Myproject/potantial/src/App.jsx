import { Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import Product from "./pages/Product"
import Support from "./pages/Support"
import Contact from "./pages/Contact"
import About from "./pages/About"
import Cart from "./pages/Cart"
import Profile from "./pages/Profile"
import Productcata from "./pages/Productcata"
const App = () => {
  return (
    <>
    <div>
        <div>
          <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/Product" element={<Product/>}/>
            <Route path="/About" element={<About/>}/>
            <Route path="/Support" element={<Support/>}/>
            <Route path="/Contact" element={<Contact/>}/>
            <Route path="/Cart" element={<Cart/>}/>
            <Route path="/Profie" element={<Profile/>}/>
            <Route path="/product/:id" element={<Productcata />} />
          </Routes>
        </div>
    </div>
    
    
    </>
  )
}

export default App

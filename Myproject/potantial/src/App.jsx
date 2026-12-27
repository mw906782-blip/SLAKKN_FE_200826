import { Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import Product from "./pages/Product"
import Support from "./pages/Support"
import Contact from "./pages/Contact"
import About from "./pages/About"
import Cart from "./pages/Cart"
import Profile from "./pages/Profile"
import Catalogue from "./components/Catalogue"
import Productdetails from "./pages/Productdetail"
import Payment from "./pages/Payment"
import Register from "./pages/Register"
import Login from "./pages/Login"



const App = () => {
  return (
    <>
    <div>
        <div>
          <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/Products" element={<Product/>}/>
            <Route path="/About" element={<About/>}/>
            <Route path="/Support" element={<Support/>}/>
            <Route path="/Contact" element={<Contact/>}/>
            <Route path="/Cart" element={<Cart/>}/>
            <Route path="/profile" element={<Profile/>}/>
            <Route path="/catalogue" element={<Catalogue/>}/>
            <Route path="/products/:id" element={<Productdetails/>} />
            <Route path="/Payment" element={<Payment/>}/>
            <Route path="/register" element={<Register/>}/>
            <Route path="/login" element={<Login/>}/>
          </Routes>
        </div>
    </div>
    
    
    </>
  )
}

export default App


import banner from "../assets/Myassets/Images/bannerpng.png"
import Navbar from "../components/Navbar"
import Product from "./Product"


const Home = () => {
  return (<>
  
    <section>
        <div className="bg-black flex flex-col gap-1 justify-center items-center">
            <div className="rounded-xl">
                <img src={banner} alt="banner" />
            </div>
        </div>
    </section>
    <section>
        <div>
          <Navbar/>
        </div>
    </section>
    <section className="bg-[#F4F6F2]">
      <div>
        <div>
          <img src="" alt="" />
        </div>
      </div>
    </section>

  </>
  )
}

export default Home
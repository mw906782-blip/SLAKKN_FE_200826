
import banner from "../assets/Myassets/Images/bannerpng.png"
import Navbar from "../components/Navbar"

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
        <div>

        </div>
        <div>
          <Navbar/>
        </div>
      </div>
    </section>

  </>
  )
}

export default Home
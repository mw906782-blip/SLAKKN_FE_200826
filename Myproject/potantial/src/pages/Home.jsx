
import banner from "../assets/Myassets/Images/bannerpng.png"

const Home = () => {
  return (<>
  
    <section>
        <div className="bg-black flex flex-col gap-1 justify-center items-center">
            <div className="rounded-xl">
                <img src={banner} alt="banner" />
            </div>
        </div>
    </section>

  </>
  )
}

export default Home
import Banner from "../../Banner/Banner"
import Navbar from "../../Banner/navbar/Navbar"
import Products from "../../Banner/navbar/products/products"

const Home = () => {
    return(
        <>
        <Navbar/>
        <Banner/>
        <div className="product-card-container">
        <Products/>
        </div>
        </>
    )
}

export default Home
import {useContext, useState, useEffect } from 'react'
import "./products.css"
import { Context } from './context/Context'

const Products = () => {
    const [Products, setProducts ] = useState([])
    const {buyProducts} = useContext(Context)

    useEffect(() => {
        fetch("data.json")
        .then((response) => response.json())
        .then((data) => setProducts(data))
    }, [])



    return Products.map((product) =>{
        return (
            <div className="card" key={product.id}>
                <img src={product.img} alt="img-product-card" />
                <h3>{product.name}</h3>
                <h4>{product.price}</h4>
                <button onClick={() => buyProducts(product)}>comprar</button>
            </div>
        )
    })
}

export default Products
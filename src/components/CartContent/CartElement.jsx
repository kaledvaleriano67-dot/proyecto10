import {useContext } from 'react'
import CartItemCounter from "./CartItemCounter"
import { Context } from '../Banner/navbar/products/context/Context'

const CartElements = () => {
    const {cart, setCard} = useContext(Context)
    
    const deleteProducts = (id) => {
        const foundId = cart.find((element) => element.id === id)

        const newCart = cart.filter((element) => {
           return element !== foundId
        })
        
        setCard(newCart)
    }



    return cart.map((product) =>{
        return (
        <div className="product-card-container" key={product.id}>
            <img src={product.img} alt="product-card" />
            <h3>{product.name}</h3>
            <CartItemCounter product={product}/>
            <h4>{product.price * product.quanty}</h4>
            <h3 className="cart-delete-product" onClick={() => deleteProducts(product.id)}>
                ❌
            </h3>
        </div>
        )
    })

}

export default CartElements
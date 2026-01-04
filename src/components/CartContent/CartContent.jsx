import {useContext } from "react"

//import CartElements from "./CartElements"
import CartTotal from "./CartTotal"

import './CartContent.css'
import CartElements from "./CartElement"
import { Context } from "../Banner/navbar/products/context/Context"
import Navbar from "../Banner/navbar/Navbar"

const CartContent = () => {
    const {cart} = useContext(Context)
    return (
        <>
        <Navbar/>
        {cart.length > 0 ? (
            <>
            <CartElements/>
            <CartTotal/>
        </>
        ) : (
            <h2 className='cart-message-center'>tu carrito esta vacio</h2>
        )}
        </>
    )
}

export default CartContent
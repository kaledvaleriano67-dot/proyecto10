import React, { useContext } from 'react'
import { Context } from '../Banner/navbar/products/context/Context'

const CartTotal = () => {
const {cart} = useContext(Context)

const total = cart.reduce((acc, el) => acc + el.price * el.quanty, 0 )
  return (
    <div className="carTotal">
        <h3>total a pagar: {total}</h3>
    </div>
  )
}

export default CartTotal

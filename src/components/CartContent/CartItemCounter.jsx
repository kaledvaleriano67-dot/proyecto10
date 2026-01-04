import { useContext } from "react";
import { Context } from "../Banner/navbar/products/context/Context";

const CartItemCounter = ({ product }) => {
  const { cart, setCart } = useContext(Context);

  const decrese = () => {
    const productrepeat = cart.find((item) => item.id === product.id);

    productrepeat.quanty !== 1 &&
      setCart(cart.map((item) => (item.id === product.id ? { ...product, quanty: productrepeat.quanty - 1 } : item)));
  };

  // ESTA ES LA CONSTANTE QUE ME PEDISTE
  const increase = () => {
    const productrepeat = cart.find((item) => item.id === product.id);
    
    setCart(cart.map((item) => (item.id === product.id ? { ...product, quanty: productrepeat.quanty + 1 } : item)));
  };

  return (
    <>
      <p className="counter-button" onClick={decrese}> - </p>
      <p>{product.quanty}</p>
      {/* Usamos directamente la constante increase */}
      <p className="counter-button" onClick={increase}> + </p>
    </>
  );
};

export default CartItemCounter;
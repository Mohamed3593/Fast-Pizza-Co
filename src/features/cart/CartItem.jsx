import {  useSelector } from "react-redux";
import { formatCurrency } from "../utils/helpers";
import {  getCurrentQuentityById } from "./cartSlice";
import DeleteItem from "./DeleteItem";
import UpdateItemQuantity from "./UpdateItemQuantity";
function CartItem({ item }) {
  const { pizzaId, name, quantity, totalPrice } = item;
  
  const currentQuentity = useSelector(getCurrentQuentityById(pizzaId))
  return (
    <li className="py-3 sm:flex sm:items-center sm:justify-between">
      <p className="mb-1 sm:mb-0">
        {quantity}&times; {name}
      </p>
      <div className="flex justify-between items-center sm:gap-6">
        <div className="flex items-center gap-2">
        <p className="text-sm font-semibold">{formatCurrency(totalPrice)}</p>
          <UpdateItemQuantity id={pizzaId} currentQuentity={currentQuentity}/>
  


        </div>
        <DeleteItem id={pizzaId}/>
      </div>
    </li>
  );
}

export default CartItem;

import { useDispatch, useSelector } from "react-redux";
import Button from "../UI/Button";
import { formatCurrency } from "../utils/helpers"
import{addItem,getCurrentQuentityById} from "../cart/cartSlice"
import DeleteItem from "../cart/DeleteItem";
import UpdateItemQuantity from "../cart/UpdateItemQuantity";
function MenuItem({ pizza }) {
  const { id, name, unitPrice, ingredients, soldOut, imageUrl } = pizza;
  const dispatch = useDispatch()
  // this
  const currentQuentity = useSelector(getCurrentQuentityById(id))
  const isInCart=currentQuentity>0
  function handleAddItem() {
    // here in the menu we use the id but in the cart we use the pizzaId
    const newItem = {
      pizzaId: id,
      name,
      quantity: 1,
      unitPrice,
      totalPrice:unitPrice*1
    }
    dispatch(addItem(newItem))
}
  return (
    <li className="flex gap-4 py-2 ">
      <img className={`w-24 ${soldOut?"grayscale opacity-70":""}`} src={imageUrl} alt={name} />
      <div className="flex flex-col grow pt-0.5">
        <p className="font-medium">{name}</p>
        <p className="italic text-sm font 
        capitalize text-stone-500">{ingredients.join(', ')}</p>
        <div className="mt-auto flex items-center justify-between">
          {!soldOut ? <p>{formatCurrency(unitPrice)}</p> : <p className="uppercase text-sm font-medium text-stone-500">Sold out</p>}
          {isInCart &&
          <div className="flex items-center gap-2 md:gap-8">
            <UpdateItemQuantity id={id} currentQuentity={currentQuentity}/>
            <DeleteItem id={id} />
          </div>
          }
         {!soldOut&& !isInCart&& <Button onClick={handleAddItem} type="small"> add to card</Button>}
        </div>
      </div>
    </li>
  );
}

export default MenuItem;

import { useDispatch } from "react-redux"
import Button from "../UI/Button"
import { decreaseItemQuantity, increaseItemQuantity } from "./cartSlice"

function UpdateItemQuantity({  id ,currentQuentity}) {
  const dispatch = useDispatch();

  return (
    <div className="flex justify-between gap-2 items-center md:gap-3">
      <Button onClick={() => dispatch(increaseItemQuantity(id))} type="round">
        +
      </Button>
          <span className="font-medium text-sm">{ currentQuentity}</span>
      <Button onClick={() => dispatch(decreaseItemQuantity(id))} type="round">
        -
      </Button>
    </div>
  );
}

export default UpdateItemQuantity

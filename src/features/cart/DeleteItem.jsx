import Button from "../UI/Button";
import { useDispatch } from "react-redux";
import { deleteItem } from "./cartSlice";
function DeleteItem({ id }) {
    const dispatch=useDispatch()
  return (
    <Button
      type="small"
      onClick={() => dispatch(deleteItem(id))}
    >
      delete
    </Button>
  );
}

export default DeleteItem;

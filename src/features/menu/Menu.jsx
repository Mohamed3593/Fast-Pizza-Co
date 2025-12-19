import { useLoaderData } from "react-router-dom";
import {getMenu} from "../services/apiRestaurant"
import MenuItem from "./MenuItem";

function Menu() {
  const pizzas = useLoaderData()
  return <ul className="divide-y divide-stone-200">{ pizzas.map(pizza=><MenuItem pizza={pizza} key={pizza.id}/>)}</ul>
}
// the loader funtion
export async  function loader() {
    const data = await getMenu()
    return data
  }


export default Menu;

// Test ID: IIDSAT

import { useFetcher, useLoaderData } from "react-router-dom";
import { getOrder } from "../services/apiRestaurant";
import {
  calcMinutesLeft,
  formatCurrency,
  formatDate,
} from "../utils/helpers";
import OrderItem from "./OrderItem";
import store from "../../store"
import { clearCart } from "../cart/cartSlice";
import { useEffect } from "react";
import UpdateOrder from "./UpdateOrder";
function Order() {
  const order=useLoaderData()
  // Everyone can search for all orders, so for privacy reasons we're gonna gonna exclude names or address, these are only for the restaurant staff
  const {
    id,
    status,
    priority,
    priorityPrice,
    orderPrice,
    estimatedDelivery,
    cart,
  } = order;
  const deliveryIn = calcMinutesLeft(estimatedDelivery);

  const fetcher = useFetcher()
  useEffect(function () {
    if(!fetcher.data&&fetcher.state==="idle")fetcher.load("/menu")
  },[fetcher])
  return (
    <div className="px-4 py-6 space-y-8">
      <div className="flex items-center justify-between flex-wrap ">
        <h2 className="text-xl font-semibold">order #{ id} status</h2>

        <div className="space-x-2">
          {priority && <span className="bg-red-500 rounded-full px-3 py-1 font-semibold tracking-wide text-red-50 text-sm"> Priority</span>}
          <span className="bg-green-500 rounded-full px-3 py-1 font-semibold tracking-wide text-green-50 text-sm">{status} order</span>
        </div>
      </div>

      <div className="flex items-center flex-wrap justify-center gap-6 bg-stone-200 px-6 py-5">
        <p className="font-medium">
          {deliveryIn >= 0
            ? `Only ${calcMinutesLeft(estimatedDelivery)} minutes left 😃`
            : "Order should have arrived"}
        </p>
        <p className="text-xs text-stone-500">(Estimated delivery: {formatDate(estimatedDelivery)})</p>
      </div>
      <ul className="divide-y divide-stone-200 border-t border-b">

        {cart.map(item => <OrderItem
          key={item.pizzaId} item={item}
          ingredients={fetcher?.data?.find(el => el.id === item.pizzaId)?.ingredients??[]}
          isLoadingingrendients={ fetcher.state=="loading"} />)}
      </ul>
      <div className="py-5 px-6 bg-stone-200 space-y-2">
        <p className="text-sm font-medium text-stone-600">Price pizza: {formatCurrency(orderPrice)}</p>
        {priority && <p className="text-sm font-medium text-stone-600">Price priority: {formatCurrency(priorityPrice)}</p>}
        <p className="font-bold">To pay on delivery: {formatCurrency(orderPrice + priorityPrice)}</p>
      </div>
      {priority==false&&<UpdateOrder></UpdateOrder>}
    </div>
  );
}
// we can access the params dirictly inside the loader function
export async function loader({params}) {
  const order = await getOrder(params.orderId);
  store.dispatch(clearCart())
  return order
}
export default Order;

import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./features/UI/Home"
import Menu,{loader as menuLoader} from "./features/menu/Menu"
import Cart from "./features/cart/Cart"
import CreateOrder, { action as createOrderAction} from "./features/order/CreateOrder"
import Order,{loader as orderLoader} from "./features/order/Order";
import AppLayout from "./features/UI/AppLayout";
import Error from "./features/UI/Error"
import {action as orderAction} from "./features/order/UpdateOrder"

function App() {
  const x = 23;
  const router = createBrowserRouter([
    {
      element: <AppLayout />,

      children: [
        { path: "/", element: <Home /> },
        {
          path: "/menu",
          element: <Menu />,
          loader: menuLoader,
          errorElement: <Error />,
        },
        { path: "/cart", element: <Cart /> },
        { path: "/order/new", element: <CreateOrder />, action: createOrderAction },
        {
          path: "/order/:orderId",
          element: <Order />,
          loader: orderLoader,
          errorElement: <Error />,
          action: orderAction,
        },
      ],
    },
  ]);
  return (

    <div>
<RouterProvider router={router}/>
    </div>
  )
}

export default App

import { Link } from 'react-router-dom';
import LinkButton from '../UI/LinkButton';
import Button from '../UI/Button';
import CartItem from './CartItem';
import { useDispatch, useSelector } from 'react-redux';
import { clearCart } from './cartSlice';
import EmptyCart from './EmptyCart';
const fakeCart = [
  {
    pizzaId: 12,
    name: 'Mediterranean',
    quantity: 2,
    unitPrice: 16,
    totalPrice: 32,
  },
  {
    pizzaId: 6,
    name: 'Vegetale',
    quantity: 1,
    unitPrice: 13,
    totalPrice: 13,
  },
  {
    pizzaId: 11,
    name: 'Spinach and Mushroom',
    quantity: 1,
    unitPrice: 15,
    totalPrice: 15,
  },
];

function Cart() {
  const dispatch = useDispatch();
  const realCart = useSelector((item) => item.cart.cart);
  const cart = realCart;
  const userName = useSelector((store) => store.user.userName);
  console.log(cart);
  if (cart.length == 0) return <EmptyCart />;
  return (
    <div>
      <LinkButton to={'/menu'}>&larr; Back to menu</LinkButton>

      <h2 className="mt-7 text-xl font-semibold">
        Your cart, {userName}
      </h2>
      <ul className="divide-y divide-stone-200 mt-3">
        {cart.map((item) => (
          <CartItem item={item} key={item.pizzaId} />
        ))}
      </ul>
      <div className="mt-6 space-x-2">
        <Button to="/order/new" type="primary">
          {' '}
          Order pizzas
        </Button>
        <Button type="secndrey" onclick={() => dispatch(clearCart())}>
          Clear cart
        </Button>
      </div>
    </div>
  );
}

export default Cart;

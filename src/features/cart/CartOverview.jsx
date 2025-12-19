import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { formatCurrency } from '../utils/helpers';
function CartOverview() {
  const x = useSelector(item => item.cart.cart)
  const length = x.length
  const totalPrice=x.reduce((acc,sum)=>acc+sum.totalPrice,0)
  if(length==0)return
  return (
    <div className="bg-stone-800 px-4 py-4 uppercase text-stone-200  
    text-sm sm:px-6 md:text-base flex items-center justify-between">
      <p className="space-x-4 font-semibold text-stone-300 sm:space-x-6">
        <span>{length} pizzas</span>
        <span>${formatCurrency( totalPrice)}</span>
      </p>
      <Link to="/cart"> Open cart &rarr;</Link>
    </div>
  );
}

export default CartOverview;

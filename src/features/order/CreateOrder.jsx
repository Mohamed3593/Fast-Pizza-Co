import { useState } from 'react';
import {
  Form,
  redirect,
  useActionData,
  useNavigation,
} from 'react-router-dom';
import { createOrder } from '../services/apiRestaurant';
import Button from '../UI/Button';
import { useDispatch, useSelector } from 'react-redux';
import { clearCart, getTotalCartPrice } from '../cart/cartSlice';
import { formatCurrency } from '../utils/helpers';
import { fetchAddress } from '../user/userSlice';
import store from '../../store';
// https://uibakery.io/regex-library/phone-number
const isValidPhone = (str) =>
  /^\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/.test(
    str,
  );


function CreateOrder() {
const cart=useSelector(state=>state.cart.cart)
const [withPriority, setWithPriority] = useState(false);
  const { userName, status: postionStatus, position, address ,error:errorAddress} = useSelector(store => store.user)
  const isLoadingAddress=postionStatus==="loading"
  const dispatch=useDispatch()
  const Cartprice = useSelector(getTotalCartPrice)
  const priorityPrice=withPriority?0.2*Cartprice:0
  const price = Cartprice+priorityPrice
  
  const formsError = useActionData();

  const navigation = useNavigation();
  const isSubmitting = navigation.state === 'submitting';
  return (
    <div className='px-4 py-6'>
      <h2 className='font-semibold mb-8 text-xl'>Ready to order? let's go!</h2>

      <Form method="POST">
        <div className='flex flex-col sm:flex-row items-center gap-2 mb-5'>
          <label className='sm:basis-40'>First Name</label>
          {/* here we use grow prop in css becsuse it is a flex item */}
          <input
            type="text"
            name="customer"
            required
            className="input"
            defaultValue={userName}
            
          />
        </div>

        <div className='flex flex-col sm:flex-row items-center gap-2 mb-5'>
          <label className='sm:basis-40'>Phone number</label>
          <div className='grow   '>
            {/* but here we use full width becuse it inside the dev and no be longer a flex item */}
            <input
              type="tel"
              name="phone"
              required
              className="input w-full"
            />
                    {formsError?.phone && <p className='  sm:break-words sm:w-full w-[216px] break-words text-xs text-red-700 mt-2 bg-red-100 rounded-md p-2'>{formsError.phone}</p>}
          </div>
        </div>

        <div className='flex flex-col sm:flex-row items-center gap-2 mb-5 relative'>
          <label className='sm:basis-40'>Address</label>
                      {/* but here we use full width becuse it inside the dev and no be longer a flex item */}
          <div className='grow '>
            <input
              type="text"
              name="address"
              required
              className="input w-full"
              defaultValue={address}
              disabled={isLoadingAddress}
            />
            {postionStatus==="error" && <p className='  sm:break-words sm:w-full w-[216px]
             break-words text-xs text-red-700 mt-2 bg-red-100 rounded-md p-2'>{errorAddress}</p>}
          </div>
          {!position.latitude && !position.longitude &&
          <span className=' absolute right-[3px] z-20 top-[3px] md:right-[5px] md:top-[5px]'>

                <Button type="small"  disabled={isLoadingAddress} onClick={(e) => {
                  e.preventDefault()
                  dispatch(fetchAddress())
                }} >get your location</Button>
                </span>
              }
        </div>
{/* we make a hidden input to pass the value of the lat and lng if user use geoloaciton */}
        <input type="hidden" name="position" value={position.latitude && position.longitude ?
          `${position.latitude},${position.longitude}`:""} />

        <div className='flex gap-2 items-center mb-12'>
          <input
            type="checkbox"
            name="priority"
            id="priority"
            className="focus:h-5 w-6 accent-yellow-400
              focus:outline-none focus:ring focus:ring-yellow-400
              focus:ring-offset-2 h-4"
            value={withPriority}
            onChange={(e) => setWithPriority(e.target.checked)}
          />
          <label className='font-medium' htmlFor="priority">
            Want to yo give your order priority?
          </label>
        </div>

        <div>
          <Button
            disabled={isSubmitting}
           type="primary"
          >
            {isSubmitting ? 'placing order...' : `order now ${formatCurrency(price)}`}
          </Button>
        </div>
        <input
          type="hidden"
          name="cart"
          value={JSON.stringify(cart)}
        />
      </Form>
    </div>
  );
}
export async function action({ request }) {
  // بتستقبل الداتا الى جايه من الForm
  const formData = await request.formData();
  // formEntries to trun the input into object form
  const data = Object.fromEntries(formData);
  const order = {
    ...data,
    priority: data.priority === 'true',
    cart: JSON.parse(data.cart),
  };
  // incase that you have error in the pattern of the data
  const error = {};
  if (!isValidPhone(order.phone)) {
    error.phone =
      'plaese give us your correct phone number . we might need it to contact you';
  }


// بتعمل الpost الفعلى الى ال api
  if (Object.keys(error).length > 0) return error;
  // createOrder function return the object that
  //  you will post it  so we assgin it as var and we will redirict to it
  const newOrder = await createOrder(order);
  console.log(newOrder);
  return redirect(`/order/${newOrder.id}`);
}
export default CreateOrder;

import { useSelector } from "react-redux";
import CreateUser from "../user/CreateUser"
import Button from "./Button";
import { TypeAnimation } from 'react-type-animation';
function Home() {
      const userName=useSelector(store=>store.user.userName)
  return (
    <div className="text-center my-10 sm:my-16">
      <h1 className="text-center text-xl font-semibold
       text-stone-700 mb-8 md:text-3xl px-4">
        The best pizza.
        <br />
        <TypeAnimation sequence={["Straight out of the oven, straight to you."]} speed={ 180}  className="text-yellow-500"/>
        {/* <span className="text-yellow-500 ">Straight out of the oven, straight to you.</span> */}
      </h1>
      {!userName ? <CreateUser /> : <Button type="primary" to="./menu">continue ordering ,{ userName}</Button>}
    </div>
  );
}

export default Home;

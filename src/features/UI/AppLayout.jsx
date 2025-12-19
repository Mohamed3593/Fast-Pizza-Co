import Header from "./Header";

import CartOverview from "../cart/CartOverview";
import { Outlet, useNavigation } from "react-router-dom";
import Loader from "./Loader";
function AppLayout() {
    // to get the state of loading between padges
  const nav = useNavigation();
  const isLoading = nav.state === "loading";
  return (
    <div className="grid h-screen grid-rows-[auto_1fr_auto]">
      <Header />
      {isLoading && <Loader />}
      {/* {true && <Loader />} */}
      {/* to make it use the children */}
      <div className="overflow-scroll mx-4">
        <main className="mx-auto max-w-3xl">
          <Outlet />
        </main>
      </div>
      <CartOverview />
    </div>
  );
}

export default AppLayout;

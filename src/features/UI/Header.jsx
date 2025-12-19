import { Link } from "react-router-dom"
import SearchOrder from "../order/SearchOrder"
import User from "../user/User"

function Heder() {
    return (
      <header className="border-b border-stone-400
       bg-yellow-400 px-4 py-3 uppercase sm:px-6 flex items-center justify-between">
        <Link className="tracking-widest" to="/">
          {' '}
          fast react co
        </Link>
        <SearchOrder />
        <User />
      </header>
    );
}

export default Heder

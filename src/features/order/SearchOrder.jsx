import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SearchOrder() {
    const [query, setQuery] = useState()
    const naviage=useNavigate()
    function handleSubmit(e) {
        e.preventDefault()
        if (!query) return
        naviage(`/order/${query}`)
        console.log(query)
        setQuery("")
    }
    return (
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="search order #"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
                className="rounded-full px-4 py-2 bg-yellow-100 text-sm
           placeholder:text-stone-500 w-28 sm:w-64 sm:focus:w-72 transition-all duration-300 
           focus:outline-none focus:ring focus:ring-yellow-100 "
        />
      </form>
    );
}

export default SearchOrder


import { IoSearch } from "react-icons/io5";

function SearchBar() {
  return (
    <div className="flex items-center h-8">
      <input
        type="text"
        placeholder="Search for products, brands..."
        className="p-2 rounded-l-lg w-full bg-white text-sm h-full"
      />
      <div className="bg-gray-700 text-white h-full px-4 rounded-r-lg flex items-center"><IoSearch size={18} /></div>
    </div>
  );
}

export default SearchBar;
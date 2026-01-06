
import { Link } from "react-router-dom";
import { IoHeartCircle } from "react-icons/io5";
import { MdShoppingCart } from "react-icons/md";

function MainMenu() {
  return (
    <>
      <Link className="mx-4 hover:text-sky-700 hover:underline mr-4 pr-4 border-r border-stone-300">
        Login
      </Link>
      <Link className="mx-4 hover:text-sky-700 hover:underline mr-4 pr-4 border-r border-stone-300">
        Register
      </Link>
      <Link className="mx-4 hover:text-sky-700 hover:underline mr-4 pr-4 border-r border-stone-300">
        Orders
      </Link>
      <Link className="mx-4 hover:text-sky-700 hover:underline">
        My Account
      </Link>
      <Link>
        <IoHeartCircle size={32} className="text-rose-400" />
      </Link>
      <Link className="ml-6 flex items-center bg-green-700 text-white rounded-2xl px-2 py-1">
        <MdShoppingCart size={20} /> <span className="ml-2">0</span>
      </Link>
    </>
  );
}

export default MainMenu;
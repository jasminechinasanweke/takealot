
import { Link } from "react-router-dom";

let menuitems = [
  { name: "ALOT For Less", link: "#" },
  { name: "New Arrivals", link: "#" },
  { name: "Christmas", link: "#" },
  { name: "Summer", link: "#" },
  { name: "Deals & Promotions", link: "#" },
  { name: "Festive Liquor", link: "#" },
  { name: "Brands Store", link: "#" },
  { name: "TakealotMORE", link: "#" },
  { name: "Clearance", link: "#" },
];

function SubNavigation() {
  return (
    <div className="rounded bg-slate-200 mt-2 text-black flex justify-around">
      {menuitems.map((item, index) => (
        <Link
          to={item.link}
          key={index}
          className="text-sm  py-0.5 hover:bg-slate-400 inline-block"
        >
          {item.name}
        </Link>
      ))}
    </div>
  );
}

export default SubNavigation;
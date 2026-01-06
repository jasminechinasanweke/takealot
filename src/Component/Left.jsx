import { Link } from "react-router-dom";

let sectitems = [
  { name: "Appliances", link: "#" },
  { name: "Automotive & DIV", link: "#" },
  { name: "Baby & Toddler", link: "#" },
  { name: "Beauty", link: "#" },
  { name: "Books & Courses", link: "#" },
  { name: "Clothing & Shops", link: "#" },
  { name: "Electronics", link: "#" },
  { name: "Gaming & Media",link: "#" },
  { name: "Garden,Pool & Patio", link: "#" },
  { name: "Groceries & Household", link: "#" },
  { name: "Health & Personal Care", link: "#" },
  { name: "Homewear", link: "#" },
  { name: "Liquor", link: "#" },
  { name: "Office & Stationery", link: "#" },
  { name: "Pets", link: "#" },
  { name: "Sport & Training", link: "#" },
  { name: "Toys", link: "#" },
]
function Left() {
    return (
        <div>
            <div className="w-45 shadow-md absolute inset-y-0 left-0 h-120 mb-[100px]">
                    <h1 className="text-md font-medium text-white bg-black">Shop by Department</h1>
                <div className="rounded bg-white mt-2 text-black">
                    {sectitems.map((item, index) => (
                            <Link
                              to={item.link}
                              key={index}
                              className="text-sm  py-0.5 hover:bg-blue-400 inline-block"
                            >
                              {item.name}
                            </Link>
                          ))}
                </div>
                
            </div>
        </div>
    )
}
export default Left;

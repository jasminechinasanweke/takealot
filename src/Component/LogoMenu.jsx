
import { Link } from 'react-router-dom';
function LogoMenu() {
  return (
    <div className="logo-menu ml-8 text-sm hover:text-sky-700 hover:underline">
      <Link className="mr-4 pr-4 border-r border-stone-300 py-1">
        Help Centre
      </Link>
      <Link>Sell on Takealot</Link>
    </div>
  );
}

export default LogoMenu;
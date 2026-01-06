
import MainMenu from "./MainMenu.jsx";
import Logo from "./Logo.jsx";
import LogoMenu from "./LogoMenu.jsx";
import SearchBar from "./SearchBar.jsx";
import SubNavigation from "./SubNavigation.jsx";
import Left from "./Left.jsx";
function Nav() {
  return (
    <div className="fullNav flex flex-col">
      <div className="top-nav bg-stone-50 px-10 py-2 flex justify-between items-center">
        <div className="left-nav flex items-center">
          <Logo />
          <LogoMenu />
        </div>
        <div className="right-nav flex items-center justify-end text-sm">
          <MainMenu />
        </div>
      </div>
      <div className="bg-sky-600 flex items-center px-10">
        <div className="left-menu w-1/5 relative -left-8 -top-8 z-3"><Left/></div>
        <div className="flex flex-col w-4/5 py-2">
          <SearchBar />
          <SubNavigation />
          
        </div>
      </div>
    </div>
  );
}

export default Nav;
import MenuIcon from "@mui/icons-material/Menu";
import SearchBox from "../search/searchBox";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";

const Topbar = () => {
  const handleMenuClick = () => {
    console.log("Menu clicked");
  };

  return (
    <header className="topbar-div fixed top-0 left-0 w-full h-16 bg-gray-900 text-white flex items-center px-4 shadow-md z-10">
      <div className="flex items-center w-64 gap-2">
        <MenuIcon className="cursor-pointer" onClick={handleMenuClick} />
        <h2 className="text-lg font-semibold">Music</h2>
      </div>
      <div className="flex-1 flex justify-center">
        <SearchBox />
      </div>
      <div className="flex items-center justify-end w-64">
        <AccountCircleIcon className="cursor-pointer" />
      </div>
    </header>
  );
};
export default Topbar;

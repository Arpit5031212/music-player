import "../../styles/layout.css";
import HomeIcon from "@mui/icons-material/Home";
import ExploreIcon from "@mui/icons-material/Explore";
import SettingsIcon from "@mui/icons-material/Settings";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import LogoutIcon from "@mui/icons-material/Logout";

const Sidebar = ({ toggleSidebar }: { toggleSidebar: boolean }) => {
  return (
    <div className="sidebar-div position-fixed top-0 left-0 width-64 bg-gray-800 text-white h-full">
      <div>
        <ul className="text-left">
          <li className="p-4 hover:bg-gray-700 cursor-pointer">
            <HomeIcon className="mr-2" /> Home
          </li>
          <li className="p-4 hover:bg-gray-700 cursor-pointer">
            <ExploreIcon className="mr-2" /> Explore
          </li>
          <li className="p-4 hover:bg-gray-700 cursor-pointer">
            <SettingsIcon className="mr-2" /> Settings
          </li>
          <li className="p-4 hover:bg-gray-700 cursor-pointer">
            <AccountCircleIcon className="mr-2" /> Profile
          </li>
          <li className="p-4 hover:bg-gray-700 cursor-pointer">
            <LogoutIcon className="mr-2" /> Logout
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;

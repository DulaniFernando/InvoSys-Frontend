import {
  FaThLarge,
  FaUpload,
  FaClock,
  FaChartPie,
  FaFileAlt,
  FaSignOutAlt,
  FaCog,
} from "react-icons/fa";

const Sidebar = () => {
  return (
    <div className="w-64 h-screen bg-green-100 p-4 flex flex-col justify-between rounded-r-2xl shadow-md">
      <div>
        <div className="flex items-center mb-6">
          <img
            src="https://via.placeholder.com/40"
            alt="User Avatar"
            className="w-10 h-10 rounded-full mr-3"
          />
          <span className="font-semibold">Jason Maning</span>
          <FaCog className="ml-auto cursor-pointer" />
        </div>

        <p className="text-sm text-gray-600 mb-2">MENU</p>
        <nav>
          <SidebarItem icon={<FaThLarge />} text="Dashboard" active />
          <SidebarItem icon={<FaUpload />} text="Upload" />
          <SidebarItem icon={<FaClock />} text="History" badge={5} />
          <SidebarItem icon={<FaChartPie />} text="Analytics" />
          <SidebarItem icon={<FaFileAlt />} text="Approvals" badge={5} />
        </nav>
      </div>

      <div>
        <SidebarItem icon={<FaSignOutAlt />} text="Logout" />
      </div>
    </div>
  );
};

const SidebarItem = ({ icon, text, active, badge }) => {
  return (
    <div
      className={`flex items-center p-3 rounded-lg cursor-pointer transition-all ${
        active ? "bg-gray-400 text-white" : "text-gray-700 hover:bg-gray-300"
      }`}
    >
      <span className="mr-3">{icon}</span>
      <span className="flex-grow">{text}</span>
      {badge && (
        <span className="bg-gray-700 text-white text-xs rounded-full px-2 py-0.5">
          {badge}
        </span>
      )}
    </div>
  );
};

export default Sidebar;

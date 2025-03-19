import { useNavigate } from "react-router-dom";
import Sidebar from "../components/SidebarUser";
import Upload from "../assets/upload_product.svg";
import Analytics from "../assets/analytics.svg";
import Approvals from "../assets/approvals.svg";
const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div>
      <Sidebar />
      <div className="p-6 flex flex-col items-center justify-center h-screen ml-75">
        {/* Upload Section */}
        <button
          onClick={() => navigate("/upload")}
          className="focus:outline-none p-6 rounded-lg flex flex-col items-center w-[800px] h-[250px] cursor-pointer"
        >
          <img src={Upload} alt="Upload" className="w-[800px] h-[250px] " />
        </button>

        {/* Approvals & Analytics Section */}
        <div className="grid grid-cols-2 gap-6 mt-6">
          <button
            onClick={() => navigate("/approvals")}
            className="focus:outline-none  p-4 rounded-lg flex flex-col items-center cursor-pointer w-[380px] h-[270px]"
          >
            <img
              src={Approvals}
              alt="Approvals"
              className="w-[380px] h-[270px]"
            />
          </button>

          <button
            onClick={() => navigate("/error-dashboard")}
            className="focus:outline-none  p-4 rounded-lg flex flex-col items-center cursor-pointer w-[380px] h-[270px]"
          >
            <img
              src={Analytics}
              alt="Analytics"
              className="w-[380px] h-[270px] "
            />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

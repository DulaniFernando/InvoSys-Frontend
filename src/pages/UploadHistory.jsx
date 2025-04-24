import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/SidebarUser";
import { Search, Filter } from "lucide-react";

const UploadHistory = () => {
  const [approvals, setApprovals] = useState([]);
  const [search, setSearch] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  useEffect(() => {
    const fetchApprovals = async () => {
      try {
        const res = await axios.get("http://localhost:8000/approve");
        setApprovals(res.data);
      } catch (err) {
        console.error("Failed to load:", err);
      }
    };
    fetchApprovals();
  }, []);

  const filteredApprovals = approvals.filter((item) =>
    item.invoice_number?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex bg-[#f8f9fa] min-h-screen relative">
      {/* Sidebar */}
      <div
        className={`fixed md:relative z-50 w-80 transition-transform duration-300 ease-in-out ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0`}
      >
        <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      </div>

      {/* Dark overlay for mobile */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black opacity-40 z-40 md:hidden"
          onClick={toggleSidebar}
        ></div>
      )}

      {/* Main content */}
      <div
        className={`transition-all duration-300 flex-1 p-4 sm:p-6 md:p-8 ${
          isSidebarOpen ? "md:ml-5" : "md:ml-0"
        }`}
      >
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div className="flex items-center justify-between">
            <button
              onClick={toggleSidebar}
              className="md:hidden text-gray-600 focus:outline-none mr-4"
            >
              ☰
            </button>
            <h1 className="text-2xl font-bold flex items-center gap-2">
              <span>🕒</span> History
            </h1>
          </div>

          <div className="flex items-center gap-3 bg-white px-3 py-1.5 rounded-lg shadow-sm border w-full sm:w-auto">
            <Search size={18} className="text-gray-400" />
            <input
              type="text"
              placeholder="search..."
              className="outline-none text-sm bg-transparent flex-1"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Filter size={18} className="text-gray-400 cursor-pointer" />
          </div>
        </div>
        {/* Table */}
        <div className="rounded-xl shadow bg-white overflow-hidden">
          <div className="min-w-[600px]">
            {/* Header */}
            <div className="grid grid-cols-3 bg-[#eef4e9] text-sm font-semibold text-gray-600 px-6 py-3">
              <div>Invoice</div>
              <div>Date</div>
              <div>Status</div>
            </div>

            {/* Scrollable List */}
            <div className="max-h-[calc(100vh-150px)] overflow-y-auto">
              {filteredApprovals.map((item, index) => (
                <div
                  key={index}
                  className="grid grid-cols-3 items-center border-t px-6 py-4 hover:bg-gray-50 transition"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src="https://www.svgrepo.com/show/508699/file-document.svg"
                      alt="invoice"
                      className="w-5 h-5"
                    />
                    <span className="text-sm font-medium">
                      {item.invoice_number || "Invoice #" + (index + 1)}
                    </span>
                  </div>
                  <div className="text-sm text-blue-500">
                    {new Date(
                      item.date || item.created_at || Date.now()
                    ).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </div>
                  <div>
                    <span
                      className={`text-xs px-3 py-1 rounded-full font-semibold ${
                        item.status === "SUCCESS"
                          ? "bg-green-100 text-green-600"
                          : item.status === "ERROR"
                          ? "bg-red-100 text-red-600"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {item.status || "PENDING"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadHistory;

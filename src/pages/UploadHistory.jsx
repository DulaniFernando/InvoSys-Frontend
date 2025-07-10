import { useEffect, useState } from "react";
import axios from "axios";
import api from "../api";
import Sidebar from "../components/SidebarUser";
import ImageDisplay from "../components/HistoryImageDisplay"; // Import the new ImageDisplay component
// import { Search, Filter } from "lucide-react";

const UploadHistory = () => {
  const [approvals, setApprovals] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedApproval, setSelectedApproval] = useState(null);
  const [extractedData, setExtractedData] = useState({});
  const [tableData, setTableData] = useState([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  useEffect(() => {
    const fetchApprovals = async () => {
      try {
        const res = await api.get("http://localhost:8000/approve");
        setApprovals(res.data);
      } catch (err) {
        console.error("Failed to load:", err);
      }
    };
    fetchApprovals();
  }, []);

  const handleOpen = async (item) => {
    setSelectedApproval(item);
    try {
      console.log("Selected item ID: ", item.id);
      const res = await api.get(`http://localhost:8000/approve/${item.id}`);

      const extracted = res.data.extracted_text || {};
      const table = res.data.table_data || [];
      const imageId = res.data.uploaded_image_id;

      setExtractedData(extracted);
      setTableData(table);

      setSelectedApproval((prev) => ({
        ...prev,
        uploaded_image_id: imageId,
      }));
    } catch (error) {
      console.error("Failed to fetch details:", error);
    }
  };

  const handleBack = () => {
    setSelectedApproval(null);
    setExtractedData({});
    setTableData([]);
  };

  const filteredApprovals = approvals.filter((item) =>
    (item.invoice_number
      ? item.invoice_number.toString().toLowerCase()
      : ""
    ).includes(search.toLowerCase())
  );

  return (
    <div className="flex bg-[#f8f9fa] min-h-screen relative">
      <div
        className={`fixed md:relative z-50 w-80 transition-transform ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0`}
      >
        <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      </div>

      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black opacity-40 z-40 md:hidden"
          onClick={toggleSidebar}
        ></div>
      )}

      <div
        className={`transition-all duration-300 flex-1 p-4 sm:p-6 md:p-8 ${
          isSidebarOpen ? "md:ml-5" : "md:ml-0"
        }`}
      >
        {!selectedApproval ? (
          <>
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
                {/* <Search size={18} className="text-gray-400" /> */}
                <input
                  type="text"
                  placeholder="search..."
                  className="outline-none text-sm bg-transparent flex-1"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                {/* <Filter size={18} className="text-gray-400 cursor-pointer" /> */}
              </div>
            </div>

            {/* Table */}
            <div className="rounded-xl shadow bg-white overflow-hidden">
              <div className="min-w-[600px]">
                <div className="grid grid-cols-4 bg-[#eef4e9] text-sm font-semibold text-gray-600 px-6 py-3">
                  <div>Invoice</div>
                  <div>Date</div>
                  <div>Status</div>
                  <div>Action</div>
                </div>

                <div className="max-h-[calc(100vh-150px)] overflow-y-auto">
                  {filteredApprovals.map((item, index) => (
                    <div
                      key={index}
                      className="grid grid-cols-4 items-center border-t px-6 py-4 hover:bg-gray-50 transition"
                    >
                      <div className="text-sm font-medium">
                        {item.invoice_number || "Invoice #" + (index + 1)}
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
                      <div>
                        <button
                          onClick={() => handleOpen(item)}
                          className="text-sm text-white bg-blue-600 px-3 py-1 rounded hover:bg-blue-700 transition"
                        >
                          Open
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        ) : (
          <div>
            <button
              onClick={handleBack}
              className="mb-4 text-sm text-blue-600 hover:underline"
            >
              ← Back to list
            </button>
            <div className="grid md:grid-cols-2 gap-4 h-[calc(100vh-150px)]">
              {/* Left: Uploaded Image */}
              <div className="bg-white p-4 shadow rounded">
                {selectedApproval.uploaded_image_id ? (
                  <ImageDisplay fileId={selectedApproval.uploaded_image_id} />
                ) : (
                  <p className="text-gray-500">
                    No image available for this record.
                  </p>
                )}
              </div>

              {/* Right: Scrollable Form + Table */}
              <div className="bg-white p-4 shadow rounded overflow-y-auto h-full">
                <h2 className="text-xl font-semibold mb-4">Extracted Data</h2>
                <div className="space-y-3">
                  {Object.entries(extractedData).map(([key, value]) => (
                    <div key={key}>
                      <label className="text-gray-600 font-medium">{key}</label>
                      <div className="w-full border mt-1 px-3 py-2 rounded-md bg-gray-100 text-gray-800">
                        {value}
                      </div>
                    </div>
                  ))}
                </div>

                <h3 className="text-lg font-semibold mt-6 mb-2">Table Data</h3>
                <div className="overflow-x-auto">
                  <table className="w-full border mt-2 text-sm">
                    <thead>
                      <tr className="bg-gray-100">
                        {[
                          ...new Set(
                            tableData.flatMap((row) => Object.keys(row || {}))
                          ),
                        ].map((key) => (
                          <th
                            key={key}
                            className="border px-2 py-1 font-medium text-left"
                          >
                            {key}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {tableData.map((row, rowIndex) => (
                        <tr key={rowIndex}>
                          {[
                            ...new Set(
                              tableData.flatMap((row) => Object.keys(row || {}))
                            ),
                          ].map((key) => (
                            <td
                              key={key}
                              className="border px-2 py-1 h-10 align-middle"
                            >
                              {row[key] || ""}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UploadHistory;

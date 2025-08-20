import { useEffect, useState } from "react";
import api from "../api";
import Sidebar from "../components/SidebarUser";
import ImageDisplay from "../components/HistoryImageDisplay";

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
        const res = await api.get("/approve");
        setApprovals(res.data);
      } catch (err) {
        console.error("Failed to load:", err);
      }
    };
    fetchApprovals();
  }, []);

  const handleOpen = async (item) => {
    try {
      const res = await api.get(`/approve/${item.id}`);

      console.log("Full API response:", res.data); // Debug log
      console.log("Available fields:", Object.keys(res.data)); // Debug log

      const extracted = res.data.extracted_text || {};
      const table = res.data.table_data || [];
      const documentLines = res.data.DocumentLines || [];

      setExtractedData(extracted);
      // Use DocumentLines if table_data is empty
      setTableData(table.length > 0 ? table : documentLines);

      // Set selectedApproval to the full response data
      setSelectedApproval(res.data);
    } catch (error) {
      console.error("Failed to fetch details:", error);
      // If API call fails, use the original item data
      setSelectedApproval(item);
      setExtractedData({});
      setTableData([]);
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

  const columnHeaders = [
    ...new Set(tableData.flatMap((row) => Object.keys(row || {}))),
  ];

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
        />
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
                <input
                  type="text"
                  placeholder="search..."
                  className="outline-none text-sm bg-transparent flex-1"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

            {/* Table */}
            <div className="rounded-xl shadow bg-white overflow-hidden">
              <div className="min-w-[600px]">
                <div className="grid grid-cols-4 bg-[#eef4e9] text-sm font-semibold text-gray-600 px-6 py-3 text-center items-center justify-items-center">
                  <div>Invoice</div>
                  <div>Date</div>
                  <div>Status</div>
                  <div>Action</div>
                </div>

                <div className="max-h-[calc(100vh-150px)] overflow-y-auto">
                  {filteredApprovals.map((item, index) => (
                    <div
                      key={index}
                      className="grid grid-cols-4 items-center border-t px-6 py-4 hover:bg-gray-50 transition text-center justify-items-center"
                    >
                      <div className="text-sm font-medium">
                        {item.invoice_number || "Invoice #" + (index + 1)}
                      </div>
                      <div className="text-sm text-500">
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
                            item.Status === "SUCCESS"
                              ? " text-green-600"
                              : item.Status === "ERROR"
                              ? "text-red-600"
                              : " text-gray-600"
                          }`}
                        >
                          {item.Status || "PENDING"}
                        </span>
                      </div>
                      <div>
                        <button
                          onClick={() => handleOpen(item)}
                          className="bg-[#E3F2FD] border border-[#2196F3] text-[#1565C0] px-3 py-1 rounded-xl text-sm font-medium hover:bg-[#BBDEFB] transition-colors duration-200 flex items-center justify-center"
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
                <h2 className="text-xl font-semibold mb-4">Invoice Data</h2>
                <div className="space-y-3">
                  {/* Display key-value pairs for specific fields */}
                  {[
                    "DocDate",
                    "DocDueDate",
                    "CardCode",
                    "CardName",
                    "Comments",
                    "TaxDate",
                    "DocTotal",
                  ].map((fieldName) => {
                    const value = selectedApproval?.[fieldName];

                    // Debug log for each field
                    console.log(`${fieldName}:`, value);

                    return (
                      <div key={fieldName}>
                        <label className="text-gray-600 font-medium block mb-1">
                          {fieldName}
                        </label>
                        <div className="w-full border border-gray-300 mt-1 px-3 py-2 rounded-md bg-gray-50 text-gray-800">
                          {value === "null" ||
                          value === null ||
                          value === undefined
                            ? "N/A"
                            : value}
                        </div>
                      </div>
                    );
                  })}

                  {/* Debug: Show all available fields */}
                  <div className="mt-6 p-3 bg-yellow-50 border border-yellow-200 rounded">
                    <h4 className="font-medium text-yellow-800 mb-2">
                      Debug - All available fields:
                    </h4>
                    <pre className="text-xs text-yellow-700 max-h-40 overflow-y-auto">
                      {JSON.stringify(selectedApproval, null, 2)}
                    </pre>
                  </div>
                </div>

                <h3 className="text-lg font-semibold mt-6 mb-2">
                  Document Lines
                </h3>
                <div className="overflow-x-auto">
                  {tableData.length > 0 ? (
                    <table className="w-full border mt-2 text-sm">
                      <thead>
                        <tr className="bg-gray-100">
                          {columnHeaders.map((key) => (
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
                            {columnHeaders.map((key) => (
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
                  ) : (
                    <p className="text-gray-500 mt-2">
                      No document lines available.
                    </p>
                  )}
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

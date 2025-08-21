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
    <div className="flex bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen overflow-hidden">
      {/* Sidebar */}
      <div
        className={`fixed md:relative z-50 transition-transform ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0`}
      >
        <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      </div>

      {/* Mobile overlay when sidebar is open */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black opacity-40 z-40 md:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Main content */}
      <div
        className={`flex-1 transition-all duration-300 h-screen overflow-hidden ${
          isSidebarOpen ? "md:ml-64" : "md:ml-0"
        }`}
      >
        <div className="p-4 sm:p-6 lg:p-8 h-full overflow-y-auto">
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
                  <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold flex items-center gap-2 text-gray-800">
                    <span className="text-2xl">🕒</span> Upload History
                  </h1>
                </div>

                <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-200 w-full sm:w-80 focus-within:ring-2 focus-within:ring-blue-100 transition-all">
                  <svg
                    className="w-4 h-4 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                  <input
                    type="text"
                    placeholder="Search invoices..."
                    className="outline-none text-sm bg-transparent flex-1 placeholder-gray-500"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
              </div>

              {/* Table */}
              <div className="rounded-xl shadow-lg bg-white overflow-hidden border border-gray-200">
                <div className="overflow-x-auto">
                  <div className="min-w-[600px]">
                    <div className="grid grid-cols-4 bg-gradient-to-r from-blue-50 to-indigo-50 text-sm font-semibold text-gray-700 px-4 sm:px-6 py-4 border-b border-gray-200">
                      <div className="flex items-center justify-center">
                        <span className="flex items-center gap-2">
                          📄 Invoice
                        </span>
                      </div>
                      <div className="flex items-center justify-center">
                        <span className="flex items-center gap-2">📅 Date</span>
                      </div>
                      <div className="flex items-center justify-center">
                        <span className="flex items-center gap-2">
                          📊 Status
                        </span>
                      </div>
                      <div className="flex items-center justify-center">
                        <span className="flex items-center gap-2">
                          ⚡ Action
                        </span>
                      </div>
                    </div>

                    <div className="max-h-[calc(100vh-300px)] overflow-y-auto">
                      {filteredApprovals.length > 0 ? (
                        filteredApprovals.map((item, index) => (
                          <div
                            key={index}
                            className="grid grid-cols-4 items-center border-b border-gray-100 px-4 sm:px-6 py-4 hover:bg-gradient-to-r hover:from-blue-25 hover:to-indigo-25 transition-all duration-200 group"
                          >
                            <div className="flex items-center justify-center">
                              <span className="text-sm font-medium text-gray-800 bg-gray-50 px-3 py-1 rounded-lg group-hover:bg-white transition-colors">
                                {item.invoice_number ||
                                  `INV-${(index + 1)
                                    .toString()
                                    .padStart(3, "0")}`}
                              </span>
                            </div>
                            <div className="flex items-center justify-center">
                              <span className="text-sm text-gray-600">
                                {new Date(
                                  item.date || item.created_at || Date.now()
                                ).toLocaleDateString("en-US", {
                                  year: "numeric",
                                  month: "short",
                                  day: "numeric",
                                })}
                              </span>
                            </div>
                            <div className="flex items-center justify-center">
                              <span
                                className={`text-xs px-3 py-1.5 rounded-full font-semibold ${
                                  item.Status === "SUCCESS"
                                    ? "bg-green-100 text-green-700 border border-green-200"
                                    : item.Status === "ERROR"
                                    ? "bg-red-100 text-red-700 border border-red-200"
                                    : "bg-yellow-100 text-yellow-700 border border-yellow-200"
                                }`}
                              >
                                {item.Status === "SUCCESS"
                                  ? "✅ SUCCESS"
                                  : item.Status === "ERROR"
                                  ? "❌ ERROR"
                                  : "⏳ PENDING"}
                              </span>
                            </div>
                            <div className="flex items-center justify-center">
                              <button
                                onClick={() => handleOpen(item)}
                                className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 transform hover:scale-105 shadow-md hover:shadow-lg flex items-center gap-2"
                              >
                                <span>👁️</span>
                                Open
                              </button>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="flex flex-col items-center justify-center py-16 text-gray-500">
                          <div className="text-6xl mb-4">📭</div>
                          <h3 className="text-lg font-medium mb-2">
                            No invoices found
                          </h3>
                          <p className="text-sm">
                            Try adjusting your search criteria
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="h-full overflow-y-auto">
              {/* Back button */}
              <div className="flex items-center justify-between mb-6">
                <button
                  onClick={handleBack}
                  className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium transition-colors group"
                >
                  <svg
                    className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                  Back to History
                </button>

                <button
                  onClick={toggleSidebar}
                  className="md:hidden text-gray-600 focus:outline-none"
                >
                  ☰
                </button>
              </div>

              <div className="grid lg:grid-cols-2 gap-6 h-[calc(100vh-200px)]">
                {/* Left: Uploaded Image */}
                <div className="bg-white p-6 shadow-lg rounded-xl border border-gray-200">
                  <h2 className="text-lg font-semibold mb-4 flex items-center gap-2 text-gray-800">
                    <span>🖼️</span> Document Image
                  </h2>
                  <div className="h-full bg-gray-50 rounded-lg overflow-hidden">
                    {selectedApproval.uploaded_image_id ? (
                      <ImageDisplay
                        fileId={selectedApproval.uploaded_image_id}
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center h-64 text-gray-500">
                        <div className="text-4xl mb-3">📄</div>
                        <p className="font-medium">No image available</p>
                        <p className="text-sm">for this record</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right: Scrollable Form + Table */}
                <div className="bg-white p-6 shadow-lg rounded-xl border border-gray-200 overflow-y-auto h-full">
                  <h2 className="text-lg font-semibold mb-6 flex items-center gap-2 text-gray-800">
                    <span>📋</span> Invoice Details
                  </h2>

                  <div className="space-y-4 mb-8">
                    {[
                      { key: "DocDate", label: "Document Date", icon: "📅" },
                      { key: "DocDueDate", label: "Due Date", icon: "⏰" },
                      { key: "CardCode", label: "Customer Code", icon: "🏢" },
                      { key: "CardName", label: "Customer Name", icon: "👤" },
                      { key: "Comments", label: "Comments", icon: "💬" },
                      { key: "TaxDate", label: "Tax Date", icon: "📊" },
                      { key: "DocTotal", label: "Total Amount", icon: "💰" },
                    ].map((field) => {
                      const value = selectedApproval?.[field.key];
                      return (
                        <div key={field.key} className="group">
                          <label className="text-gray-700 font-medium mb-2 flex items-center gap-2">
                            <span>{field.icon}</span>
                            {field.label}
                          </label>
                          <div className="w-full border border-gray-300 px-4 py-3 rounded-lg bg-gray-50 text-gray-800 group-hover:bg-gray-100 transition-colors">
                            {value === "null" ||
                            value === null ||
                            value === undefined
                              ? "N/A"
                              : field.key === "DocTotal"
                              ? `$${value}`
                              : value}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Document Lines Table */}
                  <div className="mt-8">
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-gray-800">
                      <span>📋</span> Document Lines
                    </h3>
                    <div className="overflow-x-auto rounded-lg border border-gray-200">
                      {tableData.length > 0 ? (
                        <table className="w-full text-sm">
                          <thead>
                            <tr className="bg-gradient-to-r from-blue-50 to-indigo-50">
                              {columnHeaders.map((key) => (
                                <th
                                  key={key}
                                  className="border-b border-gray-200 px-4 py-3 font-semibold text-left text-gray-700"
                                >
                                  {key}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {tableData.map((row, rowIndex) => (
                              <tr
                                key={rowIndex}
                                className="hover:bg-gray-50 transition-colors"
                              >
                                {columnHeaders.map((key) => (
                                  <td
                                    key={key}
                                    className="border-b border-gray-100 px-4 py-3 text-gray-800"
                                  >
                                    {row[key] || "-"}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      ) : (
                        <div className="flex flex-col items-center justify-center py-12 text-gray-500 bg-gray-50">
                          <div className="text-4xl mb-3">📄</div>
                          <h4 className="font-medium mb-1">
                            No document lines
                          </h4>
                          <p className="text-sm">available for this invoice</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UploadHistory;

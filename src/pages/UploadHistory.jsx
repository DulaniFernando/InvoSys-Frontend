import { useEffect, useState } from "react";
import api from "../api";
import Sidebar from "../components/SidebarUser";
import ImageDisplay from "../components/HistoryImageDisplay";
import HistoryIcon from "../assets/History_Icon.svg";
import SearchIcon from "../assets/add_icon.svg";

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
    <div className="flex bg-[#f8f9fa] h-screen overflow-hidden">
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
            <div className="flex flex-col items-center justify-start min-h-full">
              {/* Header */}
              <div className="w-full max-w-6xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div className="flex items-center justify-between">
                  <button
                    onClick={toggleSidebar}
                    className="md:hidden text-gray-600 focus:outline-none mr-4"
                  >
                    ☰
                  </button>
                  <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold flex items-center gap-3 text-gray-800">
                    <img src={HistoryIcon} alt="History" className="w-8 h-8" />
                    Upload History
                  </h1>
                </div>

                <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-300 w-full sm:w-80 focus-within:ring-2 focus-within:ring-[#2196F3] transition-all">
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
              <div className="w-full max-w-6xl rounded-xl shadow-lg bg-white overflow-hidden border border-gray-200">
                <div className="overflow-x-auto">
                  <div className="min-w-[600px]">
                    <div className="grid grid-cols-4 bg-[#eef4e9] text-sm font-semibold text-gray-700 px-4 sm:px-6 py-4 border-b border-gray-200">
                      <div className="flex items-center justify-center">
                        <span>Invoice Number</span>
                      </div>
                      <div className="flex items-center justify-center">
                        <span>Date Created</span>
                      </div>
                      <div className="flex items-center justify-center">
                        <span>Status</span>
                      </div>
                      <div className="flex items-center justify-center">
                        <span>Action</span>
                      </div>
                    </div>

                    <div className="max-h-[calc(100vh-300px)] overflow-y-auto">
                      {filteredApprovals.length > 0 ? (
                        filteredApprovals.map((item, index) => (
                          <div
                            key={index}
                            className="grid grid-cols-4 items-center border-b border-gray-100 px-4 sm:px-6 py-4 hover:bg-gray-50 transition-all duration-200 group"
                          >
                            <div className="flex items-center justify-center">
                              <span className="text-sm font-medium text-gray-800">
                                {item.invoice_number || `Invoice #${index + 1}`}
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
                                    ? "bg-green-100 text-green-700"
                                    : item.Status === "ERROR"
                                    ? "bg-red-100 text-red-700"
                                    : "bg-gray-100 text-gray-700"
                                }`}
                              >
                                {item.Status || "PENDING"}
                              </span>
                            </div>
                            <div className="flex items-center justify-center">
                              <button
                                onClick={() => handleOpen(item)}
                                className="bg-[#E3F2FD] border border-[#2196F3] text-[#1565C0] px-4 py-2 rounded-xl text-sm font-medium hover:bg-[#BBDEFB] transition-all duration-200 transform hover:scale-105 shadow-sm hover:shadow-md"
                              >
                                Open
                              </button>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="flex flex-col items-center justify-center py-16 text-gray-500">
                          <div className="w-16 h-16 mb-4 opacity-50">
                            <img
                              src={HistoryIcon}
                              alt="No data"
                              className="w-full h-full"
                            />
                          </div>
                          <h3 className="text-lg font-medium mb-2 text-gray-600">
                            No invoices found
                          </h3>
                          <p className="text-sm text-gray-500">
                            Try adjusting your search criteria
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex justify-center items-start min-h-full">
              <div className="w-full max-w-7xl h-full overflow-y-auto">
                {/* Back button */}
                <div className="flex items-center justify-between mb-6">
                  <button
                    onClick={handleBack}
                    className="flex items-center gap-2 text-[#2196F3] hover:text-[#1565C0] font-medium transition-colors group"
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
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                      Document Image
                    </h2>
                    <div className="h-full bg-gray-50 rounded-lg overflow-hidden border border-gray-200">
                      {selectedApproval.uploaded_image_id ? (
                        <ImageDisplay
                          fileId={selectedApproval.uploaded_image_id}
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center h-64 text-gray-500">
                          <svg
                            className="w-16 h-16 mb-3 text-gray-400"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={1}
                              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                            />
                          </svg>
                          <p className="font-medium text-gray-600">
                            No image available
                          </p>
                          <p className="text-sm text-gray-500">
                            for this record
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right: Scrollable Form + Table */}
                  <div className="bg-white p-6 shadow-lg rounded-xl border border-gray-200 overflow-y-auto h-full">
                    <h2 className="text-lg font-semibold mb-6 flex items-center gap-2 text-gray-800">
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                      </svg>
                      Invoice Details
                    </h2>

                    <div className="space-y-4 mb-8">
                      {[
                        { key: "DocDate", label: "Document Date" },
                        { key: "DocDueDate", label: "Due Date" },
                        { key: "CardCode", label: "Customer Code" },
                        { key: "CardName", label: "Customer Name" },
                        { key: "Comments", label: "Comments" },
                        { key: "TaxDate", label: "Tax Date" },
                        { key: "DocTotal", label: "Total Amount" },
                      ].map((field) => {
                        const value = selectedApproval?.[field.key];
                        return (
                          <div key={field.key} className="group">
                            <label className="text-gray-700 font-medium mb-2 block">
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
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2"
                          />
                        </svg>
                        Document Lines
                      </h3>
                      <div className="overflow-x-auto rounded-lg border border-gray-200">
                        {tableData.length > 0 ? (
                          <table className="w-full text-sm">
                            <thead>
                              <tr className="bg-[#eef4e9]">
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
                            <svg
                              className="w-12 h-12 mb-3 text-gray-400"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={1}
                                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                              />
                            </svg>
                            <h4 className="font-medium mb-1 text-gray-600">
                              No document lines
                            </h4>
                            <p className="text-sm text-gray-500">
                              available for this invoice
                            </p>
                          </div>
                        )}
                      </div>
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

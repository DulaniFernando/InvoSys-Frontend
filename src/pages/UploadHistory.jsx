/**
 * @fileoverview Upload history page displaying user's invoice upload history with detailed views.
 * Provides search functionality and detailed preview of uploaded invoices and extracted data.
 * @author InvoSys Team
 * @version 1.0.0
 */

import { useEffect, useState } from "react";
import api from "../api";
import SidebarUser from "../components/SidebarUser";
import ImageDisplay from "../components/HistoryImageDisplay";
import HistoryIcon from "../assets/History_Icon.svg";

/**
 * Upload history component for viewing user's invoice upload history
 * @component
 * @returns {React.JSX.Element} Upload history page with search and detailed views
 */
const UploadHistory = () => {
  const [approvals, setApprovals] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedApproval, setSelectedApproval] = useState(null);
  const [extractedData, setExtractedData] = useState({});
  const [tableData, setTableData] = useState([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  /**
   * Toggles the sidebar visibility state
   * @function toggleSidebar
   */
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  useEffect(() => {
    /**
     * Fetches user's upload history from the API
     * @async
     * @function fetchApprovals
     */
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

  /**
   * Handles opening and displaying detailed view of an uploaded invoice
   * @async
   * @function handleOpen
   * @param {Object} item - The approval item to display details for
   */
  const handleOpen = async (item) => {
    try {
      const res = await api.get(`/approve/${item.id}`);

      console.log("Full API response:", res.data);
      console.log("Available fields:", Object.keys(res.data));

      const extracted = res.data.extracted_text || {};
      const table = res.data.table_data || [];
      const documentLines = res.data.DocumentLines || [];

      setExtractedData(extracted);
      setTableData(table.length > 0 ? table : documentLines);
      setSelectedApproval(res.data);
    } catch (error) {
      console.error("Failed to fetch details:", error);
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
    <div className="flex h-screen bg-gradient-to-br from-[#f8f9fa] via-[#e9ecef] to-[#dee2e6] overflow-hidden">
      <SidebarUser isOpen={isSidebarOpen} toggle={toggleSidebar} />

      <div
        className={`flex-1 transition-all duration-300 flex flex-col h-screen overflow-hidden ${
          isSidebarOpen ? "ml-[320px]" : "ml-[75px]"
        }`}
      >
        {!selectedApproval ? (
          <>
            {/* Header */}
            <div className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-[#5F6F65] flex items-center gap-3">
                    <img src={HistoryIcon} alt="History" className="w-8 h-8" />
                    Upload History
                  </h1>
                  <p className="text-gray-600 mt-1">
                    View and manage invoice upload history
                  </p>
                </div>
                <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-300 w-80 focus-within:ring-2 focus-within:ring-[#5F6F65] transition-all">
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
            </div>

            {/* Content Area */}
            <div className="flex-1 p-6 overflow-hidden">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 h-full flex flex-col">
                <div className="bg-gradient-to-r from-[#5F6F65] to-[#99B2C6] px-6 py-4">
                  <h2 className="text-xl font-semibold text-white">
                    Invoice History
                  </h2>
                </div>
                <div className="flex-1 overflow-auto">
                  <table className="w-full">
                    <thead className="bg-[#EEF4EF] sticky top-0">
                      <tr>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-[#5F6F65]">
                          Invoice Number
                        </th>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-[#5F6F65]">
                          Date Created
                        </th>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-[#5F6F65]">
                          Status
                        </th>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-[#5F6F65]">
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {filteredApprovals.length > 0 ? (
                        filteredApprovals.map((item, index) => (
                          <tr key={index} className="hover:bg-gray-50">
                            <td className="px-6 py-4 text-sm font-medium text-gray-900">
                              {item.invoice_number || `Invoice #${index + 1}`}
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-600">
                              {new Date(
                                item.date || item.created_at || Date.now()
                              ).toLocaleDateString("en-US", {
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                              })}
                            </td>
                            <td className="px-6 py-4 text-sm">
                              <span
                                className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${
                                  item.Status === "SUCCESS"
                                    ? "bg-green-100 text-green-800"
                                    : item.Status === "ERROR"
                                    ? "bg-red-100 text-red-800"
                                    : "bg-gray-100 text-gray-800"
                                }`}
                              >
                                {item.Status || "PENDING"}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-sm">
                              <button
                                onClick={() => handleOpen(item)}
                                className="bg-[#5F6F65] text-white px-4 py-2 rounded-lg hover:bg-[#4A5A50] transition-colors"
                              >
                                View Details
                              </button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="4" className="px-6 py-12 text-center">
                            <div className="flex flex-col items-center text-gray-500">
                              <img
                                src={HistoryIcon}
                                alt="No data"
                                className="w-16 h-16 mb-4 opacity-50"
                              />
                              <h3 className="text-lg font-medium mb-2 text-gray-600">
                                No invoices found
                              </h3>
                              <p className="text-sm text-gray-500">
                                Try adjusting your search criteria
                              </p>
                            </div>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Header */}
            <div className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-[#5F6F65]">
                    Invoice Details
                  </h1>
                  <p className="text-gray-600 mt-1">
                    Review invoice upload information
                  </p>
                </div>
                <button
                  onClick={handleBack}
                  className="flex items-center space-x-2 bg-[#5F6F65] text-white px-4 py-2 rounded-lg hover:bg-[#4A5A50] transition-colors"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M10 19l-7-7m0 0l7-7m-7 7h18"
                    />
                  </svg>
                  <span>Back</span>
                </button>
              </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 p-6 overflow-hidden">
              <div className="h-full grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Left Panel - Document Preview */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                  <div className="bg-gradient-to-r from-[#5F6F65] to-[#99B2C6] px-6 py-4">
                    <h2 className="text-xl font-semibold text-white">
                      Document Preview
                    </h2>
                  </div>
                  <div className="p-6 h-[calc(100%-80px)] flex items-center justify-center">
                    {selectedApproval.uploaded_image_id ? (
                      <ImageDisplay
                        fileId={selectedApproval.uploaded_image_id}
                        className="max-h-full w-auto object-contain rounded-lg shadow-sm"
                      />
                    ) : (
                      <div className="text-center">
                        <div className="mx-auto h-16 w-16 text-gray-400 mb-4">
                          <svg
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="1"
                              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                            />
                          </svg>
                        </div>
                        <p className="text-gray-500">No document available</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Panel - Invoice Details */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                  <div className="bg-gradient-to-r from-[#5F6F65] to-[#99B2C6] px-6 py-4">
                    <h2 className="text-xl font-semibold text-white">
                      Invoice Information
                    </h2>
                  </div>

                  <div className="p-6 h-[calc(100%-80px)] overflow-y-auto space-y-6">
                    {/* Basic Invoice Details */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-[#5F6F65] border-b border-gray-200 pb-2">
                        Basic Information
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {[
                          { key: "DocDate", label: "Doc Date" },
                          { key: "DocDueDate", label: "Doc Due Date" },
                          { key: "CardCode", label: "Card Code" },
                          { key: "CardName", label: "Card Name" },
                          { key: "TaxDate", label: "Tax Date" },
                          { key: "DocTotal", label: "Total Amount" },
                        ].map((field) => {
                          const value = selectedApproval?.[field.key];
                          return (
                            <div key={field.key} className="space-y-2">
                              <label className="block text-sm font-medium text-gray-700">
                                {field.label}
                              </label>
                              <div className="px-4 py-2 bg-[#EEF4EF] border border-gray-200 rounded-lg">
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

                      {selectedApproval?.Comments && (
                        <div className="space-y-2">
                          <label className="block text-sm font-medium text-gray-700">
                            Comments
                          </label>
                          <div className="px-4 py-2 bg-[#EEF4EF] border border-gray-200 rounded-lg">
                            {selectedApproval.Comments}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Line Items */}
                    {tableData?.length > 0 && (
                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-[#5F6F65] border-b border-gray-200 pb-2">
                          Line Items
                        </h3>
                        <div className="border border-gray-200 rounded-lg overflow-hidden">
                          <div className="overflow-x-auto">
                            <table className="w-full">
                              <thead className="bg-[#EEF4EF]">
                                <tr>
                                  {columnHeaders.map((key) => (
                                    <th
                                      key={key}
                                      className="px-4 py-3 text-left text-sm font-semibold text-[#5F6F65]"
                                    >
                                      {key}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-gray-200">
                                {tableData.map((row, rowIndex) => (
                                  <tr
                                    key={rowIndex}
                                    className="hover:bg-gray-50"
                                  >
                                    {columnHeaders.map((key) => (
                                      <td
                                        key={key}
                                        className="px-4 py-3 text-sm"
                                      >
                                        {row[key] || "-"}
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default UploadHistory;

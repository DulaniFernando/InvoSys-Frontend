/**
 * @fileoverview Approvals page for reviewing and submitting invoice data.
 * Allows users to review extracted invoice data, make corrections, and submit for processing.
 * @author InvoSys Team
 * @version 1.0.0
 */

import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../api";
import Sidebar from "../components/SidebarUser";
import UploadedImage from "../components/DisplayImage";

/**
 * Approvals page component for reviewing and submitting invoice data
 * @component
 * @returns {React.JSX.Element} Approvals page with form validation and submission
 */
const Approvals = () => {
  const [formData, setFormData] = useState({});
  const [tableData, setTableData] = useState([]);
  const [invoiceNumber, setInvoiceNumber] = useState("");
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [message, setMessage] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [formErrors, setFormErrors] = useState({});

  const [resolvingErrorId, setResolvingErrorId] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  /**
   * Toggles the sidebar visibility state
   * @function toggleSidebar
   */
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  useEffect(() => {
    const errorId = location.state?.resolvingErrorId;
    if (errorId) {
      setResolvingErrorId(errorId);
      console.log(`Approval page loaded to resolve error: ${errorId}`);
    }

    /**
     * Fetches uploaded invoice data for review and approval
     * @async
     * @function fetchData
     */
    const fetchData = async () => {
      try {
        const response = await api.get("/upload");

        let extracted = response.data.extracted_text;

        if (typeof extracted === "string") {
          extracted = extracted.replace(/^```json\s*|\s*```$/g, "").trim();
          try {
            extracted = JSON.parse(extracted);
          } catch (err) {
            console.warn("Failed to parse extracted_text:", err);
            extracted = {};
          }
        }
        setFormData(extracted || {});
        setTableData(response.data.table_data || []);

        if (response.data.invoice_number) {
          setInvoiceNumber(response.data.invoice_number);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
        setMessage("Failed to load data.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [location.state]);

  // Handle input change for extracted text fields
  const handleChange = (e, key) => {
    const sanitizedValue = e.target.value.replace(/["',]/g, "");
    setFormData({
      ...formData,
      [key]: sanitizedValue,
    });
  };

  // Handle change in table data cells
  const handleTableChange = (e, rowIndex, colKey) => {
    const updatedTable = [...tableData];
    updatedTable[rowIndex][colKey] = e.target.value;
    setTableData(updatedTable);
  };

  // Submit form & table data + invoice number + file
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setUpdating(true);

      // Convert empty strings/undefined to null
      const cleanedFormData = {};
      for (const key in formData) {
        const value = formData[key];
        cleanedFormData[key] =
          value === undefined ||
          value === null ||
          (typeof value === "string" && value.trim() === "")
            ? null
            : value;
      }

      const cleanedTableData = tableData.map((row) => {
        const cleanedRow = {};
        for (const colKey in row) {
          cleanedRow[colKey] =
            row[colKey] === undefined ||
            row[colKey] === null ||
            (typeof row[colKey] === "string" && row[colKey].trim() === "")
              ? null
              : row[colKey];
        }
        return cleanedRow;
      });

      // Prepare payload to send
      const payload = {
        ...cleanedFormData,
        DocDate: cleanedFormData.DocDate?.replace(/-/g, ""),
        DocDueDate: cleanedFormData.DocDueDate?.replace(/-/g, ""),
        TaxDate: cleanedFormData.TaxDate?.replace(/-/g, ""),
        DocumentLines: cleanedTableData,
        invoice_number: invoiceNumber,
      };

      console.log("Payload to send:", payload);

      const formDataToSend = new FormData();
      formDataToSend.append("data", JSON.stringify(payload));

      // Fetch the uploaded file blob from backend endpoint
      const fileResponse = await api.get("/upload/file", {
        responseType: "blob",
      });
      const file = new File([fileResponse.data], "uploaded_image.jpg", {
        type: fileResponse.data.type,
      });
      formDataToSend.append("file", file);

      // If we are resolving an error, append the ID to the form data.
      if (resolvingErrorId) {
        formDataToSend.append("resolving_error_id", resolvingErrorId);
      }

      const response = await api.post("/approve", formDataToSend, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      console.log("Response from /approve:", response.data);

      // Set the success message based on the context.
      if (resolvingErrorId) {
        setMessage(
          "Approval submitted successfully! The error is now resolved."
        );
      } else {
        setMessage("Approval updated successfully!");
      }
    } catch (error) {
      console.error("Error updating approval:", error);
      const errorMessage =
        error.response?.data?.detail || "Update failed. Please try again.";
      setMessage(errorMessage);
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa]">
      {/* Sidebar */}
      <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />

      {/* Main Content */}
      <div
        className={`transition-all duration-300 ${
          isSidebarOpen ? "ml-80" : "ml-0"
        }`}
      >
        {/* Header */}
        <div className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-[#5F6F65]">
                Invoice Approval
              </h1>
              <p className="text-gray-600 mt-1">
                Review and approve invoice details
              </p>
            </div>
            {message && (
              <div
                className={`px-4 py-2 rounded-lg font-medium ${
                  message.includes("success")
                    ? "bg-green-100 text-green-800 border border-green-300"
                    : "bg-red-100 text-red-800 border border-red-300"
                }`}
              >
                {message}
              </div>
            )}
          </div>
        </div>

        {/* Content Area */}
        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[calc(100vh-160px)]">
            {/* Left Panel - Image Preview */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="bg-gradient-to-r from-[#5F6F65] to-[#99B2C6] px-6 py-4">
                <h2 className="text-xl font-semibold text-white">
                  Document Preview
                </h2>
              </div>
              <div className="p-6 h-[calc(100%-80px)] overflow-hidden">
                <UploadedImage />
              </div>
            </div>

            {/* Right Panel - Form */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-6 h-[calc(100%-80px)] overflow-y-auto">
                {loading ? (
                  <div className="flex items-center justify-center h-64">
                    <div className="flex flex-col items-center space-y-4">
                      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#5F6F65]"></div>
                      <p className="text-gray-600 font-medium">
                        Loading invoice data...
                      </p>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Extracted Fields */}
                    {Object.keys(formData).length > 0 && (
                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-[#5F6F65] border-b border-gray-200 pb-2">
                          Invoice Information
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {Object.keys(formData).map((key) => {
                            const sanitizedLabel = key.replace(/["',]/g, "");
                            return (
                              <div key={key} className="space-y-2">
                                <label className="block text-sm font-medium text-gray-700">
                                  {sanitizedLabel}
                                </label>
                                <input
                                  type="text"
                                  value={formData[key] ?? ""}
                                  onChange={(e) => handleChange(e, key)}
                                  placeholder="Enter value..."
                                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#5F6F65] focus:border-transparent transition-all duration-200"
                                />
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Table Data */}
                    {tableData.length > 0 && (
                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-[#5F6F65] border-b border-gray-200 pb-2">
                          Line Items
                        </h3>
                        <div className="border border-gray-200 rounded-lg overflow-hidden">
                          <div className="overflow-x-auto max-h-[400px]">
                            <table className="w-full">
                              <thead className="bg-[#EEF4EF] sticky top-0">
                                <tr>
                                  {Object.keys(tableData[0]).map((key) => (
                                    <th
                                      key={key}
                                      className="px-4 py-3 text-left text-sm font-semibold text-[#5F6F65] border-b border-gray-200"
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
                                    {Object.keys(row).map((colKey) => (
                                      <td
                                        key={colKey}
                                        className="px-4 py-3 text-sm"
                                      >
                                        <input
                                          type="text"
                                          value={row[colKey] ?? ""}
                                          onChange={(e) =>
                                            handleTableChange(
                                              e,
                                              rowIndex,
                                              colKey
                                            )
                                          }
                                          placeholder="Enter value..."
                                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#5F6F65] focus:border-transparent text-sm"
                                        />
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

                    {/* No Data Message */}
                    {Object.keys(formData).length === 0 &&
                      tableData.length === 0 && (
                        <div className="text-center py-12">
                          <div className="max-w-md mx-auto">
                            <div className="mx-auto h-24 w-24 text-gray-400 mb-4">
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
                            <h3 className="text-lg font-medium text-gray-900 mb-2">
                              No Invoice Data
                            </h3>
                            <p className="text-gray-600">
                              Please upload an invoice to begin the approval
                              process.
                            </p>
                          </div>
                        </div>
                      )}

                    {/* Submit Button */}
                    {(Object.keys(formData).length > 0 ||
                      tableData.length > 0) && (
                      <div className="sticky bottom-0 bg-white pt-6 border-t border-gray-200">
                        <button
                          type="submit"
                          disabled={updating}
                          className="w-full bg-gradient-to-r from-[#5F6F65] to-[#99B2C6] text-white py-3 px-6 rounded-lg font-semibold hover:from-[#4A5A50] hover:to-[#7A9B8F] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                        >
                          {updating ? (
                            <>
                              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                              <span>Processing...</span>
                            </>
                          ) : (
                            <>
                              <svg
                                className="w-5 h-5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth="2"
                                  d="M5 13l4 4L19 7"
                                />
                              </svg>
                              <span>Upload Invoice</span>
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Approvals;

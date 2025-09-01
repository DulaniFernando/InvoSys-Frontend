/**
 * @fileoverview Invoice details page displaying detailed view of processed invoices.
 * Shows invoice information, file preview, and provides navigation for invoice management.
 * @author InvoSys Team
 * @version 1.0.0
 */

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import SidebarUser from "../components/SidebarUser";
import DisplayImage from "../components/DisplayImage";
import api from "../api";

/**
 * Invoice details component for viewing individual invoice information
 * @component
 * @returns {React.JSX.Element} Detailed invoice view with file preview and data
 */
const InvoiceDetails = () => {
  const { invoiceID } = useParams();
  const navigate = useNavigate();

  const [invoice, setInvoice] = useState(null);
  const [fileUrl, setFileUrl] = useState(null);
  const [isPdf, setIsPdf] = useState(false);
  const [error, setError] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [loading, setLoading] = useState(true);

  /**
   * Toggles the sidebar visibility state
   * @function toggleSidebar
   */
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  useEffect(() => {
    /**
     * Fetches invoice details and associated file for display
     * @async
     * @function fetchInvoice
     */
    const fetchInvoice = async () => {
      try {
        setLoading(true);
        const { data } = await api.get(`/approved/invoices/${invoiceID}`);
        setInvoice(data);

        const imageId = data?.uploaded_image_id;
        if (imageId) {
          try {
            const fileResponse = await api.get(`/approved/files/${imageId}`, {
              responseType: "blob",
            });

            const contentType =
              fileResponse.headers["content-type"] || fileResponse.data.type;
            setIsPdf(contentType?.includes("pdf"));

            const blob = fileResponse.data;
            const objectUrl = URL.createObjectURL(blob);
            setFileUrl(objectUrl);
          } catch (fileError) {
            console.warn("Failed to load file:", fileError);
            setFileUrl(`/approved/files/${imageId}`);
          }
        }
      } catch (err) {
        console.error(err);
        setError(
          err.response?.data?.detail || err.message || "Failed to fetch invoice"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchInvoice();

    // Cleanup function to revoke object URLs
    return () => {
      if (fileUrl && fileUrl.startsWith("blob:")) {
        URL.revokeObjectURL(fileUrl);
      }
    };
  }, [invoiceID]);

  if (!invoice) {
    return (
      <div className="p-10 text-center text-gray-600">
        {error || "Loading..."}
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#f8f9fa] via-[#e9ecef] to-[#dee2e6]">
      <SidebarUser isOpen={isSidebarOpen} toggle={toggleSidebar} />

      <div
        className={`flex-1 transition-all duration-300 ${
          isSidebarOpen ? "ml-[320px]" : "ml-[75px]"
        }`}
      >
        {/* Header */}
        <div className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-end">
            <button
              onClick={() => navigate(-1)}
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
        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[calc(100vh-160px)]">
            {/* Left Panel - Document Preview */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="bg-gradient-to-r from-[#5F6F65] to-[#99B2C6] px-6 py-4">
                <h2 className="text-xl font-semibold text-white">
                  Document Preview
                </h2>
              </div>
              <div className="p-6 h-[calc(100%-80px)] flex items-center justify-center">
                {fileUrl ? (
                  isPdf ? (
                    <iframe
                      src={fileUrl}
                      className="w-full h-full border-0 rounded-lg"
                      title="PDF Preview"
                      frameBorder="0"
                    />
                  ) : (
                    <DisplayImage
                      src={fileUrl}
                      alt="Invoice Document"
                      className="max-h-full w-auto object-contain rounded-lg shadow-sm"
                    />
                  )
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
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-gray-700">
                        Doc Date
                      </label>
                      <div className="px-4 py-2 bg-[#EEF4EF] border border-gray-200 rounded-lg">
                        {invoice.DocDate || "N/A"}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-gray-700">
                        Doc Due Date
                      </label>
                      <div className="px-4 py-2 bg-[#EEF4EF] border border-gray-200 rounded-lg">
                        {invoice.DocDueDate || "N/A"}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-gray-700">
                        Card Code
                      </label>
                      <div className="px-4 py-2 bg-[#EEF4EF] border border-gray-200 rounded-lg">
                        {invoice.CardCode || "N/A"}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-gray-700">
                        Card Name
                      </label>
                      <div className="px-4 py-2 bg-[#EEF4EF] border border-gray-200 rounded-lg">
                        {invoice.CardName || "N/A"}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-gray-700">
                        Tax Date
                      </label>
                      <div className="px-4 py-2 bg-[#EEF4EF] border border-gray-200 rounded-lg">
                        {invoice.TaxDate || "N/A"}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-gray-700">
                        Total Amount
                      </label>
                      <div className="px-4 py-2 bg-[#EEF4EF] border border-gray-200 rounded-lg font-semibold">
                        ${invoice.DocTotal || "N/A"}
                      </div>
                    </div>
                  </div>

                  {invoice.Comments && (
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-gray-700">
                        Comments
                      </label>
                      <div className="px-4 py-2 bg-[#EEF4EF] border border-gray-200 rounded-lg">
                        {invoice.Comments}
                      </div>
                    </div>
                  )}
                </div>

                {/* Line Items */}
                {invoice?.DocumentLines?.length > 0 && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-[#5F6F65] border-b border-gray-200 pb-2">
                      Line Items
                    </h3>
                    <div className="border border-gray-200 rounded-lg overflow-hidden">
                      <div className="overflow-x-auto">
                        <table className="w-full">
                          <thead className="bg-[#EEF4EF]">
                            <tr>
                              <th className="px-4 py-3 text-left text-sm font-semibold text-[#5F6F65]">
                                Item Code
                              </th>
                              <th className="px-4 py-3 text-left text-sm font-semibold text-[#5F6F65]">
                                Description
                              </th>
                              <th className="px-4 py-3 text-left text-sm font-semibold text-[#5F6F65]">
                                Quantity
                              </th>
                              <th className="px-4 py-3 text-left text-sm font-semibold text-[#5F6F65]">
                                Price
                              </th>
                              <th className="px-4 py-3 text-left text-sm font-semibold text-[#5F6F65]">
                                Line Total
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-200">
                            {invoice.DocumentLines.map((line, index) => (
                              <tr key={index} className="hover:bg-gray-50">
                                <td className="px-4 py-3 text-sm">
                                  {line.ItemCode || "N/A"}
                                </td>
                                <td className="px-4 py-3 text-sm">
                                  {line.ItemDescription || "N/A"}
                                </td>
                                <td className="px-4 py-3 text-sm">
                                  {line.Quantity || "N/A"}
                                </td>
                                <td className="px-4 py-3 text-sm">
                                  ${line.Price || "N/A"}
                                </td>
                                <td className="px-4 py-3 text-sm font-semibold">
                                  ${line.LineTotal || "N/A"}
                                </td>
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
      </div>
    </div>
  );
};

export default InvoiceDetails;

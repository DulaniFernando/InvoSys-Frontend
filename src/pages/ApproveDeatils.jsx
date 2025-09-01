/**
 * @fileoverview Approval details page for reviewing individual invoice submissions.
 * Provides detailed view of invoice data with approve/reject functionality and file preview.
 * @author InvoSys Team
 * @version 1.0.0
 */

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import SidebarToApprove from "../components/ApproverSideBar";
import api from "../api";

/**
 * Approval details component for individual invoice review
 * @component
 * @returns {React.JSX.Element} Detailed invoice review interface with actions
 */
const ApproveDetails = () => {
  const { invoiceID } = useParams();
  const navigate = useNavigate();

  const [invoice, setInvoice] = useState(null);
  const [fileUrl, setFileUrl] = useState(null);
  const [isPdf, setIsPdf] = useState(false);
  const [error, setError] = useState(null);
  const [isNavbarOpen, setIsNavbarOpen] = useState(true);
  const [loading, setLoading] = useState(true);

  /**
   * Toggles the navbar visibility state
   * @function toggleNavbar
   */
  const toggleNavbar = () => setIsNavbarOpen(!isNavbarOpen);

  useEffect(() => {
    /**
     * Fetches invoice details and associated file for review
     * @async
     * @function fetchInvoice
     */
    const fetchInvoice = async () => {
      try {
        setLoading(true);
        const { data } = await api.get(`/approved/extracted/${invoiceID}`);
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
        setError(err.message || "Failed to fetch invoice");
      } finally {
        setLoading(false);
      }
    };

    fetchInvoice();

    return () => {
      if (fileUrl && fileUrl.startsWith("blob:")) {
        URL.revokeObjectURL(fileUrl);
      }
    };
  }, [invoiceID]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f8f9fa] flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#5F6F65]"></div>
          <span className="text-[#5F6F65] font-medium">
            Loading invoice details...
          </span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#f8f9fa] flex items-center justify-center">
        <div className="text-red-600 text-center">
          <p className="text-xl font-semibold mb-2">Error</p>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  /**
   * Handles invoice approval action
   * @async
   * @function handleApprove
   */
  const handleApprove = async () => {
    try {
      await api.post(`/approved/approve/${invoiceID}`);
      alert("Invoice approved successfully!");
      navigate("/approver/approvals");
    } catch (err) {
      console.error("Error approving invoice:", err);
      alert("Failed to approve invoice. Please try again.");
    }
  };

  /**
   * Handles invoice rejection action
   * @async
   * @function handleReject
   */
  const handleReject = async () => {
    try {
      await api.post(`/approved/reject/${invoiceID}`);
      alert("Invoice rejected!");
      navigate("/approver/approvals");
    } catch (err) {
      console.error("Error rejecting invoice:", err);
      alert("Failed to reject invoice. Please try again.");
    }
  };

  if (!invoice) {
    return (
      <div className="min-h-screen bg-[#f8f9fa] flex items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-24 w-24 text-gray-400 mb-4">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1"
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No Invoice Found
          </h3>
          <p className="text-gray-600 mb-4">
            The requested invoice could not be found.
          </p>
          <button
            onClick={() => navigate(-1)}
            className="bg-[#5F6F65] text-white px-4 py-2 rounded-lg hover:bg-[#4A5A50] transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8f9fa]">
      <SidebarToApprove isOpen={isNavbarOpen} toggleSidebar={toggleNavbar} />

      <div
        className={`transition-all duration-300 ${
          isNavbarOpen ? "ml-80" : "ml-0"
        }`}
      >
        <div className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-[#5F6F65]">
                Invoice Details
              </h1>
              <p className="text-gray-600 mt-1">
                Review approved invoice information
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={handleApprove}
                className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors font-medium"
              >
                Approve
              </button>
              <button
                onClick={handleReject}
                className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors font-medium"
              >
                Reject
              </button>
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
                    <img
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
                {invoice.DocumentLines?.length > 0 && (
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

export default ApproveDetails;

/**
 * @fileoverview Rejected invoices management page for approvers to review and manage rejected invoices.
 * Provides functionality to view, delete, or recover rejected invoices with file preview.
 * @author InvoSys Team
 * @version 1.0.0
 */

import React, { useEffect, useState } from "react";
import api, { baseURL } from "../api";
import SidebarToApprove from "../components/ApproverSideBar";

/**
 * Rejected invoices table component for managing rejected invoice workflows
 * @component
 * @returns {React.JSX.Element} Rejected invoices table with recovery and deletion options
 */
const RejectTable = () => {
  const [invoices, setInvoices] = useState([]);
  const [isNavbarOpen, setIsNavbarOpen] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [selectedInvoiceImageUrl, setSelectedInvoiceImageUrl] = useState(null);
  const [isPdf, setIsPdf] = useState(false);

  useEffect(() => {
    fetchInvoices();
    setTimeout(() => setIsVisible(true), 50);
  }, []);

  /**
   * Fetches rejected invoices from the API
   * @async
   * @function fetchInvoices
   */
  const fetchInvoices = () => {
    api
      .get("/approved/rejects")
      .then((response) => setInvoices(response.data))
      .catch((error) => console.error("Error fetching invoices:", error));
  };

  /**
   * Toggles the navbar visibility state
   * @function toggleNavbar
   */
  const toggleNavbar = () => {
    setIsNavbarOpen(!isNavbarOpen);
  };

  /**
   * Permanently deletes a rejected invoice file
   * @async
   * @function deleteFile
   * @param {string} fileId - The ID of the file to delete
   */
  const deleteFile = async (fileId) => {
    try {
      await api.post(`/approved/todelete/${fileId}`);
      setInvoices((prev) =>
        prev.filter((inv) => {
          const id = typeof inv._id === "object" ? inv._id.$oid : inv._id;
          return id !== fileId;
        })
      );
      alert("File deleted!");
      if (selectedInvoice && selectedInvoice._id === fileId) {
        setSelectedInvoice(null);
        setSelectedInvoiceImageUrl(null);
      }
    } catch (error) {
      console.error("Error deleting file:", error);
      alert("Failed to delete file");
    }
  };

  /**
   * Recovers a rejected invoice back to pending approval status
   * @async
   * @function recoverInvoice
   * @param {string} fileId - The ID of the invoice to recover
   */
  const recoverInvoice = async (fileId) => {
    try {
      await api.post(`/approved/recover/${fileId}`);
      setInvoices((prev) =>
        prev.filter((inv) => {
          const id = typeof inv._id === "object" ? inv._id.$oid : inv._id;
          return id !== fileId;
        })
      );
      alert("Invoice recovered!");
      if (selectedInvoice && selectedInvoice._id === fileId) {
        setSelectedInvoice(null);
        setSelectedInvoiceImageUrl(null);
      }
    } catch (error) {
      console.error("Error recovering invoice:", error);
      alert("Failed to recover invoice");
    }
  };

  const openInvoice = async (invoice) => {
    setSelectedInvoice(invoice);
    setSelectedInvoiceImageUrl(null);
    setIsPdf(false);

    const imageId = invoice.uploaded_image_id;
    if (!imageId) return;

    try {
      const headRes = await fetch(`${baseURL}/approved/files/${imageId}`);
      if (!headRes.ok) throw new Error("Failed to fetch file metadata");
      const type = headRes.headers.get("content-type");
      setIsPdf(type?.includes("pdf"));

      setSelectedInvoiceImageUrl(
        `${baseURL}/approved/files/${imageId}?t=${Date.now()}`
      );
    } catch (error) {
      console.error("Error fetching invoice image:", error);
      setSelectedInvoiceImageUrl(null);
    }
  };

  const closeSidePanel = () => {
    setSelectedInvoice(null);
    setSelectedInvoiceImageUrl(null);
    setIsPdf(false);
  };

  const formatDateFromDDMMYYYY = (dateStr) => {
    if (!dateStr || dateStr.length !== 8) return "-";
    const day = dateStr.slice(0, 2);
    const month = dateStr.slice(2, 4);
    const year = dateStr.slice(4, 8);
    return `${day}/${month}/${year}`;
  };

  return (
    <div className="flex bg-gradient-to-br from-gray-50 to-gray-100 h-screen overflow-hidden">
      <SidebarToApprove isOpen={isNavbarOpen} toggleSidebar={toggleNavbar} />

      {/* Mobile overlay when sidebar is open */}
      {isNavbarOpen && (
        <div
          className="fixed inset-0 bg-black opacity-40 z-40 md:hidden"
          onClick={toggleNavbar}
        />
      )}

      <div
        className={`flex-1 flex flex-col transition-all duration-300 min-w-0 ${
          isNavbarOpen ? "md:ml-80" : "md:ml-0"
        } ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        {/* Header */}
        <div className="flex-shrink-0 p-4 sm:p-6 border-b border-gray-200 bg-white">
          <div className="w-full">
            <h1 className="text-xl sm:text-2xl font-bold text-[#050708] mb-1">
              Rejected Invoices
            </h1>
            <p className="text-[#5F6F65] text-xs sm:text-sm">
              Manage and review rejected invoices
            </p>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-hidden">
          <div className="h-full p-4 sm:p-6 w-full">
            <div className="h-full bg-white rounded-xl shadow-lg border border-gray-200/50 overflow-hidden">
              {/* Table Header */}
              <div className="flex-shrink-0 p-4 sm:p-6 border-b border-gray-200">
                <h2 className="text-lg sm:text-xl font-bold text-[#050708]">
                  Rejected Invoice List
                </h2>
                <p className="text-[#5F6F65] text-xs sm:text-sm mt-1">
                  {invoices.length} rejected invoice
                  {invoices.length !== 1 ? "s" : ""} found
                </p>
              </div>

              {/* Table Content */}
              <div className="flex-1 overflow-hidden">
                <div className="h-full overflow-x-auto overflow-y-auto p-4 sm:p-6">
                  <table className="w-full min-w-[700px]">
                    <thead className="bg-[#f8f9fa] border-b border-gray-200 sticky top-0">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-[#5F6F65] uppercase tracking-wider min-w-[200px]">
                          Rejection Reason
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-[#5F6F65] uppercase tracking-wider min-w-[120px]">
                          Doc Date
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-[#5F6F65] uppercase tracking-wider min-w-[120px]">
                          Card Code
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-[#5F6F65] uppercase tracking-wider min-w-[120px]">
                          Doc Due Date
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-[#5F6F65] uppercase tracking-wider min-w-[200px]">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {invoices.length > 0 ? (
                        invoices.map((invoice) => {
                          const id = invoice._id?.$oid || invoice._id;
                          const reason =
                            invoice.rejection_reason || "No reason provided";

                          return (
                            <tr
                              key={id}
                              className="hover:bg-[#f8f9fa] transition-colors"
                            >
                              <td className="px-4 py-3 text-sm text-[#C62828] font-medium">
                                <div
                                  className="max-w-[180px] truncate"
                                  title={reason}
                                >
                                  {reason}
                                </div>
                              </td>
                              <td className="px-4 py-3 text-sm text-[#050708]">
                                {formatDateFromDDMMYYYY(invoice.DocDate)}
                              </td>
                              <td className="px-4 py-3 text-sm text-[#050708] font-medium">
                                {invoice.CardCode}
                              </td>
                              <td className="px-4 py-3 text-sm text-[#050708]">
                                {formatDateFromDDMMYYYY(invoice.DocDueDate)}
                              </td>
                              <td className="px-4 py-3">
                                <div className="flex gap-2">
                                  <button
                                    onClick={() => openInvoice(invoice)}
                                    className="px-3 py-1 bg-[#E3F2FD] border border-[#2196F3] text-[#0D47A1] rounded-lg text-xs font-medium hover:bg-[#BBDEFB] transition-colors duration-200"
                                  >
                                    Open
                                  </button>
                                  <button
                                    onClick={() => deleteFile(id)}
                                    className="px-3 py-1 bg-[#f4e6e6] border border-[#F44336] text-[#C62828] rounded-lg text-xs font-medium hover:bg-[#FFCDD2] transition-colors duration-200"
                                  >
                                    Delete
                                  </button>
                                  <button
                                    onClick={() => recoverInvoice(id)}
                                    className="px-3 py-1 bg-[#e8f5e9] border border-[#4CAF50] text-[#2E7D32] rounded-lg text-xs font-medium hover:bg-[#C8E6C9] transition-colors duration-200"
                                  >
                                    Recover
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })
                      ) : (
                        <tr>
                          <td colSpan={5} className="text-center py-12">
                            <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                              <svg
                                className="w-8 h-8 text-gray-500"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path
                                  fillRule="evenodd"
                                  d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm0 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V8zm0 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1v-2z"
                                  clipRule="evenodd"
                                />
                              </svg>
                            </div>
                            <p className="text-gray-500 font-medium">
                              No rejected invoices found.
                            </p>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {selectedInvoice && (
        <div className="fixed top-0 right-0 w-full h-full bg-white shadow-2xl border-l border-gray-200 z-50 overflow-y-auto transition-transform duration-300 transform">
          {/* Modal Header */}
          <div className="flex justify-between items-center p-6 border-b border-gray-200 bg-white sticky top-0 z-10">
            <h3 className="text-xl font-bold text-[#050708]">
              Invoice Details
            </h3>
            <button
              onClick={closeSidePanel}
              className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-[#C62828] hover:bg-gray-100 rounded-full transition-colors duration-200"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>

          <div className="p-6 flex flex-col lg:flex-row gap-6 text-sm text-gray-700">
            {/* Invoice Image Section */}
            <div className="lg:w-1/2">
              <div className="bg-[#f8f9fa] border border-gray-200 rounded-xl p-4 h-[600px]">
                <h4 className="font-bold text-[#5F6F65] mb-4 text-lg">
                  Invoice Image
                </h4>
                <div className="h-[calc(100%-2rem)] overflow-auto">
                  {selectedInvoiceImageUrl ? (
                    isPdf ? (
                      <embed
                        src={selectedInvoiceImageUrl}
                        type="application/pdf"
                        width="100%"
                        height="100%"
                        className="rounded-lg"
                      />
                    ) : (
                      <img
                        src={selectedInvoiceImageUrl}
                        alt="Invoice"
                        className="w-full h-auto rounded-lg shadow-sm"
                      />
                    )
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <div className="text-center">
                        <div className="w-16 h-16 mx-auto mb-4 bg-gray-200 rounded-full flex items-center justify-center">
                          <svg
                            className="w-8 h-8 text-gray-400"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </div>
                        <p className="text-gray-500 font-medium">
                          No image available
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Invoice Details Section */}
            <div className="lg:w-1/2 flex flex-col gap-6">
              {/* Basic Info */}
              <div className="bg-gradient-to-br from-[#C9DAC0] to-[#B7C79B] rounded-xl p-6 shadow-md">
                <h4 className="font-bold text-[#050708] mb-4 text-lg">
                  Invoice Information
                </h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-[#5F6F65]/20">
                    <span className="font-medium text-[#5F6F65]">
                      Rejection Reason:
                    </span>
                    <span className="text-[#C62828] font-medium">
                      {selectedInvoice.rejection_reason}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-[#5F6F65]/20">
                    <span className="font-medium text-[#5F6F65]">
                      Doc Date:
                    </span>
                    <span>
                      {formatDateFromDDMMYYYY(selectedInvoice.DocDate)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-[#5F6F65]/20">
                    <span className="font-medium text-[#5F6F65]">
                      Doc Due Date:
                    </span>
                    <span>
                      {formatDateFromDDMMYYYY(selectedInvoice.DocDueDate)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-[#5F6F65]/20">
                    <span className="font-medium text-[#5F6F65]">
                      Card Code:
                    </span>
                    <span className="font-medium">
                      {selectedInvoice.CardCode}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-[#5F6F65]/20">
                    <span className="font-medium text-[#5F6F65]">
                      Card Name:
                    </span>
                    <span>{selectedInvoice.CardName || "-"}</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="font-medium text-[#5F6F65]">
                      Doc Total:
                    </span>
                    <span className="font-bold text-lg">
                      {selectedInvoice.DocTotal}
                    </span>
                  </div>
                </div>
              </div>

              {/* Items Table */}
              <div className="bg-[#f8f9fa] border border-gray-200 rounded-xl overflow-hidden flex-1">
                <div className="p-6 border-b border-gray-200">
                  <h4 className="font-bold text-[#050708] text-lg">
                    Invoice Items
                  </h4>
                </div>
                <div className="p-6 overflow-auto max-h-[300px]">
                  <table className="w-full text-sm">
                    <thead className="bg-white border border-gray-300 sticky top-0">
                      <tr>
                        <th className="p-3 text-left font-semibold text-[#5F6F65] border-r border-gray-300">
                          Item Code
                        </th>
                        <th className="p-3 text-left font-semibold text-[#5F6F65] border-r border-gray-300">
                          Quantity
                        </th>
                        <th className="p-3 text-left font-semibold text-[#5F6F65] border-r border-gray-300">
                          Price
                        </th>
                        <th className="p-3 text-left font-semibold text-[#5F6F65]">
                          Line Total
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedInvoice.DocumentLines?.map((item, idx) => (
                        <tr
                          key={idx}
                          className="border-b border-gray-200 hover:bg-white/50 transition-colors"
                        >
                          <td className="p-3 border-r border-gray-200 font-medium">
                            {item.ItemCode}
                          </td>
                          <td className="p-3 border-r border-gray-200 text-center">
                            {item.Quantity}
                          </td>
                          <td className="p-3 border-r border-gray-200 text-right">
                            {item.Price}
                          </td>
                          <td className="p-3 text-right font-medium">
                            {item.LineTotal}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RejectTable;

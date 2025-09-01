/**
 * @fileoverview Approval table page for approvers to review and manage pending invoices.
 * Handles both web and mobile invoice approvals with rejection workflows.
 * @author InvoSys Team
 * @version 1.0.0
 */

import React, { useEffect, useState } from "react";
import api from "../api";
import ApproveSideBar from "../components/ApproverSideBar";
import { Link } from "react-router-dom";

/**
 * Approval table component for managing pending invoice approvals
 * @component
 * @returns {React.JSX.Element} Approval table with review and action capabilities
 */
const ApproveTable = () => {
  const [invoices, setInvoices] = useState([]);
  const [mobileInvoices, setMobileInvoices] = useState([]);
  const [isNavbarOpen, setIsNavbarOpen] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [currentRejectId, setCurrentRejectId] = useState(null);
  const [rejectionReason, setRejectionReason] = useState("");
  const [isMobileReject, setIsMobileReject] = useState(false);
  const [activeTab, setActiveTab] = useState("web");

  useEffect(() => {
    setIsNavbarOpen(true);
  }, []);

  useEffect(() => {
    fetchInvoices();
    fetchMobileInvoices();
  }, []);

  /**
   * Fetches web invoices pending approval
   * @async
   * @function fetchInvoices
   */
  const fetchInvoices = async () => {
    try {
      const res = await api.get("/approved/extracted");
      setInvoices(res.data);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  /**
   * Fetches mobile invoices pending approval
   * @async
   * @function fetchMobileInvoices
   */
  const fetchMobileInvoices = async () => {
    try {
      const res = await api.get("/approved/extractedM");
      setMobileInvoices(res.data);
    } catch (err) {
      console.error("Mobile fetch error:", err);
    }
  };

  const handleApprove = async (id) => {
    if (!id) return;
    try {
      await api.post(`/approved/approve/${id}`);
      setInvoices((prev) =>
        prev.filter((invoice) => extractId(invoice) !== id)
      );
    } catch (error) {
      console.error(`Approval failed for ID ${id}:`, error);
    }
  };

  const handleMobApprove = async (id) => {
    if (!id) return;
    try {
      await api.post(`/approved/approveMob/${id}`);
      setMobileInvoices((prev) =>
        prev.filter((invoice) => extractId(invoice) !== id)
      );
    } catch (error) {
      console.error(`Approval failed for ID ${id}:`, error);
    }
  };

  const openRejectModal = (id, isMobile) => {
    setCurrentRejectId(id);
    setIsMobileReject(isMobile);
    setShowRejectModal(true);
  };

  const submitRejection = async () => {
    if (!currentRejectId || !rejectionReason) return;

    const endpoint = isMobileReject
      ? `/approved/rejectMob/${currentRejectId}`
      : `/approved/reject/${currentRejectId}`;

    try {
      await api.post(endpoint, { reason: rejectionReason });

      const updateList = isMobileReject ? setMobileInvoices : setInvoices;
      updateList((prev) =>
        prev.filter((invoice) => extractId(invoice) !== currentRejectId)
      );

      setShowRejectModal(false);
      setCurrentRejectId(null);
      setRejectionReason("");
    } catch (error) {
      console.error(`Rejection failed for ID ${currentRejectId}:`, error);
    }
  };

  const extractId = (invoice) =>
    typeof invoice._id === "object" ? invoice._id.$oid : invoice._id;

  const toggleNavbar = () => {
    setIsNavbarOpen((prev) => !prev);
  };

  const formatDate = (dateStr) =>
    dateStr?.length === 8
      ? `${dateStr.slice(0, 2)}/${dateStr.slice(2, 4)}/${dateStr.slice(4)}`
      : dateStr;

  return (
    <div className="flex bg-gradient-to-br from-gray-50 to-gray-100 h-screen overflow-hidden">
      <ApproveSideBar isOpen={isNavbarOpen} toggleSidebar={toggleNavbar} />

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
        }`}
      >
        {/* Header */}
        <div className="flex-shrink-0 p-4 sm:p-6 border-b border-gray-200 bg-white">
          <div className="w-full">
            <h1 className="text-xl sm:text-2xl font-bold text-[#050708] mb-1">
              Invoice Approval Dashboard
            </h1>
            <p className="text-[#5F6F65] text-xs sm:text-sm">
              Review and approve pending invoices
            </p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex-shrink-0 bg-white border-b border-gray-200">
          <div className="w-full px-4 sm:px-6">
            <nav className="flex space-x-6">
              <button
                onClick={() => setActiveTab("web")}
                className={`py-3 px-1 text-xs sm:text-sm font-medium border-b-2 transition-colors duration-200 ${
                  activeTab === "web"
                    ? "border-[#5F6F65] text-[#5F6F65]"
                    : "border-transparent text-gray-500 hover:text-[#5F6F65] hover:border-gray-300"
                }`}
              >
                <span className="mr-1 text-sm">🌐</span>
                Web Uploaded
              </button>
              <button
                onClick={() => setActiveTab("mobile")}
                className={`py-3 px-1 text-xs sm:text-sm font-medium border-b-2 transition-colors duration-200 ${
                  activeTab === "mobile"
                    ? "border-[#5F6F65] text-[#5F6F65]"
                    : "border-transparent text-gray-500 hover:text-[#5F6F65] hover:border-gray-300"
                }`}
              >
                <span className="mr-1 text-sm">📱</span>
                Mobile Uploaded
              </button>
            </nav>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-hidden">
          <div className="h-full p-4 sm:p-6 w-full">
            {/* Web Invoices Table */}
            {activeTab === "web" && (
              <div className="h-full bg-white rounded-xl shadow-lg border border-gray-200/50 overflow-hidden">
                <InvoiceTable
                  invoices={invoices}
                  onApprove={handleApprove}
                  onReject={(id) => openRejectModal(id, false)}
                  isMobile={false}
                  formatDate={formatDate}
                />
              </div>
            )}

            {/* Mobile Invoices Table */}
            {activeTab === "mobile" && (
              <div className="h-full bg-white rounded-xl shadow-lg border border-gray-200/50 overflow-hidden">
                <InvoiceTable
                  invoices={mobileInvoices}
                  onApprove={handleMobApprove}
                  onReject={(id) => openRejectModal(id, true)}
                  isMobile={true}
                  formatDate={formatDate}
                />
              </div>
            )}
          </div>
        </div>

        {/* Rejection Modal */}
        {showRejectModal && (
          <div className="fixed inset-0 flex items-center justify-center bg-black/60 z-50">
            <div className="bg-white p-6 rounded-xl shadow-2xl w-96 mx-4">
              <h3 className="text-lg font-bold text-[#050708] mb-4">
                Reject Invoice
              </h3>
              <textarea
                rows="4"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#5F6F65] focus:border-transparent resize-none"
                placeholder="Enter rejection reason..."
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
              />
              <div className="flex justify-end space-x-3 mt-6">
                <button
                  onClick={() => setShowRejectModal(false)}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors duration-200 font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={submitRejection}
                  className="px-4 py-2 bg-gradient-to-r from-[#EA3A3D] to-[#C73E1D] text-white rounded-lg hover:from-[#D32F2F] hover:to-[#B71C1C] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-medium"
                  disabled={!rejectionReason.trim()}
                >
                  Confirm Reject
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Reusable component for both tables
const InvoiceTable = ({
  invoices,
  onApprove,
  onReject,
  isMobile,
  formatDate,
}) => {
  return (
    <div className="flex flex-col h-full">
      {/* Table Header */}
      <div className="flex-shrink-0 p-4 sm:p-6 border-b border-gray-200">
        <h2 className="text-lg sm:text-xl font-bold text-[#050708]">
          {isMobile ? "Mobile" : "Web"} Uploaded Invoices
        </h2>
        <p className="text-[#5F6F65] text-xs sm:text-sm mt-1">
          {invoices.length} invoice{invoices.length !== 1 ? "s" : ""} pending
          approval
        </p>
      </div>

      {/* Table Content */}
      <div className="flex-1 overflow-hidden">
        <div className="h-full overflow-x-auto overflow-y-auto p-4 sm:p-6">
          <table className="w-full min-w-[600px]">
            <thead className="bg-[#f8f9fa] border-b border-gray-200 sticky top-0">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#5F6F65] uppercase tracking-wider min-w-[150px]">
                  Extracted Date
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#5F6F65] uppercase tracking-wider min-w-[120px]">
                  Card Code
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#5F6F65] uppercase tracking-wider min-w-[150px]">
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
                  const id =
                    typeof invoice._id === "object"
                      ? invoice._id.$oid
                      : invoice._id;
                  return (
                    <tr
                      key={id}
                      className="hover:bg-[#f8f9fa] transition-colors"
                    >
                      <td className="px-4 py-3 text-sm text-[#050708]">
                        {formatDate(invoice.created_at)}
                      </td>
                      <td className="px-4 py-3 text-sm text-[#050708] font-medium">
                        {invoice.CardCode}
                      </td>
                      <td className="px-4 py-3 text-sm text-[#050708]">
                        {formatDate(invoice.DocDueDate)}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <Link
                            to={
                              isMobile
                                ? `/MobApproved/${id}`
                                : `/approval/${id}`
                            }
                            className="px-3 py-1 bg-[#E3F2FD] border border-[#2196F3] text-[#1565C0] rounded-lg text-xs font-medium hover:bg-[#BBDEFB] transition-colors duration-200"
                          >
                            Open
                          </Link>
                          <button
                            onClick={() => onApprove(id)}
                            className="px-3 py-1 bg-[#E6F4EA] border border-[#4CAF50] text-[#2E7D32] rounded-lg text-xs font-medium hover:bg-[#C8E6C9] transition-colors duration-200"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => onReject(id)}
                            className="px-3 py-1 bg-[#f4e6e6] border border-[#F44336] text-[#C62828] rounded-lg text-xs font-medium hover:bg-[#FFCDD2] transition-colors duration-200"
                          >
                            Reject
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={4} className="text-center py-12">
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
                      No {isMobile ? "mobile " : ""}invoices found.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ApproveTable;

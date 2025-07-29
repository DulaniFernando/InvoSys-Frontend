import React, { useEffect, useState } from "react";
import axios from "axios";
import ApproveSideBar from "../components/ApproverSideBar";
import { Link } from "react-router-dom";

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

  const fetchInvoices = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/approved/extracted");
      setInvoices(res.data);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  const fetchMobileInvoices = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/approved/extractedM");
      setMobileInvoices(res.data);
    } catch (err) {
      console.error("Mobile fetch error:", err);
    }
  };

  const handleApprove = async (id) => {
    if (!id) return;
    try {
      await axios.post(`http://127.0.0.1:8000/approved/approve/${id}`);
      setInvoices((prev) =>
        prev.filter((invoice) => {
          const invId =
            typeof invoice._id === "object" ? invoice._id.$oid : invoice._id;
          return invId !== id;
        })
      );
    } catch (error) {
      console.error(`Approval failed for ID ${id}:`, error);
    }
  };

  const handleMobApprove = async (id) => {
    if (!id) return;
    try {
      await axios.post(`http://127.0.0.1:8000/approved/approveMob/${id}`);
      setMobileInvoices((prev) =>
        prev.filter((invoice) => {
          const invId =
            typeof invoice._id === "object" ? invoice._id.$oid : invoice._id;
          return invId !== id;
        })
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

    const url = isMobileReject
      ? `http://127.0.0.1:8000/approved/rejectMob/${currentRejectId}`
      : `http://127.0.0.1:8000/approved/reject/${currentRejectId}`;

    try {
      await axios.post(url, { reason: rejectionReason });

      const updateList = isMobileReject ? setMobileInvoices : setInvoices;
      updateList((prev) =>
        prev.filter((invoice) => {
          const invId =
            typeof invoice._id === "object" ? invoice._id.$oid : invoice._id;
          return invId !== currentRejectId;
        })
      );

      setShowRejectModal(false);
      setCurrentRejectId(null);
      setRejectionReason("");
    } catch (error) {
      console.error(`Rejection failed for ID ${currentRejectId}:`, error);
    }
  };

  const toggleNavbar = () => {
    setIsNavbarOpen((prev) => !prev);
  };

  const formatDate = (dateStr) => {
    return dateStr?.length === 8
      ? `${dateStr.slice(0, 2)}/${dateStr.slice(2, 4)}/${dateStr.slice(4)}`
      : dateStr;
  };

  return (
    <div className="flex min-h-screen text-black">
      <ApproveSideBar isOpen={isNavbarOpen} toggleSidebar={toggleNavbar} />

      <div
        className={`flex-1 p-8 transition-all duration-300 ${
          isNavbarOpen ? "ml-[320px]" : "ml-[50px]"
        }`}
      >
        {/* Tabs */}
        <div className="mb-6 flex gap-4">
          <button
            onClick={() => setActiveTab("web")}
            className={`px-4 py-2 rounded-t-lg font-semibold transition-colors duration-200 ${
              activeTab === "web"
                ? "bg-[#5F6F65] text-white"
                : "bg-gray-300 text-gray-700 hover:bg-gray-400"
            }`}
          >
            Web Uploaded Invoices
          </button>
          <button
            onClick={() => setActiveTab("mobile")}
            className={`px-4 py-2 rounded-t-lg font-semibold transition-colors duration-200 ${
              activeTab === "mobile"
                ? "bg-[#5F6F65] text-white"
                : "bg-gray-300 text-gray-700 hover:bg-gray-400"
            }`}
          >
            Mobile Uploaded Invoices
          </button>
        </div>

        {/* Web Invoices Table */}
        {activeTab === "web" && (
          <div className="overflow-hidden border border-gray-300 rounded-md">
            <div className="overflow-y-auto max-h-[500px]">
              <table className="w-full table-auto text-sm">
                <thead className="bg-gray-100 sticky top-0 shadow-md">
                  <tr>
                    <th className="px-4 py-2 uppercase text-center">
                      Extracted Date
                    </th>
                    <th className="px-4 py-2 uppercase text-center">
                      Card Code
                    </th>
                    <th className="px-4 py-2 uppercase text-center">
                      Doc Due Date
                    </th>
                    <th className="px-4 py-2 uppercase text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  {invoices.length > 0 ? (
                    invoices.map((invoice) => {
                      const id = invoice._id?.$oid || invoice._id;
                      return (
                        <tr key={id} className="border-b">
                          <td className="px-4 py-2 text-center">
                            {formatDate(invoice.created_at)}
                          </td>
                          <td className="px-4 py-2 text-center">
                            {invoice.CardCode}
                          </td>
                          <td className="px-4 py-2 text-center">
                            {formatDate(invoice.DocDueDate)}
                          </td>
                          <td className="px-4 py-2 flex justify-center gap-2">
                            <Link
                              to={`/approval/${id}`}
                              className="bg-[#E3F2FD] border border-[#2196F3] text-[#1565C0] px-3 py-1 rounded-xl text-sm font-medium hover:bg-[#BBDEFB] transition-colors duration-200"
                            >
                              Open
                            </Link>
                            <button
                              onClick={() => handleApprove(id)}
                              className="bg-[#E6F4EA] border border-[#4CAF50] text-[#2E7D32] py-1 px-3 rounded-xl text-sm font-medium hover:bg-[#C8E6C9] transition-colors duration-200"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => openRejectModal(id, false)}
                              className="bg-[#f4e6e6] border border-[#F44336] text-[#C62828] py-1 px-3 rounded-xl text-sm font-medium hover:bg-[#FFCDD2] transition-colors duration-200"
                            >
                              Reject
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td
                        colSpan={4}
                        className="text-center py-6 text-gray-600"
                      >
                        No invoices found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Mobile Invoices Table */}
        {activeTab === "mobile" && (
          <div className="overflow-hidden border border-gray-300 rounded-md">
            <div className="overflow-y-auto max-h-[500px]">
              <table className="w-full table-auto text-sm">
                <thead className="bg-gray-100 sticky top-0 shadow-md">
                  <tr>
                    <th className="px-4 py-2 uppercase text-center">
                      Extracted Date
                    </th>
                    <th className="px-4 py-2 uppercase text-center">
                      Card Code
                    </th>
                    <th className="px-4 py-2 uppercase text-center">
                      Doc Due Date
                    </th>
                    <th className="px-4 py-2 uppercase text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  {mobileInvoices.length > 0 ? (
                    mobileInvoices.map((invoice) => {
                      const id = invoice._id?.$oid || invoice._id;
                      return (
                        <tr key={id} className="border-b">
                          <td className="px-4 py-2 text-center">
                            {formatDate(invoice.created_at)}
                          </td>
                          <td className="px-4 py-2 text-center">
                            {invoice.CardCode}
                          </td>
                          <td className="px-4 py-2 text-center">
                            {formatDate(invoice.DocDueDate)}
                          </td>
                          <td className="px-4 py-2 flex justify-center gap-2">
                            <Link
                              to={`/MobApproved/${id}`}
                              className="bg-[#E3F2FD] border border-[#2196F3] text-[#1565C0] px-3 py-1 rounded-xl text-sm font-medium hover:bg-[#BBDEFB] transition-colors duration-200"
                            >
                              Open
                            </Link>
                            <button
                              onClick={() => handleMobApprove(id)}
                              className="bg-[#E6F4EA] border border-[#4CAF50] text-[#2E7D32] py-1 px-3 rounded-xl text-sm font-medium hover:bg-[#C8E6C9] transition-colors duration-200"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => openRejectModal(id, true)}
                              className="bg-[#f4e6e6] border border-[#F44336] text-[#C62828] py-1 px-3 rounded-xl text-sm font-medium hover:bg-[#FFCDD2] transition-colors duration-200"
                            >
                              Reject
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td
                        colSpan={4}
                        className="text-center py-6 text-gray-600"
                      >
                        No mobile invoices found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Rejection Modal */}
        {showRejectModal && (
          <div className="fixed inset-0 flex items-center justify-center bg-black/60 z-50">
            <div className="bg-white p-6 rounded shadow-lg w-96">
              <h3 className="text-lg font-semibold mb-4 text-gray-800">
                Reject Invoice
              </h3>
              <textarea
                rows="4"
                className="w-full p-2 border"
                placeholder="Enter rejection reason..."
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
              />
              <div className="flex justify-end space-x-2 mt-4">
                <button
                  onClick={() => setShowRejectModal(false)}
                  className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-600"
                >
                  Cancel
                </button>
                <button
                  onClick={submitRejection}
                  className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-700 disabled:opacity-50"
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

export default ApproveTable;

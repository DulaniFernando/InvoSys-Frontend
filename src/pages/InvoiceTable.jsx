/**
 * @fileoverview Invoice table page displaying approved invoices with search and sorting.
 * Provides comprehensive invoice management with favorites, filtering, and detailed views.
 * @author InvoSys Team
 * @version 1.0.0
 */

import { Link } from "react-router-dom";
import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api, { baseURL } from "../api";

/**
 * Invoice table component with search, sort, and favorite functionality
 * @component
 * @returns {React.JSX.Element} Invoice table with management features
 */
const InvoiceTable = () => {
  const [invoices, setInvoices] = useState([]);
  const [favourites, setFavourites] = useState([]);
  const [isNavbarOpen, setIsNavbarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortColumn, setSortColumn] = useState("approved_at");
  const [sortOrder, setSortOrder] = useState("asc");
  const [activeTab, setActiveTab] = useState("all");

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  useEffect(() => {
    fetchInvoices();

    const storedFavourites = localStorage.getItem("favouriteInvoices");
    if (storedFavourites) {
      setFavourites(JSON.parse(storedFavourites));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("favouriteInvoices", JSON.stringify(favourites));
  }, [favourites]);

  /**
   * Fetches invoices from the API
   * @async
   * @function fetchInvoices
   */
  const fetchInvoices = () => {
    api
      .get("/approved/invoices")
      .then((response) => setInvoices(response.data))
      .catch((error) => console.error("Error fetching invoices:", error));
  };

  const sortInvoices = (invoicesToSort) => {
    return [...invoicesToSort].sort((a, b) => {
      const aValue = a[sortColumn];
      const bValue = b[sortColumn];
      if (aValue < bValue) return sortOrder === "asc" ? -1 : 1;
      if (aValue > bValue) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });
  };

  const filteredInvoices = invoices.filter(
    (invoice) =>
      invoice["created_at"]
        ?.toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      invoice["CardCode"]?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      invoice["DocDueDate"]?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const isFavourite = (id) => favourites.includes(id);

  const shownInvoices = sortInvoices(
    activeTab === "favourites"
      ? filteredInvoices.filter((inv) => isFavourite(inv._id))
      : filteredInvoices
  );

  const handleFavourite = (id) => {
    setFavourites((prev) =>
      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id]
    );
  };

  const removeAllFavourites = () => {
    setFavourites([]);
  };

  const deleteInvoice = (invoiceId) => {
    if (!window.confirm("Are you sure you want to delete this invoice?"))
      return;

    api
      .delete(`/approved/delete/${invoiceId}`)
      .then(() => {
        setInvoices((prev) =>
          prev.filter((invoice) => invoice._id !== invoiceId)
        );
        setFavourites((prev) => prev.filter((id) => id !== invoiceId));
      })
      .catch((error) => {
        console.error("Error deleting invoice:", error);
        alert("Failed to delete invoice.");
      });
  };

  const downloadFile = async (fileId) => {
    try {
      const response = await fetch(`${baseURL}/approved/files/${fileId}`);
      if (!response.ok) throw new Error("Failed to download file");

      const blob = await response.blob();
      const contentDisposition = response.headers.get("Content-Disposition");
      let filename = "downloaded_file";

      if (contentDisposition && contentDisposition.includes("filename=")) {
        filename = contentDisposition
          .split("filename=")[1]
          .replace(/"/g, "")
          .trim();
      }

      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Download failed:", error);
      alert("Download failed: " + error.message);
    }
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#f8f9fa] to-[#e9ecef]">
      {/* Sidebar */}
      <div
        className={`fixed md:relative z-50 transition-transform duration-300 ease-in-out ${
          isNavbarOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0`}
      >
        <Navbar
          isOpen={isNavbarOpen}
          toggleNavbar={() => setIsNavbarOpen(!isNavbarOpen)}
        />
      </div>

      {/* Mobile overlay */}
      {isNavbarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsNavbarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main
        className={`flex-1 transition-all duration-300 ${
          isNavbarOpen ? "md:ml-80" : "md:ml-0"
        } p-4 md:p-6 lg:p-8`}
      >
        {/* Header Section */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 p-6 mb-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold text-[#5F6F65] mb-2">
                Invoice Management
              </h1>
              <p className="text-[#809FB8] text-sm lg:text-base">
                Manage and organize your approved invoices
              </p>
            </div>

            {/* Search and Controls */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex gap-2">
                <select
                  value={sortColumn}
                  onChange={(e) => setSortColumn(e.target.value)}
                  className="px-4 py-2 rounded-xl border border-[#C9DAC0] bg-white/90 text-[#5F6F65] text-sm font-medium shadow-sm hover:border-[#99B2C6] focus:border-[#5F6F65] focus:ring-2 focus:ring-[#5F6F65]/20 transition-all"
                >
                  <option value="DocDate">Doc Date</option>
                  <option value="CardCode">Card Code</option>
                  <option value="DocDueDate">Due Date</option>
                </select>

                <select
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                  className="px-4 py-2 rounded-xl border border-[#C9DAC0] bg-white/90 text-[#5F6F65] text-sm font-medium shadow-sm hover:border-[#99B2C6] focus:border-[#5F6F65] focus:ring-2 focus:ring-[#5F6F65]/20 transition-all"
                >
                  <option value="asc">Ascending</option>
                  <option value="desc">Descending</option>
                </select>
              </div>

              <input
                type="text"
                placeholder="Search invoices..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full sm:w-64 px-4 py-2 rounded-xl border border-[#C9DAC0] bg-white/90 text-[#5F6F65] placeholder-[#809FB8] text-sm shadow-sm hover:border-[#99B2C6] focus:border-[#5F6F65] focus:ring-2 focus:ring-[#5F6F65]/20 transition-all"
              />
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 p-6 mb-6">
          <div className="flex gap-3">
            <button
              onClick={() => setActiveTab("all")}
              className={`flex items-center justify-center px-6 py-3 rounded-xl text-sm font-bold transition-all duration-200 ${
                activeTab === "all"
                  ? "bg-[#5F6F65] text-white shadow-lg transform scale-105"
                  : "bg-[#EEF4EF] text-[#5F6F65] hover:bg-[#C9DAC0] hover:transform hover:scale-105"
              }`}
            >
              <svg
                className="w-4 h-4 mr-2"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              All Invoices
            </button>

            <button
              onClick={() => setActiveTab("favourites")}
              className={`flex items-center justify-center px-6 py-3 rounded-xl text-sm font-bold transition-all duration-200 ${
                activeTab === "favourites"
                  ? "bg-[#5F6F65] text-white shadow-lg transform scale-105"
                  : "bg-[#EEF4EF] text-[#5F6F65] hover:bg-[#C9DAC0] hover:transform hover:scale-105"
              }`}
            >
              <svg
                className="w-4 h-4 mr-2"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              Favourites
            </button>

            {activeTab === "favourites" && favourites.length > 0 && (
              <button
                onClick={removeAllFavourites}
                className="flex items-center justify-center px-4 py-3 rounded-xl text-sm font-bold bg-red-50 border border-red-200 text-red-600 hover:bg-red-100 hover:border-red-300 transition-all duration-200"
              >
                <svg
                  className="w-4 h-4 mr-2"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
                Remove All
              </button>
            )}
          </div>
        </div>

        {/* Invoice Table */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 overflow-hidden">
          <div className="overflow-x-auto">
            <div className="min-w-[900px]">
              <div className="max-h-[calc(100vh-310px)] overflow-y-auto">
                <table className="w-full text-sm">
                  <thead className="sticky top-0 z-10">
                    <tr className="bg-gradient-to-r from-[#5F6F65] to-[#4A5A50] text-white">
                      <th className="px-6 py-4 text-left font-semibold">
                        Uploaded Date
                      </th>
                      <th className="px-6 py-4 text-left font-semibold">
                        Card Code
                      </th>
                      <th className="px-6 py-4 text-left font-semibold">
                        Due Date
                      </th>
                      <th className="px-6 py-4 text-center font-semibold">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#C9DAC0]/30">
                    {shownInvoices.length > 0 ? (
                      shownInvoices.map((invoice, index) => (
                        <tr
                          key={invoice._id}
                          className={`hover:bg-[#EEF4EF]/50 transition-all duration-200 ${
                            index % 2 === 0 ? "bg-white/50" : "bg-[#f8f9fa]/30"
                          }`}
                        >
                          <td className="px-6 py-4 text-[#5F6F65] font-medium">
                            {(() => {
                              const dateStr = invoice.created_at;
                              if (!dateStr) return "-";
                              if (/^\d{8}$/.test(dateStr)) {
                                return `${dateStr.slice(0, 2)}/${dateStr.slice(
                                  2,
                                  4
                                )}/${dateStr.slice(4)}`;
                              }
                              const parsedDate = new Date(dateStr);
                              return !isNaN(parsedDate.getTime())
                                ? parsedDate.toLocaleDateString("en-GB")
                                : dateStr;
                            })()}
                          </td>
                          <td className="px-6 py-4 text-[#5F6F65] font-medium">
                            {invoice.CardCode}
                          </td>
                          <td className="px-6 py-4 text-[#5F6F65] font-medium">
                            {`${invoice.DocDueDate.slice(
                              0,
                              2
                            )}/${invoice.DocDueDate.slice(
                              2,
                              4
                            )}/${invoice.DocDueDate.slice(4)}`}
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex justify-center gap-2">
                              <Link
                                to={`/invoice/${invoice._id}`}
                                className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-medium bg-blue-50 border border-blue-200 text-blue-700 hover:bg-blue-100 hover:border-blue-300 transition-all duration-200"
                              >
                                <svg
                                  className="w-3 h-3 mr-1"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                                  />
                                </svg>
                                Open
                              </Link>

                              <button
                                onClick={() => handleFavourite(invoice._id)}
                                className={`inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                                  isFavourite(invoice._id)
                                    ? "bg-yellow-50 border border-yellow-300 text-yellow-700 hover:bg-yellow-100"
                                    : "bg-gray-50 border border-gray-200 text-gray-600 hover:bg-gray-100"
                                }`}
                              >
                                {isFavourite(invoice._id) ? "★" : "☆"}
                              </button>

                              <button
                                onClick={() => deleteInvoice(invoice._id)}
                                className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-medium bg-red-50 border border-red-200 text-red-700 hover:bg-red-100 hover:border-red-300 transition-all duration-200"
                              >
                                <svg
                                  className="w-3 h-3 mr-1"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                  />
                                </svg>
                                Delete
                              </button>

                              <button
                                onClick={() =>
                                  downloadFile(invoice.uploaded_image_id)
                                }
                                className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-medium bg-green-50 border border-green-200 text-green-700 hover:bg-green-100 hover:border-green-300 transition-all duration-200"
                              >
                                <svg
                                  className="w-3 h-3 mr-1"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                  />
                                </svg>
                                Download
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={4} className="px-6 py-12 text-center">
                          <div className="flex flex-col items-center justify-center text-[#809FB8]">
                            <svg
                              className="w-12 h-12 mb-3 opacity-50"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                              />
                            </svg>
                            <p className="text-lg font-medium">
                              No invoices found
                            </p>
                            <p className="text-sm mt-1">
                              Try adjusting your search or filters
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
        </div>
      </main>
    </div>
  );
};

export default InvoiceTable;

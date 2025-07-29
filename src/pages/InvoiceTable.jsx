import { Link } from "react-router-dom";
import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import axios from "axios";

const InvoiceTable = () => {
  const [invoices, setInvoices] = useState([]);
  const [favourites, setFavourites] = useState([]);
  const [isNavbarOpen, setIsNavbarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortColumn, setSortColumn] = useState("approved_at");
  const [sortOrder, setSortOrder] = useState("asc");
  const [activeTab, setActiveTab] = useState("all");

  // Disable page scroll on mount, restore on unmount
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

  const fetchInvoices = () => {
    axios
      .get(`http://127.0.0.1:8000/approved/invoices`)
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

    axios
      .delete(`http://127.0.0.1:8000/approved/delete/${invoiceId}`)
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
      const response = await fetch(
        `http://127.0.0.1:8000/approved/files/${fileId}`
      );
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
    <div className="flex min-h-screen bg-gray-50 relative">
      {/* Navbar Sidebar */}
      <div
        className={`fixed md:relative z-50 w-80 bg-white border-r border-gray-200 transition-transform duration-300 ease-in-out
          ${
            isNavbarOpen ? "translate-x-0" : "-translate-x-full"
          } md:translate-x-0`}
      >
        <Navbar
          isOpen={isNavbarOpen}
          toggleNavbar={() => setIsNavbarOpen(!isNavbarOpen)}
        />
      </div>

      {/* Overlay on mobile when navbar open */}
      {isNavbarOpen && (
        <div
          className="fixed inset-0 bg-black opacity-40 z-40 md:hidden"
          onClick={() => setIsNavbarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Main content */}
      <main
        className={`flex-1 p-6 md:p-8 transition-all duration-300 ${
          isNavbarOpen ? "md:ml-80" : "md:ml-0"
        } flex flex-col`}
      >
        {/* Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-3">
          <div className="flex items-center gap-3">
            <select
              value={sortColumn}
              onChange={(e) => setSortColumn(e.target.value)}
              className="px-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="DocDate">Doc Date</option>
              <option value="CardCode">Card Code</option>
              <option value="DocDueDate">Due Date</option>
            </select>

            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="px-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </select>

            {activeTab === "favourites" && favourites.length > 0 && (
              <button
                onClick={removeAllFavourites}
                className="bg-red-50 border border-red-400 text-red-700 py-1 px-3 rounded-xl text-sm font-medium hover:bg-red-100 transition duration-200"
              >
                Remove All Favourites
              </button>
            )}
          </div>

          <input
            type="text"
            placeholder="Search invoices..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full sm:w-64 px-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-3">
          <button
            onClick={() => setActiveTab("all")}
            className={`flex w-[100px] h-[50px] items-center justify-center rounded-[15px] px-4 py-1.5 text-sm font-bold shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 cursor-pointer ${
              activeTab === "all"
                ? "bg-[#5F6F65] text-white focus-visible:outline-[#5F6F65]"
                : "bg-gray-200 text-gray-700 hover:bg-green-100 focus-visible:outline-green-700"
            }`}
          >
            All
          </button>

          <button
            onClick={() => setActiveTab("favourites")}
            className={`flex w-[100px] h-[50px] items-center justify-center rounded-[15px] px-4 py-1.5 text-sm font-bold shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 cursor-pointer ${
              activeTab === "favourites"
                ? "bg-[#5F6F65] text-white focus-visible:outline-[#5F6F65]"
                : "bg-gray-200 text-gray-700 hover:bg-green-100 focus-visible:outline-green-700"
            }`}
          >
            Favourites
          </button>
        </div>

        {/* Table */}
        <div className="rounded-xl shadow bg-white overflow-hidden">
          <div className="min-w-[1100px]">
            <div className="overflow-x-auto max-h-[calc(100vh-150px)] overflow-y-auto border border-gray-300 rounded-lg">
              <table className="w-full text-left text-gray-800 text-sm">
                <thead>
                  <tr className="bg-[#eef4e9] font-semibold text-gray-600 sticky top-0 z-10 border-b border-gray-300">
                    <th className="px-6 py-3 text-center rounded-tl-lg">
                      Uploaded Date
                    </th>
                    <th className="px-6 py-3 text-center">Card Code</th>
                    <th className="px-6 py-3 text-center">Due Date</th>
                    <th className="px-6 py-3 text-center rounded-tr-lg">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {shownInvoices.length > 0 ? (
                    shownInvoices.map((invoice) => (
                      <tr
                        key={invoice._id}
                        className="border-t border-gray-300 hover:bg-gray-50 transition text-center"
                      >
                        <td className="px-6 py-4 text-center font-medium">
                          {(() => {
                            const dateStr = invoice.created_at;
                            if (!dateStr) return "-";

                            // Format for 'DDMMYYYY' (e.g., '24072025')
                            if (/^\d{8}$/.test(dateStr)) {
                              return `${dateStr.slice(0, 2)}/${dateStr.slice(
                                2,
                                4
                              )}/${dateStr.slice(4, 8)}`;
                            }

                            // Format for ISO string (e.g., '2025-07-24T10:22:13Z')
                            const parsedDate = new Date(dateStr);
                            if (!isNaN(parsedDate.getTime())) {
                              return parsedDate.toLocaleDateString("en-GB"); // DD/MM/YYYY
                            }

                            // Fallback for unknown formats
                            return dateStr;
                          })()}
                        </td>
                        <td className="px-6 py-4">{invoice.CardCode}</td>
                        <td className="px-6 py-4">
                          {`${invoice.DocDueDate.slice(
                            0,
                            2
                          )}/${invoice.DocDueDate.slice(
                            2,
                            4
                          )}/${invoice.DocDueDate.slice(4)}`}
                        </td>
                        <td className="px-6 py-4 flex justify-center gap-2">
                          <Link
                            to={`/invoice/${invoice._id}`}
                            className="bg-[#E3F2FD] border border-[#2196F3] text-[#1565C0] px-3 py-1 rounded-xl text-sm font-medium hover:bg-[#BBDEFB] transition flex items-center justify-center"
                          >
                            Open
                          </Link>

                          <button
                            onClick={() => handleFavourite(invoice._id)}
                            className={`px-3 py-1 rounded-xl text-sm font-medium transition-colors duration-200 ${
                              isFavourite(invoice._id)
                                ? "bg-yellow-50 border border-yellow-400 text-yellow-700 hover:bg-yellow-100"
                                : "bg-gray-100 border border-gray-300 text-gray-600 hover:bg-yellow-50 hover:text-yellow-600"
                            }`}
                            title={
                              isFavourite(invoice._id)
                                ? "Unfavourite"
                                : "Favourite"
                            }
                          >
                            {isFavourite(invoice._id) ? "★" : "☆"}
                          </button>

                          <button
                            onClick={() => deleteInvoice(invoice._id)}
                            className="bg-[#FDECEA] border border-[#F44336] text-[#C62828] px-3 py-1 rounded-xl text-sm font-medium hover:bg-[#FFCDD2] transition"
                            title="Delete"
                          >
                            Delete
                          </button>

                          <button
                            onClick={() =>
                              downloadFile(invoice.uploaded_image_id)
                            }
                            className="bg-[#E6F4EA] border border-[#4CAF50] text-[#2E7D32] px-3 py-1 rounded-xl text-sm font-medium hover:bg-[#C8E6C9] transition"
                            title="Download"
                          >
                            Download
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan={4}
                        className="text-center py-6 text-gray-500"
                      >
                        No invoices found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default InvoiceTable;

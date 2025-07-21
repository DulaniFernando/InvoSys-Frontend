import { Link } from "react-router-dom";
import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import axios from "axios";
import { FaSun, FaMoon } from "react-icons/fa";
import {
  ArrowDownTrayIcon,
  TrashIcon,
  StarIcon as StarSolid,
} from "@heroicons/react/24/solid";
import { StarIcon as StarOutline } from "@heroicons/react/24/outline";

const InvoiceTable = () => {
  const [invoices, setInvoices] = useState([]);
  const [favourites, setFavourites] = useState([]);
  const [isNavbarOpen, setIsNavbarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortColumn, setSortColumn] = useState("DocDate");
  const [sortOrder, setSortOrder] = useState("asc");
  const [activeTab, setActiveTab] = useState("all");
  const [darkMode, setDarkMode] = useState(false);
  useEffect(() => {
    setIsNavbarOpen(true);
  }, []);

  const toggleNavbar = () => setIsNavbarOpen(!isNavbarOpen);

  useEffect(() => {
    fetchInvoices();

    // Load favourites from localStorage
    const storedFavourites = localStorage.getItem("favouriteInvoices");
    if (storedFavourites) {
      setFavourites(JSON.parse(storedFavourites));
    }

    // Load dark mode preference
    const storedDarkMode = localStorage.getItem("darkMode");
    if (storedDarkMode) {
      setDarkMode(JSON.parse(storedDarkMode));
    }
  }, []);

  // Sync favourites to localStorage
  useEffect(() => {
    localStorage.setItem("favouriteInvoices", JSON.stringify(favourites));
  }, [favourites]);

  // Sync dark mode to localStorage
  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);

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
      invoice["DocDate"]
        ?.toString()
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      invoice["CardCode"]?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      invoice["DocDueDate"]
        ?.toString()
        .toLowerCase()
        .includes(searchQuery.toLowerCase())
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
    <div
      className={`flex min-h-screen ${
        darkMode ? "bg-gray-900 text-gray-100" : "bg-white text-gray-900"
      }`}
    >
      <Navbar
        isOpen={isNavbarOpen}
        toggleNavbar={() => setIsNavbarOpen(!isNavbarOpen)}
      />

      <div
        className={`flex-1 p-8 transition-all duration-300 ${
          isNavbarOpen ? "ml-[320px]" : "ml-[80px]"
        }`}
      >
        {/* Dark Mode Toggle */}
        <div className="mb-4 flex justify-end">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-full focus:outline-none transition-colors duration-300 ${
              darkMode
                ? "bg-yellow-400 text-gray-900 hover:bg-yellow-500"
                : "bg-gray-800 text-white hover:bg-gray-700"
            }`}
            aria-label="Toggle Dark Mode"
          >
            {darkMode ? <FaSun size={20} /> : <FaMoon size={20} />}
          </button>
        </div>

        {/* Controls */}
        <div className="flex items-center mb-6 gap-4">
          <select
            value={sortColumn}
            onChange={(e) => setSortColumn(e.target.value)}
            className="px-4 py-2 rounded-lg bg-gray-200 text-gray-900"
          >
            <option value="DocDate">Doc Date</option>
            <option value="CardCode">Card Code</option>
            <option value="DocDueDate">Due Date</option>
          </select>

          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="px-4 py-2 rounded-lg bg-gray-200 text-gray-900"
          >
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>

          {/* Show Remove All in Favourites Tab */}
          {activeTab === "favourites" && favourites.length > 0 && (
            <button
              onClick={removeAllFavourites}
              className="px-4 py-2 rounded-lg bg-red-400 hover:bg-red-600 text-white font-semibold"
            >
              Remove All Favourites
            </button>
          )}
        </div>

        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setActiveTab("all")}
            className={`px-4 py-2 rounded-lg font-semibold ${
              activeTab === "all"
                ? "bg-[#5F6F65] text-white"
                : "bg-gray-200 text-gray-700"
            }`}
          >
            All
          </button>
          <button
            onClick={() => setActiveTab("favourites")}
            className={`px-4 py-2 rounded-lg font-semibold ${
              activeTab === "favourites"
                ? "bg-[#5F6F65] text-white"
                : "bg-gray-200 text-gray-700"
            }`}
          >
            Favourites
          </button>
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`ml-auto w-2xl px-4 py-2 rounded-lg border ${
              darkMode ? "bg-gray-800 text-gray-100" : "bg-white text-gray-900"
            } border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#5F6F65]`}
          />
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table
            className={`w-full border-collapse shadow-sm overflow-hidden ${
              darkMode
                ? "bg-gray-800 text-gray-100 rounded-lg"
                : "bg-[#C9DABF] text-gray-900 rounded-lg"
            }`}
          >
            <thead>
              <tr className="bg-[#5F6F65] text-white">
                <th className="px-6 py-3 text-left rounded-tl-lg">Doc Date</th>
                <th className="px-6 py-3 text-left">Card Code</th>
                <th className="px-6 py-3 text-left">Due Date</th>
                <th className="px-6 py-3 text-left rounded-tr-lg">Actions</th>
              </tr>
            </thead>
            <tbody>
              {shownInvoices.map((invoice) => (
                <tr key={invoice._id}>
                  <td colSpan={4} className="px-3 py-3 border-b border-black">
                    <div
                      className={`rounded-md shadow-sm p-4 flex items-center justify-between w-full ${
                        darkMode
                          ? "bg-gray-700 text-gray-100"
                          : "bg-white text-gray-900"
                      }`}
                      style={{ minHeight: "75%", height: "calc(100% - 4px)" }}
                    >
                      <div className="flex-1 grid grid-cols-4 gap-4 items-center">
                        <span className="font-medium text-[#5F6F65]">
                          {`${invoice.DocDate.slice(
                            0,
                            2
                          )}/${invoice.DocDate.slice(
                            2,
                            4
                          )}/${invoice.DocDate.slice(4)}`}
                        </span>

                        <span>{invoice.CardCode}</span>
                        <span>
                          {`${invoice.DocDueDate.slice(
                            0,
                            2
                          )}/${invoice.DocDueDate.slice(
                            2,
                            4
                          )}/${invoice.DocDueDate.slice(4)}`}
                        </span>

                        <div className="flex gap-2 flex-wrap">
                          <Link
                            to={`/invoice/${invoice._id}`}
                            className="bg-[#E3F2FD] border border-[#2196F3] text-[#1565C0] px-3 py-1 rounded-xl text-sm font-medium hover:bg-[#BBDEFB] transition-colors duration-200 flex items-center justify-center"
                          >
                            Open
                          </Link>

                          <button
                            onClick={() => handleFavourite(invoice._id)}
                            className={`p-2 rounded-xl text-sm font-medium transition-colors duration-200 ${
                              isFavourite(invoice._id)
                                ? "bg-[#FFF8E1] border border-[#FBC02D] text-[#F9A825] hover:bg-[#FFECB3]"
                                : "bg-[#F5F5F5] border border-[#BDBDBD] text-[#9E9E9E] hover:bg-[#FFF9C4] hover:text-[#FBC02D]"
                            }`}
                            title={
                              isFavourite(invoice._id)
                                ? "Unfavourite"
                                : "Favourite"
                            }
                          >
                            {isFavourite(invoice._id) ? (
                              <StarSolid className="h-5 w-5" />
                            ) : (
                              <StarOutline className="h-5 w-5" />
                            )}
                          </button>

                          <button
                            onClick={() => deleteInvoice(invoice._id)}
                            className="bg-[#FDECEA] border border-[#F44336] text-[#C62828] p-2 rounded-xl text-sm font-medium hover:bg-[#FFCDD2] transition-colors duration-200"
                            title="Delete"
                          >
                            <TrashIcon className="h-5 w-5" />
                          </button>

                          <button
                            onClick={() =>
                              downloadFile(invoice.uploaded_image_id)
                            }
                            className="bg-[#E6F4EA] border border-[#4CAF50] text-[#2E7D32] p-2 rounded-xl text-sm font-medium hover:bg-[#C8E6C9] transition-colors duration-200"
                            title="Download"
                          >
                            <ArrowDownTrayIcon className="h-5 w-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {shownInvoices.length === 0 && (
            <div className="text-gray-600 text-center mt-6">
              No invoices found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InvoiceTable;

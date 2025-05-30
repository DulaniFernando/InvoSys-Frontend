import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import axios from 'axios';

const InvoiceTable = () => {
  const [invoices, setInvoices] = useState([]);
  const [isNavbarOpen, setIsNavbarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('all');
  const [favourites, setFavourites] = useState([]);
  const [sortColumn, setSortColumn] = useState('Invoice ID');
  const [sortOrder, setSortOrder] = useState('asc');

  useEffect(() => {
    fetchInvoices();
  }, []);

  const fetchInvoices = () => {
    axios.get(`http://127.0.0.1:8000/approved/invoices`)
      .then((response) => setInvoices(response.data))
      .catch((error) => console.error("Error fetching invoices:", error));
  };

  const toggleNavbar = () => {
    setIsNavbarOpen(!isNavbarOpen);
  };

  const toggleFavourite = (invoiceId) => {
    setFavourites((prev) =>
      prev.includes(invoiceId)
        ? prev.filter((id) => id !== invoiceId)
        : [...prev, invoiceId]
    );
  };

  const deleteInvoice = (invoiceId) => {
    if (!window.confirm("Are you sure you want to delete this invoice?")) return;

    axios.delete(`http://127.0.0.1:8000/approved/delete/${invoiceId}`)
      .then(() => {
        setInvoices((prev) => prev.filter((invoice) => invoice['Invoice ID'] !== invoiceId));
        setFavourites((prev) => prev.filter((id) => id !== invoiceId));
      })
      .catch((error) => {
        console.error("Error deleting invoice:", error);
        alert("Failed to delete invoice.");
      });
  };

  const sortInvoices = (invoices) => {
    return [...invoices].sort((a, b) => {
      const aValue = a[sortColumn];
      const bValue = b[sortColumn];

      if (aValue < bValue) return sortOrder === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });
  };

  const shownInvoices = activeTab === 'all'
    ? sortInvoices(invoices)
    : sortInvoices(invoices.filter((invoice) => favourites.includes(invoice['Invoice ID'])));

  const downloadFile = async (fileId) => {
    try {
      const response = await fetch(`http://127.0.0.1:8000/files/${fileId}`);

      if (!response.ok) {
        throw new Error("Failed to download file");
      }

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
    <div className="flex min-h-screen">
      <Navbar isOpen={isNavbarOpen} toggleNavbar={toggleNavbar} />

      <div className={`flex-1 p-8 transition-all duration-300 ${isNavbarOpen ? 'ml-[320px]' : 'ml-[80px]'}`}>
        {/* Tabs */}
        <div className="flex gap-4 mb-6">
          {['all', 'favourites'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg font-semibold ${activeTab === tab ? 'bg-[#5F6F65] text-white' : 'bg-gray-200 text-gray-800'}`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Sorting options */}
        <div className="flex gap-4 mb-6">
          <select
            value={sortColumn}
            onChange={(e) => setSortColumn(e.target.value)}
            className="px-4 py-2 rounded-lg bg-gray-200"
          >
            <option value="Invoice ID">Invoice ID</option>
            <option value="Invoice Date">Invoice Date</option>
            <option value="Customer ID">Customer ID</option>
          </select>

          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="px-4 py-2 rounded-lg bg-gray-200"
          >
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse rounded-lg shadow-sm">
            <thead>
              <tr className="bg-[#5F6F65] text-white">
                <th className="px-6 py-3 text-left">Invoice ID</th>
                <th className="px-6 py-3 text-left">Invoice Date</th>
                <th className="px-6 py-3 text-left">Customer ID</th>
                <th className="px-6 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {shownInvoices.map((invoice) => {
                const id = invoice['Invoice ID'];
                const isFav = favourites.includes(id);

                return (
                  <tr key={id} className="hover:bg-gray-100 border-b border-gray-300">
                    <td className="px-6 py-4 text-[#5F6F65] font-medium">
                      <Link to={`/invoice/${id}`} className="hover:underline">
                        {id}
                      </Link>
                    </td>
                    <td className="px-6 py-4">{invoice['Invoice Date']}</td>
                    <td className="px-6 py-4">{invoice['Customer ID']}</td>
                    <td className="px-6 py-4 flex gap-2">
                      <button
                        onClick={() => toggleFavourite(id)}
                        className={`px-3 py-1 rounded-lg font-semibold ${isFav ? 'bg-yellow-400 text-white' : 'bg-gray-200 text-gray-800'}`}
                      >
                        {isFav ? 'Unfavourite' : 'Favourite'}
                      </button>

                      {activeTab === 'all' && (
                        <>
                          <button
                            onClick={() => deleteInvoice(id)}
                            className="px-3 py-1 rounded-lg font-semibold bg-red-500 text-white"
                          >
                            Delete
                          </button>

                          <button
                            onClick={() => downloadFile(invoice.uploaded_image_id)}
                            className="px-3 py-1 rounded-lg font-semibold bg-blue-500 text-white"
                          >
                            Download
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {shownInvoices.length === 0 && (
            <div className="text-gray-600 text-center mt-6">
              {activeTab === 'favourites'
                ? 'No favourite invoices yet.'
                : 'No invoices found.'}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InvoiceTable;

import { Link } from 'react-router-dom';
import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import axios from 'axios';

const InvoiceTable = () => {
  const [invoices, setInvoices] = useState([]);
  const [favourites, setFavourites] = useState([]);
  const [isNavbarOpen, setIsNavbarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortColumn, setSortColumn] = useState('DocDate');
  const [sortOrder, setSortOrder] = useState('asc');
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    fetchInvoices();

    // Load favourites from localStorage
    const storedFavourites = localStorage.getItem("favouriteInvoices");
    if (storedFavourites) {
      setFavourites(JSON.parse(storedFavourites));
    }
  }, []);

  // Sync favourites to localStorage
  useEffect(() => {
    localStorage.setItem("favouriteInvoices", JSON.stringify(favourites));
  }, [favourites]);

  const fetchInvoices = () => {
    axios.get(`http://127.0.0.1:8000/approved/invoices`)
      .then((response) => setInvoices(response.data))
      .catch((error) => console.error("Error fetching invoices:", error));
  };

  const sortInvoices = (invoicesToSort) => {
    return [...invoicesToSort].sort((a, b) => {
      const aValue = a[sortColumn];
      const bValue = b[sortColumn];
      if (aValue < bValue) return sortOrder === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });
  };

  const filteredInvoices = invoices.filter((invoice) =>
    invoice['DocDate']?.toString().toLowerCase().includes(searchQuery.toLowerCase()) ||
    invoice['CardCode']?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    invoice['DocDueDate']?.toString().toLowerCase().includes(searchQuery.toLowerCase())
  );

  const isFavourite = (id) => favourites.includes(id);

  const shownInvoices = sortInvoices(
    activeTab === 'favourites'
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
    if (!window.confirm("Are you sure you want to delete this invoice?")) return;

    axios.delete(`http://127.0.0.1:8000/approved/delete/${invoiceId}`)
      .then(() => {
        setInvoices((prev) => prev.filter((invoice) => invoice._id !== invoiceId));
        setFavourites((prev) => prev.filter((id) => id !== invoiceId));
      })
      .catch((error) => {
        console.error("Error deleting invoice:", error);
        alert("Failed to delete invoice.");
      });
  };

  const downloadFile = async (fileId) => {
    try {
      const response = await fetch(`http://127.0.0.1:8000/approved/files/${fileId}`);
      if (!response.ok) throw new Error("Failed to download file");

      const blob = await response.blob();
      const contentDisposition = response.headers.get("Content-Disposition");
      let filename = "downloaded_file";

      if (contentDisposition && contentDisposition.includes("filename=")) {
        filename = contentDisposition.split("filename=")[1].replace(/"/g, "").trim();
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
      <Navbar isOpen={isNavbarOpen} toggleNavbar={() => setIsNavbarOpen(!isNavbarOpen)} />

      <div className={`flex-1 p-8 transition-all duration-300 ${isNavbarOpen ? 'ml-[320px]' : 'ml-[80px]'}`}>
        {/* Tabs */}
        

        {/* Controls */}
        <div className="flex items-center mb-6 gap-4">
          <select
            value={sortColumn}
            onChange={(e) => setSortColumn(e.target.value)}
            className="px-4 py-2 rounded-lg bg-gray-200"
          >
            <option value="DocDate">Doc Date</option>
            <option value="CardCode">Card Code</option>
            <option value="DocDueDate">Due Date</option>
          </select>

          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="px-4 py-2 rounded-lg bg-gray-200"
          >
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>

          

          {/* Show Remove All in Favourites Tab */}
          {activeTab === 'favourites' && favourites.length > 0 && (
            <button
              onClick={removeAllFavourites}
              className="px-4 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white font-semibold"
            >
              Remove All Favourites
            </button>
          )}
        </div>
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-4 py-2 rounded-lg font-semibold ${activeTab === 'all' ? 'bg-[#5F6F65] text-white' : 'bg-gray-200 text-gray-700'}`}
          >
            All
          </button>
          <button
            onClick={() => setActiveTab('favourites')}
            className={`px-4 py-2 rounded-lg font-semibold ${activeTab === 'favourites' ? 'bg-[#5F6F65] text-white' : 'bg-gray-200 text-gray-700'}`}
          >
            Favourites
          </button>
             <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="ml-auto w-2xl px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#5F6F65]"
          />
        </div>
        
       

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse rounded-lg shadow-sm">
            <thead>
              <tr className="bg-[#5F6F65] text-white">
                <th className="px-6 py-3 text-left">Doc Date</th>
                <th className="px-6 py-3 text-left">Card Code</th>
                <th className="px-6 py-3 text-left">Due Date</th>
                <th className="px-6 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {shownInvoices.map((invoice) => (
                <tr key={invoice._id} className="hover:bg-gray-100 border-b border-gray-300">
                  <td className="px-6 py-4 text-[#5F6F65] font-medium">{invoice.DocDate}</td>
                  <td className="px-6 py-4">{invoice.CardCode}</td>
                  <td className="px-6 py-4">{invoice.DocDueDate}</td>
                  <td className="px-6 py-4 flex gap-2 flex-wrap">
                    <Link
                      to={`/invoice/${invoice._id}`}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm flex items-center justify-center"
                    >
                      Open
                    </Link>
                    <button
                      onClick={() => handleFavourite(invoice._id)}
                      className={`px-3 py-1 rounded text-sm ${isFavourite(invoice._id)
                        ? 'bg-yellow-600 text-white'
                        : 'bg-yellow-500 hover:bg-yellow-600 text-white'
                        }`}
                    >
                      {isFavourite(invoice._id) ? 'Unfavourite' : 'Favourite'}
                    </button>
                    <button
                      onClick={() => deleteInvoice(invoice._id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
                    >
                      Delete
                    </button>
                    <button
                      onClick={() => downloadFile(invoice.uploaded_image_id)}
                      className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm"
                    >
                      Download
                    </button>
                    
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

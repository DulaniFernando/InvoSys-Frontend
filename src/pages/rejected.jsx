import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import axios from 'axios';

const RejectTable = () => {
  const [invoices, setInvoices] = useState([]);
  const [isNavbarOpen, setIsNavbarOpen] = useState(false);

  useEffect(() => {
    fetchInvoices();
  }, []);

  const fetchInvoices = () => {
    axios.get(`http://127.0.0.1:8000/approved/rejects`)
      .then((response) => setInvoices(response.data))
      .catch((error) => console.error("Error fetching invoices:", error));
  };

  const toggleNavbar = () => {
    setIsNavbarOpen(!isNavbarOpen);
  };

  const deleteFile = async (fileId) => {
    try {
      await axios.post(`http://127.0.0.1:8000/approved/todelete/${fileId}`);
      setInvoices((prev) => prev.filter((inv) => {
        const id = typeof inv._id === 'object' ? inv._id.$oid : inv._id;
        return id !== fileId;
      }));
      alert("File deleted!");
    } catch (error) {
      console.error("Error deleting file:", error);
      alert("Failed to delete file");
    }
  };

  return (
    <div className="flex min-h-screen bg-[#F1F5F7]">
      <Navbar isOpen={isNavbarOpen} toggleNavbar={toggleNavbar} />

      <div className={`flex-1 p-8 transition-all duration-300 ${isNavbarOpen ? 'ml-[320px]' : 'ml-[50px]'}`}>
        <div className="overflow-x-auto bg-[#F1F5F7]">
          <table className="w-full border-collapse shadow-sm">
            <thead>
              <tr className="bg-[#5F6F65] text-white">
                <th className="px-6 py-3 text-left">ID</th>
                <th className="px-6 py-3 text-left">Doc Date</th>
                <th className="px-6 py-3 text-left">Card Code</th>
                <th className="px-6 py-3 text-left">Doc Due Date</th>
                <th className="px-6 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {invoices.length > 0 ? (
                invoices.map((invoice) => {
                  const id = invoice._id?.$oid || invoice._id;

                  return (
                    <tr key={id} className="hover:bg-gray-300 border-b border-black">
                      <td className="px-6 py-4 text-[#5F6F65] font-medium">
                        <Link to={`/approval/${id}`} className="hover:text-green-500">
                          {id}
                        </Link>
                      </td>
                      <td className="px-6 py-4">{invoice.DocDate}</td>
                      <td className="px-6 py-4">{invoice.CardCode}</td>
                      <td className="px-6 py-4">{invoice.DocDueDate}</td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => deleteFile(id)}
                          className="px-3 py-1 rounded-lg font-semibold bg-red-500 text-white"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={5} className="text-center py-6 text-gray-600">
                    No invoices found.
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

export default RejectTable;

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import axios from 'axios';

const ApproveTable = () => {
  const [invoices, setInvoices] = useState([]);
  const [isNavbarOpen, setIsNavbarOpen] = useState(false);

  useEffect(() => {
    fetchInvoices();
  }, []);

  const fetchInvoices = () => {
    axios.get(`http://127.0.0.1:8000/approved/approvals`)
      .then((response) => setInvoices(response.data))
      .catch((error) => console.error("Error fetching invoices:", error));
  };

  const toggleNavbar = () => {
    setIsNavbarOpen(!isNavbarOpen);
  };

  const approveFile = async (fileId) => {
    try {
      await axios.post(`http://127.0.0.1:8000/approved/approve/${fileId}`);
      setInvoices((prev) => prev.filter((inv) => inv._id !== fileId));
      alert("File approved!");
    } catch (error) {
      console.error("Error approving file:", error);
      alert("Failed to approve file");
    }
  };

  const rejectFile = async (fileId) => {
    try {
      await axios.post(`http://127.0.0.1:8000/approved/reject/${fileId}`);
      setInvoices((prev) => prev.filter((inv) => inv._id !== fileId));
      alert("File rejected!");
    } catch (error) {
      console.error("Error rejecting file:", error);
      alert("Failed to reject file");
    }
  };

  return (
    <div className="flex min-h-screen bg-[#F1F5F7]">
      <Navbar isOpen={isNavbarOpen} toggleNavbar={toggleNavbar} />

      <div className={`flex-1 p-8 transition-all duration-300 ${isNavbarOpen? 'ml-[320px]' : 'ml-[50px]' }`}>
        <div className="overflow-x-auto bg-[#F1F5F7]"> 
          <table className="w-full border-collapse shadow-sm">
            <thead>
              <tr className="bg-[#5F6F65] text-white">
                <th className="px-6 py-3 text-left">Invoice ID</th>
                <th className="px-6 py-3 text-left">Invoice Date</th>
                <th className="px-6 py-3 text-left">Customer ID</th>
                <th className="px-6 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((invoice) => {
                const id = invoice['Invoice ID'];

                return (
                  <tr key={id} className="hover:bg-gray-300 border-b border-black">
                    <td className="px-6 py-4 text-[#5F6F65] font-medium">
                      <Link to={`/approval/${id}`} className="hover:text-green-500">
                        {id}
                      </Link>
                    </td>
                    <td className="px-6 py-4">{invoice['Invoice Date']}</td>
                    <td className="px-6 py-4">{invoice['Customer ID']}</td>
                    <td className="px-6 py-4 flex gap-2">
                      <button
                        onClick={() => approveFile(invoice._id)}
                        className="px-3 py-1 rounded-lg font-semibold bg-green-500 text-white"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => rejectFile(invoice._id)}
                        className="px-3 py-1 rounded-lg font-semibold bg-red-500 text-white"
                      >
                        Reject
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {invoices.length === 0 && (
            <div className="text-gray-600 text-center mt-6">
              No invoices found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ApproveTable;

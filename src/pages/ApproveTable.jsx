

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';

const ApproveTable = () => {
  const [invoices, setInvoices] = useState([]);
  const [isNavbarOpen, setIsNavbarOpen] = useState(false);

  useEffect(() => {
    fetchInvoices();
  }, []);

  const fetchInvoices = async () => {
    try {
      const res = await axios.get(`http://127.0.0.1:8000/approved/extracted`);
      setInvoices(res.data);
    } catch (err) {
      console.error('Fetch error:', err);
    }
  };

  const handleApprove = async (id) => {
    if (!id) return;
    try {
      await axios.post(`http://127.0.0.1:8000/approved/approve/${id}`);
      setInvoices((prev) =>
        prev.filter((invoice) => {
          const invId = typeof invoice._id === 'object' ? invoice._id.$oid : invoice._id;
          return invId !== id;
        })
      );
    } catch (error) {
      console.error(`Approval failed for ID ${id}:`, error);
    }
  };

  const handleReject = async (id) => {
    if (!id) return;
    try {
      await axios.post(`http://127.0.0.1:8000/approved/reject/${id}`);
      setInvoices((prev) =>
        prev.filter((invoice) => {
          const invId = typeof invoice._id === 'object' ? invoice._id.$oid : invoice._id;
          return invId !== id;
        })
      );
    } catch (error) {
      console.error(`Rejection failed for ID ${id}:`, error);
    }
  };

  const toggleNavbar = () => {
    setIsNavbarOpen((prev) => !prev);
  };

  return (
    <div className="flex min-h-screen bg-[#F1F5F7]">
      {/* Sidebar */}
      <Navbar isOpen={isNavbarOpen} toggleNavbar={toggleNavbar} />

      {/* Main Content */}
      <div
        className={`flex-1 p-8 transition-all duration-300 ${
          isNavbarOpen ? 'ml-[320px]' : 'ml-[50px]'
        }`}
      >
        <table className="w-full border-collapse shadow-sm">
          <thead>
            <tr className="bg-[#5F6F65] text-white">
              <th className="px-6 py-3 text-left">ID</th>
              <th className="px-6 py-3 text-left">Doc Date</th>
              <th className="px-6 py-3 text-left">Card code</th>
              <th className="px-6 py-3 text-left">Doc due date</th>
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
                    <td className="px-6 py-4 space-x-2">
                      <Link
                        to={`/approval/${id}`}
                        className="bg-blue-600 hover:bg-blue-700 text-white py-1 px-3 rounded"
                      >
                        Open
                      </Link>
                      <button
                        onClick={() => handleApprove(id)}
                        className="bg-green-600 hover:bg-green-700 text-white py-1 px-3 rounded"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleReject(id)}
                        className="bg-red-600 hover:bg-red-700 text-white py-1 px-3 rounded"
                      >
                        Reject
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
  );
};

export default ApproveTable;

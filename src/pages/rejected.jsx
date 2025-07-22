import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';

const RejectTable = () => {
  const [invoices, setInvoices] = useState([]);
  const [isNavbarOpen, setIsNavbarOpen] = useState(true); // default open
  const [isVisible, setIsVisible] = useState(false); // for transition

  useEffect(() => {
    fetchInvoices();
    // Trigger the animation
    setTimeout(() => setIsVisible(true), 50);
  }, []);

  const fetchInvoices = () => {
    axios
      .get(`http://127.0.0.1:8000/approved/rejects`)
      .then((response) => setInvoices(response.data))
      .catch((error) => console.error("Error fetching invoices:", error));
  };

  const toggleNavbar = () => {
    setIsNavbarOpen(!isNavbarOpen);
  };

  const deleteFile = async (fileId) => {
    try {
      await axios.post(`http://127.0.0.1:8000/approved/todelete/${fileId}`);
      setInvoices((prev) =>
        prev.filter((inv) => {
          const id = typeof inv._id === 'object' ? inv._id.$oid : inv._id;
          return id !== fileId;
        })
      );
      alert("File deleted!");
    } catch (error) {
      console.error("Error deleting file:", error);
      alert("Failed to delete file");
    }
  };

  return (
    <div className="flex bg-[#F1F5F7] min-h-screen px-18">
      {/* Sidebar Navbar */}
      <Navbar isOpen={isNavbarOpen} toggleNavbar={toggleNavbar} />

      {/* Main Content with fade-in transition */}
      <div
        className={`flex-1 p-8 transform transition-all duration-700 ease-out ${
          isNavbarOpen ? 'ml-[250px]' : 'ml-[64px]'
        } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
      >
        <h2 className="text-2xl font-semibold mb-6 text-[#5F6F65]">Rejected Invoices</h2>

        <div className="overflow-x-auto bg-white rounded-lg shadow-md ">
          <table className="w-full table-auto border-collapse">
            <thead>
              <tr className="bg-[#5F6F65] text-white">
                <th className="px-6 py-3 text-left">Rejection Reason</th>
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
                  const reason = invoice.rejection_reason || "No reason provided";

                  return (
                    <tr key={id} className="hover:bg-gray-100 border-b">
                      <td className="px-6 py-4 text-[#5F6F65] font-medium">{reason}</td>
                      <td className="px-6 py-4">{invoice.DocDate}</td>
                      <td className="px-6 py-4">{invoice.CardCode}</td>
                      <td className="px-6 py-4">{invoice.DocDueDate}</td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => deleteFile(id)}
                          className="bg-[#f4e6e6] border border-[#F44336] text-[#C62828] py-1 px-3 rounded-xl text-sm font-medium hover:bg-[#FFCDD2] transition duration-200"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={5} className="text-center py-6 text-gray-500">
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

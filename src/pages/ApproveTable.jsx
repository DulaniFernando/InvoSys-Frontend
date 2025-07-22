import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';
import { FaSun, FaMoon } from 'react-icons/fa';

const ApproveTable = () => {
  const [invoices, setInvoices] = useState([]);
  const [mobileInvoices, setMobileInvoices] = useState([]);
  const [isNavbarOpen, setIsNavbarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [currentRejectId, setCurrentRejectId] = useState(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [isMobileReject, setIsMobileReject] = useState(false);

  useEffect(() => {
    setIsNavbarOpen(true);
  }, []);

  useEffect(() => {
    fetchInvoices();
    fetchMobileInvoices();
  }, []);

  const fetchInvoices = async () => {
    try {
      const res = await axios.get(`http://127.0.0.1:8000/approved/extracted`);
      setInvoices(res.data);
    } catch (err) {
      console.error('Fetch error:', err);
    }
  };

  const fetchMobileInvoices = async () => {
    try {
      const res = await axios.get(`http://127.0.0.1:8000/approved/extractedM`);
      setMobileInvoices(res.data);
    } catch (err) {
      console.error('Mobile fetch error:', err);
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

  const handleMobApprove = async (id) => {
    if (!id) return;
    try {
      await axios.post(`http://127.0.0.1:8000/approved/approveMob/${id}`);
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

      setInvoices((prev) =>
        prev.filter((invoice) => {
          const invId = typeof invoice._id === 'object' ? invoice._id.$oid : invoice._id;
          return invId !== currentRejectId;
        })
      );

      setShowRejectModal(false);
      setCurrentRejectId(null);
      setRejectionReason('');
    } catch (error) {
      console.error(`Rejection failed for ID ${currentRejectId}:`, error);
    }
  };

  const toggleNavbar = () => {
    setIsNavbarOpen((prev) => !prev);
  };

  return (
    <div
      className={`flex min-h-screen transition-colors duration-300 ${
        darkMode ? 'bg-gray-900 text-white' : 'bg-[#F1F5F7] text-black'
      }`}
    >
      <Navbar isOpen={isNavbarOpen} toggleNavbar={toggleNavbar} />

      <div
        className={`flex-1 p-8 pt-35 transition-all duration-300 ${
          isNavbarOpen ? 'ml-[320px]' : 'ml-[50px]'
        }`}
      >
        <button
          onClick={() => setDarkMode((prev) => !prev)}
          className="fixed top-4 right-4 z-50 text-2xl p-2 rounded-full shadow-md bg-gray-200 dark:bg-gray-700 text-yellow-500 dark:text-white hover:scale-110 transition-transform"
          title="Toggle Dark Mode"
        >
          {darkMode ? <FaSun /> : <FaMoon />}
        </button>

        <Link
          to="/rejected"
          className="fixed top-16 right-4 z-50 bg-red-400 hover:bg-red-700 text-white py-2 px-4 rounded shadow-md transition"
        >
          Rejected
        </Link>

        <h2 className="text-2xl font-semibold mb-4">Web Extracted Invoices</h2>
        <table className={`w-full border-collapse shadow-sm mb-10 ${darkMode ? 'bg-gray-800 text-gray-100' : 'bg-[#C9DABF] text-gray-900'}`}>
          <thead>
            <tr className={`${darkMode ? 'bg-gray-700 text-white' : 'bg-[#5F6F65] text-white'}`}>
              <th className="px-6 py-3 text-left">Doc Date</th>
              <th className="px-6 py-3 text-left">Card code</th>
              <th className="px-6 py-3 text-left">Doc due date</th>
              <th className="px-6 py-3 text-left rounded-tr-lg">Actions</th>
            </tr>
          </thead>
          <tbody>
            {invoices.length > 0 ? (
              invoices.map((invoice) => {
                const id = invoice._id?.$oid || invoice._id;
                return (
                  <tr key={id} className={`${darkMode ? 'bg-gray-700' : 'bg-[#C9DABF]'} hover:shadow-lg`}>
                    <td className="px-6 py-4 border-b">
                      {invoice.DocDate?.length === 8
                        ? `${invoice.DocDate.slice(0, 2)}/${invoice.DocDate.slice(2, 4)}/${invoice.DocDate.slice(4)}`
                        : invoice.DocDate}
                    </td>
                    <td className="px-6 py-4 border-b">{invoice.CardCode}</td>
                    <td className="px-6 py-4 border-b">
                      {invoice.DocDueDate?.length === 8
                        ? `${invoice.DocDueDate.slice(0, 2)}/${invoice.DocDueDate.slice(2, 4)}/${invoice.DocDueDate.slice(4)}`
                        : invoice.DocDueDate}
                    </td>
                    <td className="px-6 py-4 border-b">
                      <div className="flex space-x-2">
                        <Link to={`/approval/${id}`} className="bg-[#E3F2FD] border border-[#2196F3] text-[#1565C0] px-3 py-1 rounded-xl text-sm font-medium hover:bg-[#BBDEFB] transition-colors duration-200 flex items-center justify-center">Open</Link>
                        <button onClick={() => handleApprove(id)} className="bg-[#E6F4EA] border border-[#4CAF50] text-[#2E7D32] py-1 px-3 rounded-xl text-sm font-medium hover:bg-[#C8E6C9] transition-colors duration-200">Approve</button>
                        <button onClick={() => openRejectModal(id, false)} className="bg-[#f4e6e6] border border-[#F44336] text-[#C62828] py-1 px-3 rounded-xl text-sm font-medium hover:bg-[#FFCDD2] transition-colors duration-200">Reject</button>
                      </div>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr><td colSpan={4} className="text-center py-6 text-gray-600">No invoices found.</td></tr>
            )}
          </tbody>
        </table>

        <h2 className="text-2xl font-semibold mb-4">Mobile Extracted Invoices</h2>
        <table className={`w-full border-collapse shadow-sm ${darkMode ? 'bg-gray-800 text-gray-100' : 'bg-white text-gray-900'}`}>
          <thead>
            <tr className={`${darkMode ? 'bg-gray-700 text-white' : 'bg-gray-300 text-black'}`}>
              <th className="px-6 py-3 text-left">Doc Date</th>
              <th className="px-6 py-3 text-left">Card code</th>
              <th className="px-6 py-3 text-left">Doc due date</th>
              <th className="px-6 py-3 text-left rounded-tr-lg">Actions</th>
            </tr>
          </thead>
          <tbody>
            {mobileInvoices.length > 0 ? (
              mobileInvoices.map((invoice) => {
                const id = invoice._id?.$oid || invoice._id;
                return (
                  <tr key={id} className={`${darkMode ? 'bg-gray-700' : 'bg-gray-100'} hover:shadow-lg`}>
                    <td className="px-6 py-4 border-b">
                      {invoice.DocDate?.length === 8
                        ? `${invoice.DocDate.slice(0, 2)}/${invoice.DocDate.slice(2, 4)}/${invoice.DocDate.slice(4)}`
                        : invoice.DocDate}
                    </td>
                    <td className="px-6 py-4 border-b">{invoice.CardCode}</td>
                    <td className="px-6 py-4 border-b">
                      {invoice.DocDueDate?.length === 8
                        ? `${invoice.DocDueDate.slice(0, 2)}/${invoice.DocDueDate.slice(2, 4)}/${invoice.DocDueDate.slice(4)}`
                        : invoice.DocDueDate}
                    </td>
                    <td className="px-6 py-4 border-b">
                      <div className="flex space-x-2">
                        <Link to={`/MobApproved/${id}`} className="bg-[#E3F2FD] border border-[#2196F3] text-[#1565C0] px-3 py-1 rounded-xl text-sm font-medium hover:bg-[#BBDEFB] transition-colors duration-200 flex items-center justify-center">Open</Link>
                        <button onClick={() => handleMobApprove(id)} className="bg-[#E6F4EA] border border-[#4CAF50] text-[#2E7D32] py-1 px-3 rounded-xl text-sm font-medium hover:bg-[#C8E6C9] transition-colors duration-200">Approve</button>
                        <button onClick={() => openRejectModal(id, true)} className="bg-[#f4e6e6] border border-[#F44336] text-[#C62828] py-1 px-3 rounded-xl text-sm font-medium hover:bg-[#FFCDD2] transition-colors duration-200">Reject</button>
                      </div>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr><td colSpan={4} className="text-center py-6 text-gray-600">No mobile invoices found.</td></tr>
            )}
          </tbody>
        </table>

        {/* Rejection Reason Modal */}
        {showRejectModal && (
          <div className="fixed inset-0 flex items-center justify-center bg-white bg-opacity-50 z-50">
            <div className="bg-white dark:bg-[#C9DABF] p-6 rounded shadow-lg w-96">
              <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-black">Reject Invoice</h3>
              <textarea
                rows="4"
                className="w-full p-2 border dark:bg-white dark:text-black"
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
                  className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-700"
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



// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import Navbar from "../components/Navbar";
// import { Link } from "react-router-dom";
// import { FaSun, FaMoon } from "react-icons/fa";

// const ApproveTable = () => {
//   const [invoices, setInvoices] = useState([]);
//   const [mobileInvoices, setMobileInvoices] = useState([]); // 👈 Mobile extracted data
//   const [isNavbarOpen, setIsNavbarOpen] = useState(false);
//   const [darkMode, setDarkMode] = useState(false);

//   useEffect(() => {
//     setIsNavbarOpen(true);
//   }, []);

//   useEffect(() => {
//     fetchInvoices();
//     fetchMobileInvoices();
//   }, []);

//   const fetchInvoices = async () => {
//     try {
//       const res = await axios.get(http://127.0.0.1:8000/approved/extracted);
//       setInvoices(res.data);
//     } catch (err) {
//       console.error("Fetch error:", err);
//     }
//   };

//   const fetchMobileInvoices = async () => {
//     try {
//       const res = await axios.get(http://127.0.0.1:8000/approved/extractedM);
//       setMobileInvoices(res.data);
//     } catch (err) {
//       console.error("Mobile fetch error:", err);
//     }
//   };

//   const handleApprove = async (id) => {
//     if (!id) return;
//     try {
//       await axios.post(http://127.0.0.1:8000/approved/approve/${id});
//       setInvoices((prev) =>
//         prev.filter((invoice) => {
//           const invId =
//             typeof invoice._id === "object" ? invoice._id.$oid : invoice._id;
//           return invId !== id;
//         })
//       );
//     } catch (error) {
//       console.error(Approval failed for ID ${id}:, error);
//     }
//   };

//   const handleMobApprove = async (id) => {
//     if (!id) return;
//     try {
//       await axios.post(http://127.0.0.1:8000/approved/approveMob/${id});
//       setInvoices((prev) =>
//         prev.filter((invoice) => {
//           const invId =
//             typeof invoice._id === "object" ? invoice._id.$oid : invoice._id;
//           return invId !== id;
//         })
//       );
//     } catch (error) {
//       console.error(Approval failed for ID ${id}:, error);
//     }
//   };
//   const handleReject = async (id) => {
//     if (!id) return;
//     try {
//       await axios.post(http://127.0.0.1:8000/approved/reject/${id});
//       setInvoices((prev) =>
//         prev.filter((invoice) => {
//           const invId =
//             typeof invoice._id === "object" ? invoice._id.$oid : invoice._id;
//           return invId !== id;
//         })
//       );
//     } catch (error) {
//       console.error(Rejection failed for ID ${id}:, error);
//     }
//   };
//   const handleMobReject = async (id) => {
//     if (!id) return;
//     try {
//       await axios.post(http://127.0.0.1:8000/approved/rejectMob/${id});
//       setInvoices((prev) =>
//         prev.filter((invoice) => {
//           const invId =
//             typeof invoice._id === "object" ? invoice._id.$oid : invoice._id;
//           return invId !== id;
//         })
//       );
//     } catch (error) {
//       console.error(Rejection failed for ID ${id}:, error);
//     }
//   };

//   const toggleNavbar = () => {
//     setIsNavbarOpen((prev) => !prev);
//   };

//   return (
//     <div
//       className={`flex min-h-screen transition-colors duration-300 ${
//         darkMode ? "bg-gray-900 text-white" : "bg-[#F1F5F7] text-black"
//       }`}
//     >
//       {/* Sidebar */}
//       <Navbar isOpen={isNavbarOpen} toggleNavbar={toggleNavbar} />

//       {/* Main Content */}
//       <div
//         className={`flex-1 p-8 pt-35 transition-all duration-300 ${
//           isNavbarOpen ? "ml-[320px]" : "ml-[50px]"
//         }`}
//       >
//         {/* Dark Mode Toggle */}
//         <button
//           onClick={() => setDarkMode((prev) => !prev)}
//           className="fixed top-4 right-4 z-50 text-2xl p-2 rounded-full shadow-md bg-gray-200 dark:bg-gray-700 text-yellow-500 dark:text-white hover:scale-110 transition-transform"
//           title="Toggle Dark Mode"
//         >
//           {darkMode ? <FaSun /> : <FaMoon />}
//         </button>

//         {/* Rejected Page Link */}
//         <Link
//           to="/rejected"
//           className="fixed top-16 right-4 z-50 bg-red-400 hover:bg-red-700 text-white py-2 px-4 rounded shadow-md transition"
//         >
//           Rejected
//         </Link>

//         {/* Approved Invoices Table */}
//         <h2 className="text-2xl font-semibold mb-4">Web Extracted Invoices</h2>
//         <table
//           className={`w-full border-collapse shadow-sm mb-10 overflow-hidden rounded-lg ${
//             darkMode
//               ? "bg-gray-800 text-gray-100"
//               : "bg-[#C9DABF] text-gray-900"
//           }`}
//         >
//           <thead>
//             <tr
//               className={`${
//                 darkMode ? "bg-gray-700 text-white" : "bg-[#5F6F65] text-white"
//               }`}
//             >
//               <th className="px-6 py-3 text-left">Doc Date</th>
//               <th className="px-6 py-3 text-left">Card code</th>
//               <th className="px-6 py-3 text-left">Doc due date</th>
//               <th className="px-6 py-3 text-left rounded-tr-lg">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {invoices.length > 0 ? (
//               invoices.map((invoice) => {
//                 const id = invoice._id?.$oid || invoice._id;
//                 return (
//                   <tr
//                     key={id}
//                     className={`${
//                       darkMode ? "bg-gray-700" : "bg-[#C9DABF]"
//                     } hover:shadow-lg`}
//                   >
//                     <td className="px-6 py-4 border-b">
//                       {invoice.DocDate?.length === 8
//                         ? `${invoice.DocDate.slice(
//                             0,
//                             2
//                           )}/${invoice.DocDate.slice(
//                             2,
//                             4
//                           )}/${invoice.DocDate.slice(4)}`
//                         : invoice.DocDate}
//                     </td>
//                     <td className="px-6 py-4 border-b">{invoice.CardCode}</td>
//                     <td className="px-6 py-4 border-b">
//                       {invoice.DocDueDate?.length === 8
//                         ? `${invoice.DocDueDate.slice(
//                             0,
//                             2
//                           )}/${invoice.DocDueDate.slice(
//                             2,
//                             4
//                           )}/${invoice.DocDueDate.slice(4)}`
//                         : invoice.DocDueDate}
//                     </td>
//                     <td className="px-6 py-4 border-b">
//                       <div className="flex space-x-2">
//                         <Link
//                           to={/approval/${id}}
//                           className="bg-[#E3F2FD] border border-[#2196F3] text-[#1565C0] py-1 px-3 rounded-xl text-sm font-medium hover:bg-[#BBDEFB] transition-colors duration-200"
//                         >
//                           Open
//                         </Link>

//                         <button
//                           onClick={() => handleApprove(id)}
//                           className="bg-[#E6F4EA] border border-[#4CAF50] text-[#2E7D32] py-1 px-3 rounded-xl text-sm font-medium hover:bg-[#C8E6C9] transition-colors duration-200"
//                         >
//                           Approve
//                         </button>
//                         <button
//                           onClick={() => handleReject(id)}
//                           className="bg-[#FDECEA] border border-[#F44336] text-[#C62828] py-1 px-3 rounded-xl text-sm font-medium hover:bg-[#FFCDD2] transition-colors duration-200"
//                         >
//                           Reject
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 );
//               })
//             ) : (
//               <tr>
//                 <td colSpan={4} className="text-center py-6 text-gray-600">
//                   No invoices found.
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>

//         {/* Mobile Extracted Invoices Table */}
//         <h2 className="text-2xl font-semibold mb-4">
//           Mobile Extracted Invoices
//         </h2>
//         <table
//           className={`w-full border-collapse shadow-sm mb-10 overflow-hidden rounded-lg ${
//             darkMode
//               ? "bg-gray-800 text-gray-100"
//               : "bg-[#C9DABF] text-gray-900"
//           }`}
//         >
//           <thead>
//             <tr
//               className={`${
//                 darkMode ? "bg-gray-700 text-white" : "bg-gray-300 text-black"
//               }`}
//             >
//               <th className="px-6 py-3 text-left">Doc Date</th>
//               <th className="px-6 py-3 text-left">Card code</th>
//               <th className="px-6 py-3 text-left">Doc due date</th>
//               <th className="px-6 py-3 text-left rounded-tr-lg">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {mobileInvoices.length > 0 ? (
//               mobileInvoices.map((invoice) => {
//                 const id = invoice._id?.$oid || invoice._id;
//                 return (
//                   <tr
//                     key={id}
//                     className={`${
//                       darkMode ? "bg-gray-700" : "bg-gray-100"
//                     } hover:shadow-lg`}
//                   >
//                     <td className="px-6 py-4 border-b">
//                       {invoice.DocDate?.length === 8
//                         ? `${invoice.DocDate.slice(
//                             0,
//                             2
//                           )}/${invoice.DocDate.slice(
//                             2,
//                             4
//                           )}/${invoice.DocDate.slice(4)}`
//                         : invoice.DocDate}
//                     </td>
//                     <td className="px-6 py-4 border-b">{invoice.CardCode}</td>
//                     <td className="px-6 py-4 border-b">
//                       {invoice.DocDueDate?.length === 8
//                         ? `${invoice.DocDueDate.slice(
//                             0,
//                             2
//                           )}/${invoice.DocDueDate.slice(
//                             2,
//                             4
//                           )}/${invoice.DocDueDate.slice(4)}`
//                         : invoice.DocDueDate}
//                     </td>
//                     <td className="px-6 py-4 border-b">
//                       <div className="flex space-x-2">
//                         <Link
//                           to={/MobApproved/${id}}
//                           className="bg-[#E3F2FD] border border-[#2196F3] text-[#1565C0] py-1 px-3 rounded-xl text-sm font-medium hover:bg-[#BBDEFB] transition-colors duration-200"
//                         >
//                           Open
//                         </Link>

//                         <button
//                           onClick={() => handleMobApprove(id)}
//                           className="bg-[#E6F4EA] border border-[#4CAF50] text-[#2E7D32] py-1 px-3 rounded-xl text-sm font-medium hover:bg-[#C8E6C9] transition-colors duration-200"
//                         >
//                           Approve
//                         </button>

//                         <button
//                           onClick={() => handleMobReject(id)}
//                           className="bg-[#FDECEA] border border-[#F44336] text-[#C62828] py-1 px-3 rounded-xl text-sm font-medium hover:bg-[#FFCDD2] transition-colors duration-200"
//                         >
//                           Reject
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 );
//               })
//             ) : (
//               <tr>
//                 <td colSpan={3} className="text-center py-6 text-gray-600">
//                   No mobile invoices found.
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default ApproveTable;


// Approve table
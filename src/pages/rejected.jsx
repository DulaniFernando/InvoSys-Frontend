import React, { useEffect, useState } from 'react';
import axios from 'axios';
import SidebarToApprove from '../components/ApproverSideBar';

const RejectTable = () => {
  const [invoices, setInvoices] = useState([]);
  const [isNavbarOpen, setIsNavbarOpen] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [selectedInvoiceImageUrl, setSelectedInvoiceImageUrl] = useState(null);
  const [isPdf, setIsPdf] = useState(false);

  useEffect(() => {
    fetchInvoices();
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
      if (selectedInvoice && selectedInvoice._id === fileId) {
        setSelectedInvoice(null);
        setSelectedInvoiceImageUrl(null);
      }
    } catch (error) {
      console.error("Error deleting file:", error);
      alert("Failed to delete file");
    }
  };

  const recoverInvoice = async (fileId) => {
    try {
      await axios.post(`http://127.0.0.1:8000/approved/recover/${fileId}`);
      setInvoices((prev) =>
        prev.filter((inv) => {
          const id = typeof inv._id === 'object' ? inv._id.$oid : inv._id;
          return id !== fileId;
        })
      );
      alert("Invoice recovered!");
      if (selectedInvoice && selectedInvoice._id === fileId) {
        setSelectedInvoice(null);
        setSelectedInvoiceImageUrl(null);
      }
    } catch (error) {
      console.error("Error recovering invoice:", error);
      alert("Failed to recover invoice");
    }
  };

  const openInvoice = async (invoice) => {
    setSelectedInvoice(invoice);
    setSelectedInvoiceImageUrl(null);
    setIsPdf(false);

    const imageId = invoice.uploaded_image_id;
    if (!imageId) return;

    try {
      const headRes = await fetch(`http://127.0.0.1:8000/approved/files/${imageId}`, {
        method: 'GET',
      });
      if (!headRes.ok) throw new Error('Failed to fetch file metadata');
      const type = headRes.headers.get('content-type');
      setIsPdf(type?.includes('pdf'));

      setSelectedInvoiceImageUrl(`http://127.0.0.1:8000/approved/files/${imageId}?t=${Date.now()}`);
    } catch (error) {
      console.error('Error fetching invoice image:', error);
      setSelectedInvoiceImageUrl(null);
    }
  };

  const closeSidePanel = () => {
    setSelectedInvoice(null);
    setSelectedInvoiceImageUrl(null);
    setIsPdf(false);
  };

  const formatDateFromDDMMYYYY = (dateStr) => {
    if (!dateStr || dateStr.length !== 8) return '-';
    const day = dateStr.slice(0, 2);
    const month = dateStr.slice(2, 4);
    const year = dateStr.slice(4, 8);
    return `${day}/${month}/${year}`;
  };

  return (
    <div className="flex min-h-screen px-18 relative">
      <SidebarToApprove isOpen={isNavbarOpen} toggleNavbar={toggleNavbar} />

      <div
        className={`flex-1 p-8 transition-all duration-700 ease-out ${
          isNavbarOpen ? 'ml-[250px]' : 'ml-[64px]'
        } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
      >
        <h2 className="text-2xl font-semibold mb-6">Rejected Invoices</h2>

        <div className="overflow-hidden border border-gray-300 rounded-md bg-white shadow-md">
          <div className="overflow-y-auto max-h-[500px]">
            <table className="w-full table-auto text-sm">
              <thead className="bg-gray-100 sticky top-0 shadow-md">
                <tr className="text-center">
                  <th className="px-6 py-3 uppercase">Rejection Reason</th>
                  <th className="px-6 py-3 uppercase">Doc Date</th>
                  <th className="px-6 py-3 uppercase">Card Code</th>
                  <th className="px-6 py-3 uppercase">Doc Due Date</th>
                  <th className="px-6 py-3 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody>
                {invoices.length > 0 ? (
                  invoices.map((invoice) => {
                    const id = invoice._id?.$oid || invoice._id;
                    const reason = invoice.rejection_reason || "No reason provided";

                    return (
                      <tr key={id} className="border-b hover:bg-gray-100 text-center">
                        <td className="px-6 py-4 text-[#5F6F65] font-medium">{reason}</td>
                        <td className="px-6 py-4">{formatDateFromDDMMYYYY(invoice.DocDate)}</td>
                        <td className="px-6 py-4">{invoice.CardCode}</td>
                        <td className="px-6 py-4">{formatDateFromDDMMYYYY(invoice.DocDueDate)}</td>
                        <td className="px-6 py-4 space-x-2">
                          <button
                            onClick={() => openInvoice(invoice)}
                            className="bg-[#E3F2FD] border border-[#2196F3] text-[#0D47A1] py-1 px-3 rounded-xl text-sm font-medium hover:bg-[#BBDEFB] transition-colors duration-200"
                          >
                            Open
                          </button>
                          <button
                            onClick={() => deleteFile(id)}
                            className="bg-[#f4e6e6] border border-[#F44336] text-[#C62828] py-1 px-3 rounded-xl text-sm font-medium hover:bg-[#FFCDD2] transition-colors duration-200"
                          >
                            Delete
                          </button>
                          <button
                            onClick={() => recoverInvoice(id)}
                            className="bg-[#e8f5e9] border border-[#4CAF50] text-[#2E7D32] py-1 px-3 rounded-xl text-sm font-medium hover:bg-[#C8E6C9] transition-colors duration-200"
                          >
                            Recover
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

      {/* Side panel */}
      {selectedInvoice && (
        <div className="fixed top-0 right-0 w-full h-full bg-white shadow-xl border-l border-gray-200 z-50 overflow-y-auto transition-transform duration-300 transform">
          <div className="flex justify-between items-center p-4 border-b">
            <h3 className="text-xl font-semibold text-black">Invoice Details</h3>
            <button
              onClick={closeSidePanel}
              className="text-gray-500 hover:text-red-500 text-lg font-bold"
            >
              ✕
            </button>
          </div>

          <div className="p-6 flex space-x-6 text-sm text-gray-700">
            <div className="w-1/2 border rounded shadow p-2 overflow-auto max-h-[600px]">
              <h4 className="font-semibold text-[#5F6F65] mb-2">Invoice Image:</h4>
              {selectedInvoiceImageUrl ? (
                isPdf ? (
                  <embed
                    src={selectedInvoiceImageUrl}
                    type="application/pdf"
                    width="100%"
                    height="580px"
                  />
                ) : (
                  <img
                    src={selectedInvoiceImageUrl}
                    alt="Invoice"
                    className="w-full h-auto rounded"
                  />
                )
              ) : (
                <p className="text-gray-500">No image available</p>
              )}
            </div>

            <div className="w-1/2 max-h-[600px] flex flex-col">
              <div>
                <div style={{ backgroundColor: '#C9DAC0' }} className="p-6 rounded-lg shadow-lg">
                  <p><strong>Rejection Reason:</strong> {selectedInvoice.rejection_reason}</p>
                  <p><strong>Doc Date:</strong> {formatDateFromDDMMYYYY(selectedInvoice.DocDate)}</p>
                  <p><strong>Doc Due Date:</strong> {formatDateFromDDMMYYYY(selectedInvoice.DocDueDate)}</p>
                  <p><strong>Card Code:</strong> {selectedInvoice.CardCode}</p>
                  <p><strong>Card Name:</strong> {selectedInvoice.CardName || '-'}</p>
                  <p><strong>Doc Total:</strong> {selectedInvoice.DocTotal}</p>
                </div>
              </div>

              <div className="border-t pt-4 mt-4 flex-grow overflow-auto">
                <h4 className="font-bold text-black mb-2">Items:</h4>
                <div style={{ backgroundColor: '#C9DAC0' }} className="p-6 rounded-lg shadow-lg">
                  <table className="w-full text-center text-sm border border-gray-300 rounded-md">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="p-2 border border-gray-300">Item Code</th>
                        <th className="p-2 border border-gray-300">Quantity</th>
                        <th className="p-2 border border-gray-300">Price</th>
                        <th className="p-2 border border-gray-300">Line Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedInvoice.DocumentLines?.map((item, idx) => (
                        <tr key={idx} className="border-t hover:bg-gray-100">
                          <td className="p-2 border border-gray-300">{item.ItemCode}</td>
                          <td className="p-2 border border-gray-300">{item.Quantity}</td>
                          <td className="p-2 border border-gray-300">{item.Price}</td>
                          <td className="p-2 border border-gray-300">{item.LineTotal}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RejectTable;

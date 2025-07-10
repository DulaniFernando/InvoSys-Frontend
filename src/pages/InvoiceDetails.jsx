import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar'; // Adjust if needed

const InvoiceDetails = () => {
  const { invoiceID } = useParams();
  const navigate = useNavigate();

  const [invoice, setInvoice] = useState(null);
  const [fileUrl, setFileUrl] = useState(null);
  const [isPdf, setIsPdf] = useState(false);
  const [error, setError] = useState(null);
  const [isNavbarOpen, setIsNavbarOpen] = useState(true);

  // Force navbar to closed when component mounts
  useEffect(() => {
    setIsNavbarOpen(true);
  }, []);

  const toggleNavbar = () => setIsNavbarOpen(!isNavbarOpen);

  // ... rest of your existing code

  useEffect(() => {
    const fetchInvoice = async () => {
      try {
        const res = await fetch(`http://127.0.0.1:8000/approved/invoices/${invoiceID}`);
        if (!res.ok) throw new Error('Failed to fetch invoice');

        const data = await res.json();
        setInvoice(data);

        const imageId = data?.uploaded_image_id;
        if (imageId) {
          const headRes = await fetch(`http://127.0.0.1:8000/approved/files/${imageId}`, {
            method: 'GET',
          });

          if (!headRes.ok) throw new Error('Failed to fetch file metadata');

          const contentType = headRes.headers.get('content-type');
          setIsPdf(contentType?.includes('pdf'));

          setFileUrl(`http://127.0.0.1:8000/approved/files/${imageId}?t=${Date.now()}`);
        }
      } catch (err) {
        console.error(err);
        setError(err.message || 'Something went wrong');
      }
    };

    fetchInvoice();
  }, [invoiceID]);

  if (!invoice) {
    return (
      <div className="p-10 text-center text-gray-600">
        {error || 'Loading...'}
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#F1F5F7]">
      <Navbar isOpen={isNavbarOpen} toggleNavbar={toggleNavbar} />

      <div
        className={`flex-1 p-8 transition-all duration-300 ${
          isNavbarOpen ? 'ml-[320px]' : 'ml-[50px]'
        }`}
      >
        {/* Back Button */}
        <div className="w-full flex justify-end mb-4">
          <button
            onClick={() => navigate(-1)}
            className="bg-gray-700 text-white px-4 py-2 rounded hover:bg-gray-900"
          >
            ← Back
          </button>
        </div>

        {/* Content Area */}
        <div className="flex flex-col md:flex-row bg-gray-100 min-h-[600px] p-6 gap-6">
          {/* Left: Document Preview */}
          <div className="flex-[3] bg-[#C9DAC0] rounded-lg shadow-lg p-4 min-h-[500px] max-h-[700px] overflow-auto flex justify-center items-center">
            {fileUrl ? (
              isPdf ? (
                <iframe
                  src={fileUrl}
                  title="PDF Preview"
                  className="w-full h-[600px] rounded border"
                  style={{ maxHeight: '100%', objectFit: 'contain' }}
                  frameBorder="0"
                />
              ) : (
                <img
                  src={fileUrl}
                  alt="Invoice Document"
                  className="max-w-full max-h-[600px] object-contain rounded"
                />
              )
            ) : (
              <p className="text-gray-500">No document available</p>
            )}
          </div>

          {/* Right: Invoice Details */}
          <div className="flex-[2] flex flex-col gap-6">
            {/* Invoice Info */}
          <div style={{ backgroundColor: '#C9DAC0' }} className="p-6 rounded-lg shadow-lg">
  <h2 className="text-2xl font-bold mb-4 text-gray-800">Extracted Invoice Details</h2>

  <div className="space-y-4 text-gray-700 text-base leading-relaxed">
    <p className="bg-white p-2 rounded">
      <strong>Doc Date:</strong> {invoice.DocDate || 'N/A'}
    </p>
    <p className="bg-white p-2 rounded">
      <strong>Doc Due Date:</strong> {invoice.DocDueDate || 'N/A'}
    </p>
    <p className="bg-white p-2 rounded">
      <strong>Card Code:</strong> {invoice.CardCode || 'N/A'}
    </p>
    <p className="bg-white p-2 rounded">
      <strong>Card Name:</strong> {invoice.CardName || 'N/A'}
    </p>
    <p className="bg-white p-2 rounded">
      <strong>Comments:</strong> {invoice.Comments || 'N/A'}
    </p>
    <p className="bg-white p-2 rounded">
      <strong>Tax Date:</strong> {invoice.TaxDate || 'N/A'}
    </p>
    <p className="bg-white p-2 rounded">
      <strong>Total:</strong> ${invoice.DocTotal || 'N/A'}
    </p>
  </div>
</div>


            {/* Line Items */}
            {invoice.DocumentLines?.length > 0 && (
  <div className="bg-[#C9DAC0] p-6 rounded-xl shadow-md overflow-auto">
    <h3 className="text-2xl font-bold text-gray-800 mb-4">Line Items</h3>
    <table className="w-full text-left border-collapse">
      <thead className="bg-white text-gray-700">
        <tr>
          <th className="border px-4 py-2 font-medium">Item Code</th>
          <th className="border px-4 py-2 font-medium">Description</th>
          <th className="border px-4 py-2 font-medium">Quantity</th>
          <th className="border px-4 py-2 font-medium">Price</th>
          <th className="border px-4 py-2 font-medium">Line Total</th>
        </tr>
      </thead>
      <tbody className="bg-white">
        {invoice.DocumentLines.map((line, index) => (
          <tr
            key={index}
            className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}
          >
            <td className="border px-4 py-2 text-sm">{line.ItemCode || 'N/A'}</td>
            <td className="border px-4 py-2 text-sm">{line.ItemDescription || 'N/A'}</td>
            <td className="border px-4 py-2 text-sm">{line.Quantity || 'N/A'}</td>
            <td className="border px-4 py-2 text-sm text-green-800 font-medium">
              ${line.Price || 'N/A'}
            </td>
            <td className="border px-4 py-2 text-sm text-green-900 font-semibold">
              ${line.LineTotal || 'N/A'}
            </td>
          </tr>
        ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvoiceDetails;

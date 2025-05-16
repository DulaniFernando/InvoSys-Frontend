import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';  // Added useNavigate
import Navbar from '../components/Navbar';

function InvoiceDetails() {
  const { invoiceID } = useParams();
  const [invoice, setInvoice] = useState(null);
  const [fileUrl, setFileUrl] = useState(null);
  const [isPdf, setIsPdf] = useState(false);
  const [loadingError, setLoadingError] = useState(null);

  const [isNavbarOpen, setIsNavbarOpen] = useState(false);  // Initially closed
  const toggleNavbar = () => setIsNavbarOpen(prev => !prev);

  const navigate = useNavigate();  

  useEffect(() => {
    const fetchInvoiceDetails = async () => {
      try {
        const invoiceResponse = await fetch(`http://127.0.0.1:8000/approved/invoices/${invoiceID}`);
        if (!invoiceResponse.ok) throw new Error('Failed to fetch invoice');
        const invoiceData = await invoiceResponse.json();
        setInvoice(invoiceData);

        // if (invoiceData.DocumentLines?.[0]?.uploaded_image_id) {
        //   const imageId = invoiceData.DocumentLines[0].uploaded_image_id;

        //   try {
        //     const typeResponse = await fetch(`http://127.0.0.1:8000/approved/files/${imageId}`, {
        //       method: 'HEAD'
        //     });

        //     if (!typeResponse.ok) throw new Error('HEAD request failed');

        //     const contentType = typeResponse.headers.get('content-type');
        //     setIsPdf(contentType?.includes('pdf') || false);

        //     const url = `http://127.0.0.1:8000/approved/files/${imageId}?t=${Date.now()}`;
        //     setFileUrl(url);

        //   } catch (error) {
        //     console.error('Error checking file type:', error);
        //     setLoadingError('Failed to load document');
        //   }
        // }
      } catch (error) {
        console.error('Error fetching invoice:', error);
        setLoadingError(error.message);
      }
    };

    fetchInvoiceDetails();
  }, [invoiceID]);

  if (!invoice) {
    return (
      <div className="flex items-center justify-center h-screen text-gray-600 text-lg">
        {loadingError || 'Loading...'}
      </div>
    );
  }

  return (
    <div className="flex min-h-screen relative">
      <Navbar isOpen={isNavbarOpen} toggleNavbar={toggleNavbar} />

      <div className={`transition-all duration-300 ${isNavbarOpen ? 'ml-[320px]' : 'ml-0'} flex-1 bg-gray-100 p-8`}>
        <h2 className="text-4xl font-bold text-gray-800 mb-8 text-center">Invoice Details</h2>

        {loadingError && (
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-4">
            <p>{loadingError}</p>
          </div>
        )}
         <div className="mt-8 text-center">
          <button
            className="bg-[#5F6F65] text-white px-2 py-1 rounded-lg shadow-md hover:bg-[#C9DAC0] absolute right-6 top-6"

            onClick={() => navigate('/invoices')}  // Adjust the route to your invoice list page
          >
            Back to Table
          </button>
        </div>

        <div className="flex flex-col md:flex-row gap-8 mb-10">
          {/* Left: Document Display Section (wider) */}
          <div className="flex-[3] flex items-center justify-center bg-white rounded-lg shadow-lg overflow-hidden min-h-[500px]">
            {fileUrl ? (
              isPdf ? (
                <iframe
                  src={fileUrl}
                  className="w-full h-full"
                  title="Document Viewer"
                  frameBorder="0"
                  onError={() => setLoadingError('Failed to load PDF')}
                />
              ) : (
                <img
                  src={fileUrl}
                  alt={`Invoice ${invoice?.['Invoice ID']}`}
                  className="w-full h-full object-contain"
                  onError={() => {
                    setLoadingError('Failed to load image');
                    setFileUrl(null);
                  }}
                />
              )
            ) : (
              <p className="text-gray-500 text-xl">
                {loadingError || 'No document available'}
              </p>
            )}
          </div>

          {/* Right: Invoice Info & Line Items (narrower) */}
          <div className="flex-[2] flex flex-col space-y-6">
            {/* Top: Invoice Info */}
            <div className="bg-[#C9DAC0] rounded-lg shadow-lg p-6 space-y-4 overflow-auto">
              <p className="text-lg">
                <span className="font-semibold text-gray-700">Invoice ID:</span> {invoice?.['Invoice ID'] || 'N/A'}
              </p>
              <p className="text-lg">
                <span className="font-semibold text-gray-700">Invoice Date:</span> {invoice?.['Invoice Date'] || 'N/A'}
              </p>
              <p className="text-lg">
                <span className="font-semibold text-gray-700">Payment Due Date:</span> {invoice?.['Payment Due Date'] || 'N/A'}
              </p>
              <p className="text-lg">
                <span className="font-semibold text-gray-700">Customer ID:</span> {invoice?.['Customer ID'] || 'N/A'}
              </p>
              <p className="text-lg">
                <span className="font-semibold text-gray-700">Subtotal:</span> ${invoice?.Subtotal || '0.00'}
              </p>
              <p className="text-lg">
                <span className="font-semibold text-gray-700">Total:</span> ${invoice?.Total || '0.00'}
              </p>
            </div>

            {/* Bottom: Line Items */}
            <div className="bg-[#C9DAC0] rounded-lg shadow-lg p-4 overflow-auto">
              <h3 className="text-xl font-semibold mb-4 text-gray-800">Invoice Line Items</h3>
              <div className="overflow-x-auto max-h-96">
                <table className="min-w-full divide-y divide-gray-200 text-sm text-left text-gray-700">
                  <thead className="bg-gray-50 sticky top-0">
                    <tr>
                      <th className="px-4 py-2 font-medium">Item Code</th>
                      <th className="px-4 py-2 font-medium">Item Name</th>
                      <th className="px-4 py-2 font-medium">Quantity (Str)</th>
                      <th className="px-4 py-2 font-medium">Unit Price (Str)</th>
                      <th className="px-4 py-2 font-medium">Amount (Str)</th>
                      <th className="px-4 py-2 font-medium">Quantity</th>
                      <th className="px-4 py-2 font-medium">Price</th>
                      <th className="px-4 py-2 font-medium">Line Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {invoice.DocumentLines.map((line, index) => {
                      const uniqueKey = line.itemcode ? `${line.itemcode}-${index}` : `line-${index}`;
                      return (
                        <tr key={uniqueKey}>
                          <td className="px-4 py-2">{line.itemcode}</td>
                          <td className="px-4 py-2">{line.itemname}</td>
                          <td className="px-4 py-2">{line.quantity || '-'}</td>
                          <td className="px-4 py-2">{line.unit_price || '-'}</td>
                          <td className="px-4 py-2">{line.amount || '-'}</td>
                          <td className="px-4 py-2">{line.Quantity ?? '-'}</td>
                          <td className="px-4 py-2">{line.Price ?? '-'}</td>
                          <td className="px-4 py-2">{line.LineTotal ?? '-'}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        </div>

        {/* Back to Table Button */}
       
      </div>
    </div>
  );
}

export default InvoiceDetails;

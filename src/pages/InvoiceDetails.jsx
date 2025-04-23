import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

function InvoiceDetails() {
  const { invoiceID } = useParams();
  const [invoice, setInvoice] = useState(null);

  useEffect(() => {
    const fetchInvoiceDetails = async () => {
      const response = await fetch(`http://127.0.0.1:8000/invoice/${invoiceID}`);
      const data = await response.json();
      setInvoice(data);
    };

    fetchInvoiceDetails();
  }, [invoiceID]);

  if (!invoice) {
    return (
      <div className="flex items-center justify-center h-screen text-gray-600 text-lg">
        Loading...
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-gray-100 flex flex-col p-8">
      <h2 className="text-4xl font-bold text-gray-800 mb-8 text-center">Invoice Details</h2>

      <div className="flex flex-col md:flex-row gap-8 flex-grow">
        {/* Photo Container */}
        <div className="flex-1 flex items-center justify-center bg-white rounded-lg shadow-lg overflow-hidden">
          {invoice.photo ? (
            <img
              src={`data:image/png;base64,${invoice.photo}`}
              alt={`Invoice ${invoice.invoiceID}`}
              className="w-full h-full object-contain"
            />
          ) : (
            <p className="text-gray-500 text-xl">No photo available</p>
          )}
        </div>

        {/* Invoice Details */}
        <div className="flex-1 bg-white rounded-lg shadow-lg p-6 space-y-6 overflow-auto">
          <p className="text-lg"><span className="font-semibold text-gray-700">Invoice ID:</span> {invoice.invoiceID}</p>
          <p className="text-lg"><span className="font-semibold text-gray-700">Invoice Date:</span> {invoice.invoiceDate}</p>
          <p className="text-lg"><span className="font-semibold text-gray-700">Payment Due Date:</span> {invoice.paymentDueDate}</p>
          <p className="text-lg"><span className="font-semibold text-gray-700">Customer ID:</span> {invoice.customerID}</p>
          <p className="text-lg"><span className="font-semibold text-gray-700">Subtotal:</span> ${invoice.subtotal}</p>
          <p className="text-lg"><span className="font-semibold text-gray-700">Total:</span> ${invoice.total}</p>
        </div>
      </div>
    </div>
  );
}

export default InvoiceDetails;

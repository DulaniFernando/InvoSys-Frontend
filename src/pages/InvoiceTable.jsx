import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const InvoiceTable = () => {
  const [invoices, setInvoices] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/invoices")
      .then((response) => response.json())
      .then((data) => setInvoices(data))
      .catch((error) => console.error("Error fetching invoices:", error));
  }, []);

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Invoices</h2>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse rounded-lg shadow-sm">
          <thead>
            <tr className="bg-blue-600 text-white">
              <th className="px-6 py-3 text-left">Invoice ID</th>
              <th className="px-6 py-3 text-left">Invoice Date</th>
              <th className="px-6 py-3 text-left">Customer ID</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((invoice) => (
              <tr key={invoice.invoiceID} className="hover:bg-gray-100">
                <td className="px-6 py-4 text-blue-600 font-medium">
                  <Link to={`/invoice/${invoice.invoiceID}`} className="hover:underline">
                    {invoice.invoiceID}
                  </Link>
                </td>
                <td className="px-6 py-4 text-gray-700">{invoice.invoiceDate}</td>
                <td className="px-6 py-4 text-gray-700">{invoice.customerID}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {invoices.length === 0 && (
          <div className="text-gray-600 text-center mt-6">No invoices found.</div>
        )}
      </div>
    </div>
  );
};

export default InvoiceTable;

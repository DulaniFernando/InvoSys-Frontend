import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import SidebarToApprove from "../components/ApproverSideBar";
import api from "../api"; // Your axios instance

const ApproveDetails = () => {
  const { invoiceID } = useParams();
  const navigate = useNavigate();

  const [invoice, setInvoice] = useState(null);
  const [fileUrl, setFileUrl] = useState(null);
  const [isPdf, setIsPdf] = useState(false);
  const [error, setError] = useState(null);
  const [isNavbarOpen, setIsNavbarOpen] = useState(true);

  const toggleNavbar = () => setIsNavbarOpen(!isNavbarOpen);

  useEffect(() => {
    const fetchInvoice = async () => {
      try {
        const { data } = await api.get(`/approved/extracted/${invoiceID}`);
        setInvoice(data);

        const imageId = data?.uploaded_image_id;
        if (imageId) {
          const headRes = await api.head(`/approved/files/${imageId}`);
          const type = headRes.headers["content-type"];
          setIsPdf(type?.includes("pdf"));
          setFileUrl(`/approved/files/${imageId}?t=${Date.now()}`);
        }
      } catch (err) {
        console.error(err);
        setError(err.message || "Failed to fetch invoice");
      }
    };

    fetchInvoice();
  }, [invoiceID]);

  if (!invoice) {
    return (
      <div className="p-10 text-gray-600 text-center">
        {error || "Loading..."}
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#F1F5F7]">
      <SidebarToApprove isOpen={isNavbarOpen} toggleSidebar={toggleNavbar} />

      <div
        className={`flex-1 p-8 transition-all duration-300 ${
          isNavbarOpen ? "ml-[320px]" : "ml-[50px]"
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

        <div className="flex flex-col md:flex-row bg-gray-100 min-h-[600px] p-6 gap-6">
          {/* Left: Image or PDF Preview */}
          <div className="flex-[3] bg-white rounded-lg shadow-lg p-4 min-h-[500px] flex justify-center items-center">
            {fileUrl ? (
              isPdf ? (
                <iframe
                  src={fileUrl}
                  className="w-full h-[600px]"
                  title="PDF Preview"
                  frameBorder="0"
                />
              ) : (
                <img
                  src={fileUrl}
                  alt="Invoice Document"
                  className="max-h-[600px] w-auto object-contain"
                />
              )
            ) : (
              <p className="text-gray-500">No document available</p>
            )}
          </div>

          {/* Right: Extracted Invoice Details */}
          <div className="flex-[2] flex flex-col gap-6">
            <div
              style={{ backgroundColor: "#C9DAC0" }}
              className="p-6 rounded-lg shadow-lg"
            >
              <h2 className="text-2xl font-bold mb-4 text-gray-800">
                Extracted Invoice Details
              </h2>

              <div className="space-y-3 text-black text-base">
                <div className="bg-white p-2 rounded">
                  <strong>Doc Date:</strong> {invoice.DocDate || "N/A"}
                </div>
                <div className="bg-white p-2 rounded">
                  <strong>Doc Due Date:</strong> {invoice.DocDueDate || "N/A"}
                </div>
                <div className="bg-white p-2 rounded">
                  <strong>Card Code:</strong> {invoice.CardCode || "N/A"}
                </div>
                <div className="bg-white p-2 rounded">
                  <strong>Card Name:</strong> {invoice.CardName || "N/A"}
                </div>
                <div className="bg-white p-2 rounded">
                  <strong>Comments:</strong> {invoice.Comments || "N/A"}
                </div>
                <div className="bg-white p-2 rounded">
                  <strong>Tax Date:</strong> {invoice.TaxDate || "N/A"}
                </div>
                <div className="bg-white p-2 rounded">
                  <strong>Total:</strong> ${invoice.DocTotal || "N/A"}
                </div>
              </div>
            </div>

            {invoice.DocumentLines?.length > 0 && (
              <div
                style={{ backgroundColor: "#C9DAC0" }}
                className="p-6 rounded-lg shadow-lg overflow-auto"
              >
                <h3 className="text-xl font-semibold mb-3">Line Items</h3>
                <table className="bg-white w-full text-left border">
                  <thead>
                    <tr>
                      <th className="border px-4 py-2">Item Code</th>
                      <th className="border px-4 py-2">Description</th>
                      <th className="border px-4 py-2">Quantity</th>
                      <th className="border px-4 py-2">Price</th>
                      <th className="border px-4 py-2">Line Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoice.DocumentLines.map((line, index) => (
                      <tr key={index}>
                        <td className="border px-4 py-2">
                          {line.ItemCode || "N/A"}
                        </td>
                        <td className="border px-4 py-2">
                          {line.ItemDescription || "N/A"}
                        </td>
                        <td className="border px-4 py-2">
                          {line.Quantity || "N/A"}
                        </td>
                        <td className="border px-4 py-2">
                          ${line.Price || "N/A"}
                        </td>
                        <td className="border px-4 py-2">
                          ${line.LineTotal || "N/A"}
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

export default ApproveDetails;

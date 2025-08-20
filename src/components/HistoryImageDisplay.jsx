import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api";
import Sidebar from "../components/SidebarUser";

const ResolveErrorPage = () => {
  const { errorId } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({});
  const [tableData, setTableData] = useState([]);
  const [invoiceDetails, setInvoiceDetails] = useState({});
  const [fileUrl, setFileUrl] = useState(""); // 🔄 MODIFIED: Changed from imageUrl to fileUrl for clarity
  const [fileType, setFileType] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  useEffect(() => {
    let objectUrl; // To hold the created URL for cleanup

    const fetchData = async () => {
      try {
        const payloadRes = await api.get(`/errors/payload/${errorId}`);
        const {
          editable_data,
          invoice_details,
          table_data,
          uploaded_image_id,
          file_content_type,
        } = payloadRes.data;

        setFormData(editable_data || {});
        setInvoiceDetails(invoice_details || {});
        setTableData(table_data || []);
        setFileType(file_content_type);

        // ✅ NEW: Adopted the blob fetching logic from your teammate
        if (uploaded_image_id) {
          const response = await api.get(`/files/${uploaded_image_id}`, {
            responseType: "blob",
          });
          const blob = response.data;
          objectUrl = URL.createObjectURL(blob);
          setFileUrl(objectUrl);
        }
      } catch (error) {
        console.error("Error fetching error data:", error);
        setMessage("Failed to load data for this error.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    // Cleanup function to revoke the object URL when the component unmounts
    return () => {
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [errorId]);

  const handleChange = (e, key) => {
    setFormData({ ...formData, [key]: e.target.value });
  };

  const handleTableChange = (e, rowIndex, colKey) => {
    const updatedTable = [...tableData];
    updatedTable[rowIndex][colKey] = e.target.value;
    setTableData(updatedTable);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!fileUrl) {
      // 🔄 MODIFIED: Check fileUrl now
      setMessage("Original image is missing. Cannot submit.");
      return;
    }

    setSubmitting(true);
    setMessage("");

    try {
      const imageRes = await api.get(fileUrl, { responseType: "blob" }); // 🔄 MODIFIED: Fetch from the local blob URL
      const imageFileForUpload = new File(
        [imageRes.data],
        "original-invoice.jpg",
        { type: imageRes.data.type }
      );

      const payload = {
        ...invoiceDetails,
        ...formData,
        DocumentLines: tableData,
      };
      delete payload._id;

      const formDataToSend = new FormData();
      formDataToSend.append("data", JSON.stringify(payload));
      formDataToSend.append("file", imageFileForUpload);
      formDataToSend.append("resolving_error_id", errorId);

      await api.post("/approve", formDataToSend, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setMessage(
        "Data resubmitted successfully! The error has been marked as resolved."
      );
      setTimeout(() => navigate("/analytics"), 3000);
    } catch (error) {
      console.error("Error resubmitting data:", error);
      setMessage(error.response?.data?.detail || "Resubmission failed.");
    } finally {
      setSubmitting(false);
    }
  };

  const FileViewer = () => {
    if (!fileUrl) {
      return (
        <p className="text-center p-4 text-gray-500">
          {loading ? "Loading..." : "File not available."}
        </p>
      );
    }

    if (fileType && fileType.includes("pdf")) {
      return (
        <iframe
          src={fileUrl}
          title="Invoice PDF"
          className="w-full h-full"
          frameBorder="0"
        />
      );
    } else {
      return (
        <img
          src={fileUrl}
          alt="Invoice"
          className="max-w-full max-h-full object-contain"
        />
      );
    }
  };

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      <div
        className={`flex flex-col w-full p-8 transition-all duration-300 ${
          isSidebarOpen ? "md:ml-[320px]" : "ml-[25px]"
        }`}
      >
        <h1 className="text-2xl font-bold mb-4">Resolve Invoice Error</h1>
        <div className="grid gap-4 grid-cols-1 md:grid-cols-2 flex-1 h-[calc(100vh-8rem)]">
          <div className="bg-white rounded-lg shadow overflow-hidden flex items-center justify-center">
            <FileViewer />
          </div>
          <div className="bg-white rounded-lg shadow overflow-y-auto p-4">
            {loading ? (
              <p>Loading data...</p>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Form content remains the same */}
                <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-800 mb-3">
                    Invoice Details
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-sm">
                    {Object.entries(invoiceDetails).map(([key, value]) => (
                      <div key={key}>
                        <span className="font-semibold text-gray-600 capitalize">
                          {key.replace(/_/g, " ")}:
                        </span>
                        <span className="ml-2 text-gray-800 break-all">
                          {String(value)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-gray-800 pt-4 border-t">
                  Editable Data
                </h3>
                {Object.keys(formData).map((key) => (
                  <div key={key} className="flex flex-col">
                    <label className="text-gray-700 font-semibold">{key}</label>
                    <input
                      type="text"
                      value={formData[key] || ""}
                      onChange={(e) => handleChange(e, key)}
                      className="border p-2 rounded-md focus:outline-none focus:ring-2 border-gray-300 focus:ring-purple-500"
                    />
                  </div>
                ))}
                <h2 className="text-xl font-bold text-gray-800 mt-6">
                  Line Items
                </h2>
                {tableData.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                      {/* ... table content ... */}
                    </table>
                  </div>
                ) : (
                  <p className="text-sm text-gray-500">No line items found.</p>
                )}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full h-14 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition duration-300 disabled:opacity-50"
                >
                  {submitting ? "Submitting..." : "Save Changes & Resubmit"}
                </button>
              </form>
            )}
          </div>
        </div>
        {message && (
          <p
            className={`mt-4 text-center text-lg font-semibold ${
              message.includes("failed") ? "text-red-600" : "text-green-600"
            }`}
          >
            {message}
          </p>
        )}
      </div>
    </div>
  );
};

export default ResolveErrorPage;

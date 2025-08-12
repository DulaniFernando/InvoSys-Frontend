// frontend/src/pages/Approvals.jsx

import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../api";
import Sidebar from "../components/SidebarUser";
import UploadedImage from "../components/DisplayImage";

const Approvals = () => {
  const [formData, setFormData] = useState({});
  const [tableData, setTableData] = useState([]);
  const [invoiceNumber, setInvoiceNumber] = useState("");
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [message, setMessage] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [formErrors, setFormErrors] = useState({});

  const [resolvingErrorId, setResolvingErrorId] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  useEffect(() => {
    // Check for the resolvingErrorId in the navigation state when the component loads.
    const errorId = location.state?.resolvingErrorId;
    if (errorId) {
      setResolvingErrorId(errorId);
      console.log(`Approval page loaded to resolve error: ${errorId}`);
    }

    const fetchData = async () => {
      try {
        const response = await api.get("/upload");

        let extracted = response.data.extracted_text;

        // If extracted_text is a string with markdown/code block, clean it and parse JSON
        if (typeof extracted === "string") {
          extracted = extracted.replace(/^```json\s*|\s*```$/g, "").trim();
          try {
            extracted = JSON.parse(extracted);
          } catch (err) {
            console.warn("Failed to parse extracted_text:", err);
            extracted = {};
          }
        }
        setFormData(extracted || {});
        setTableData(response.data.table_data || []);

        if (response.data.invoice_number) {
          setInvoiceNumber(response.data.invoice_number);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
        setMessage("Failed to load data.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [location.state]);

  // Handle input change for extracted text fields
  const handleChange = (e, key) => {
    const sanitizedValue = e.target.value.replace(/["',]/g, "");
    setFormData({
      ...formData,
      [key]: sanitizedValue,
    });
  };

  // Handle change in table data cells
  const handleTableChange = (e, rowIndex, colKey) => {
    const updatedTable = [...tableData];
    updatedTable[rowIndex][colKey] = e.target.value;
    setTableData(updatedTable);
  };

  // Validate required fields (non-empty)
  const validateForm = () => {
    const errors = {};
    for (const key in formData) {
      const value = formData[key];
      if (
        value === undefined ||
        value === null ||
        (typeof value === "string" && value.trim() === "") ||
        (typeof value !== "string" && value === "")
      ) {
        errors[key] = "This field is required";
      }
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Submit form & table data + invoice number + file
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      setMessage("Please correct the errors before submitting.");
      return;
    }

    try {
      setUpdating(true);
      setMessage(""); // Clear previous messages

      // Prepare payload to send
      const payload = {
        ...formData,
        DocDate: formData.DocDate?.replace(/-/g, ""),
        DocDueDate: formData.DocDueDate?.replace(/-/g, ""),
        TaxDate: formData.TaxDate?.replace(/-/g, ""),
        DocumentLines: tableData.map((row) => ({ ...row })),
        invoice_number: invoiceNumber, // Include the extracted invoice number here
      };

      // ✅ --- START: MODIFIED SECTION ---
      // 1. Added detailed logging.
      // REASON: To help debug backend issues by showing the exact data structure being sent.
      // This allows you to compare the frontend payload with the backend Pydantic model.
      console.log("Submitting payload to /approve:", payload);
      if (resolvingErrorId) {
        console.log("This submission is resolving errorId:", resolvingErrorId);
      }
      // ✅ --- END: MODIFIED SECTION ---

      const formDataToSend = new FormData();
      formDataToSend.append("data", JSON.stringify(payload));

      // Fetch the uploaded file blob from backend endpoint
      const fileResponse = await api.get("/upload/file", {
        responseType: "blob",
      });
      const file = new File([fileResponse.data], "uploaded_image.jpg", {
        type: fileResponse.data.type,
      });
      formDataToSend.append("file", file);

      // If we are resolving an error, append the ID to the form data.
      if (resolvingErrorId) {
        formDataToSend.append("resolving_error_id", resolvingErrorId);
      }

      const response = await api.post("/approve", formDataToSend, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      console.log("Response from /approve:", response.data);

      // Set the success message based on the context.
      if (resolvingErrorId) {
        setMessage(
          "Approval submitted successfully! The error is now resolved."
        );
      } else {
        setMessage("Approval updated successfully!");
      }
    } catch (error) {
      console.error("Error updating approval:", error);
      const errorMessage =
        error.response?.data?.detail || "Update failed. Please try again.";
      setMessage(errorMessage);
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      {/* Sidebar */}
      <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />

      {/* Main content */}
      <div
        className={`flex flex-col w-full p-8 transition-all duration-300 ${
          isSidebarOpen ? "md:ml-[320px]" : "ml-[25px]"
        }`}
      >
        <div
          className={`grid gap-4 transition-all duration-300 ${
            isSidebarOpen ? "grid-cols-1" : "md:grid-cols-2"
          } flex-1 h-[calc(100vh-6rem)]`}
        >
          {/* Left panel: Uploaded image preview */}
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <UploadedImage />
          </div>

          {/* Right panel: Form */}
          <div className="bg-white rounded-lg shadow overflow-y-auto p-4">
            {loading ? (
              <p className="text-gray-600">Loading data...</p>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 min-w-[300px]">
                {/* Extracted text fields */}
                <div className="space-y-4">
                  {Object.keys(formData).map((key) => {
                    const sanitizedLabel = key.replace(/["',]/g, "");
                    return (
                      <div key={key} className="flex flex-col">
                        <label className="text-gray-700 font-semibold">
                          {sanitizedLabel}
                        </label>
                        <input
                          type="text"
                          value={formData[key] || ""} // Ensures the input is always controlled
                          onChange={(e) => handleChange(e, key)}
                          className={`border p-2 rounded-md focus:outline-none focus:ring-2 ${
                            formErrors[key]
                              ? "border-red-500 focus:ring-red-500"
                              : "border-gray-300 focus:ring-blue-500"
                          }`}
                        />
                        {formErrors[key] && (
                          <span className="text-red-600 text-sm">
                            {formErrors[key]}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Table data */}
                <h2 className="text-xl md:text-2xl font-bold text-gray-800 mt-6">
                  Table Data
                </h2>
                {tableData.length > 0 ? (
                  <div className="overflow-y-auto max-h-[calc(100vh-300px)] border rounded-md mt-4">
                    <table className="w-full border-collapse border border-gray-300">
                      <thead className="bg-gray-200 sticky top-0">
                        <tr>
                          {Object.keys(tableData[0]).map((key) => (
                            <th
                              key={key}
                              className="border border-gray-300 p-2 text-left"
                            >
                              {key}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {tableData.map((row, rowIndex) => (
                          <tr key={rowIndex} className="border border-gray-300">
                            {Object.keys(row).map((colKey) => (
                              <td
                                key={colKey}
                                className="border border-gray-300 p-2"
                              >
                                <input
                                  type="text"
                                  value={row[colKey]}
                                  onChange={(e) =>
                                    handleTableChange(e, rowIndex, colKey)
                                  }
                                  className="w-full border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p className="text-gray-600">No table data available.</p>
                )}

                {/* Submit button */}
                <div className="sticky bottom-0 bg-white p-4 mt-6 rounded-b-lg shadow-inner">
                  <button
                    type="submit"
                    disabled={updating}
                    className="w-full h-[64px] bg-[#5F6F65] text-white font-semibold rounded-lg hover:bg-[#99B2C6] transition duration-300 disabled:opacity-50"
                  >
                    {updating ? "Updating..." : "Submit"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Status message */}
        {message && (
          <p className="mt-4 text-lg font-semibold text-green-600">{message}</p>
        )}
      </div>
    </div>
  );
};

export default Approvals;

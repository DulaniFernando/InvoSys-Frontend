import { useState, useEffect } from "react";
import api from "../api";
import Sidebar from "../components/SidebarUser";
import UploadedImage from "../components/DisplayImage";

const Approvals = () => {
  const [formData, setFormData] = useState({});
  const [tableData, setTableData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [message, setMessage] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [formErrors, setFormErrors] = useState({});

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  // Fetch uploaded file data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await api.get("/upload");
        let extracted = response.data.extracted_text;

        // If the extracted text is a string and contains markdown code blocks, clean it
        if (typeof extracted === "string") {
          // Remove any markdown code block markers (` ```json ` and ` ``` `)
          extracted = extracted.replace(/^```json\s*|\s*```$/g, "").trim();

          // Now try to parse the cleaned string into JSON
          try {
            extracted = JSON.parse(extracted);
          } catch (err) {
            console.warn("Failed to parse extracted_text:", err);
            extracted = {}; // fallback to empty object if JSON parsing fails
          }
        }

        setFormData(extracted || {});
        setTableData(response.data.table_data || []);
      } catch (error) {
        console.error("Error fetching data:", error);
        setMessage("Failed to load data.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleChange = (e, key) => {
    const sanitizedValue = e.target.value.replace(/["',]/g, "");
    setFormData({
      ...formData,
      [key]: sanitizedValue,
    });
  };

  const handleTableChange = (e, rowIndex, colIndex) => {
    const updatedTable = [...tableData];
    updatedTable[rowIndex][colIndex] = e.target.value;
    setTableData(updatedTable);
  };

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      setMessage("Please correct the errors before submitting.");
      return;
    }

    try {
      setUpdating(true);

      const payload = {
        ...formData,
        DocDate: formData.DocDate?.replace(/-/g, ""),
        DocDueDate: formData.DocDueDate?.replace(/-/g, ""),
        TaxDate: formData.TaxDate?.replace(/-/g, ""),
        DocumentLines: tableData.map((row) => ({
          ...row,
        })),
      };

      const formDataToSend = new FormData();
      formDataToSend.append("data", JSON.stringify(payload));

      const fileResponse = await api.get("/upload/file", {
        responseType: "blob",
      });

      const file = new File([fileResponse.data], "uploaded_image.jpg", {
        type: fileResponse.data.type,
      });

      formDataToSend.append("file", file);

      const response = await api.post("/approve", formDataToSend, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      console.log("Response:", response.data);
      setMessage("Approval updated successfully!");
    } catch (error) {
      console.error("Error updating approval:", error);
      setMessage("Update failed. Please try again.");
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      {" "}
      {/* Fixed height */}
      <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      <div
        className={`flex flex-col w-full p-8 transition-all duration-300 ${
          isSidebarOpen ? "md:ml-[320px]" : "ml-[25px]"
        }`}
      >
        {/* Main Grid: Fixed height minus header */}
        <div
          className={`grid gap-4 transition-all duration-300 ${
            isSidebarOpen ? "grid-cols-1" : "md:grid-cols-2"
          } flex-1 h-[calc(100vh-6rem)]`} // adjust for padding/header
        >
          {/* Left Panel (Image) */}
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <UploadedImage />
          </div>

          {/* Right Panel (Form) */}
          <div className="bg-white rounded-lg shadow overflow-y-auto p-4">
            {loading ? (
              <p className="text-gray-600">Loading data...</p>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 min-w-[300px]">
                {/* Form Inputs */}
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
                          value={formData[key]}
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

                {/* Table */}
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

                {/* Floating Submit Button */}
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

        {message && (
          <p className="mt-4 text-lg font-semibold text-green-600">{message}</p>
        )}
      </div>
    </div>
  );
};

export default Approvals;

import { useState, useEffect } from "react";
import axios from "axios";
import Sidebar from "../components/SidebarUser";
import UploadedImage from "../components/DisplayImage";

const Approvals = () => {
  const [formData, setFormData] = useState({});
  const [tableData, setTableData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [message, setMessage] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  // Fetch uploaded file data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://localhost:8000/upload");
        let extracted = response.data.extracted_text;

        // Fallback if it's array of arrays
        if (Array.isArray(extracted)) {
          extracted = Object.fromEntries(extracted);
        }

        // Assuming response contains the required data
        setFormData({
          Total: 12375.0,
          Subtotal: 12375.0,
          "Invoice ID": 2372,
          "Invoice Date": "2024-12-27",
          "Payment Due Date": "2024-12-27",
          "Customer ID": "TOC00003",
        });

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

  // Handle input changes for key-value pairs
  const handleChange = (e, key) => {
    const sanitizedValue = e.target.value.replace(/["',]/g, "");
    setFormData({
      ...formData,
      [key]: sanitizedValue,
    });
  };

  // Handle table input changes
  const handleTableChange = (e, rowIndex, colIndex) => {
    const updatedTable = [...tableData];
    updatedTable[rowIndex][colIndex] = e.target.value;
    setTableData(updatedTable);
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setUpdating(true);

      // Reformat the data as required
      const payload = {
        ...formData,
        DocDate: formData.DocDate?.replace(/-/g, ""),
        DocDueDate: formData.DocDueDate?.replace(/-/g, ""),
        TaxDate: formData.TaxDate?.replace(/-/g, ""),
        DocumentLines: tableData.map((row) => ({
          ...row,
          Quantity: parseFloat(row.Quantity),
          Price: parseFloat(row.Price),
          LineTotal: parseFloat(row.LineTotal),
        })),
      };

      // Create a FormData object
      const formDataToSend = new FormData();
      formDataToSend.append("data", JSON.stringify(payload));

      // You need to fetch the image blob again (or store it from the initial fetch)
      const fileResponse = await fetch("http://localhost:8000/upload/file");
      const fileBlob = await fileResponse.blob();
      const file = new File([fileBlob], "uploaded_image.jpg", {
        type: fileBlob.type,
      });

      formDataToSend.append("file", file);

      const response = await axios.post(
        "http://localhost:8000/approve",
        formDataToSend,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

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
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      <div
        className={`flex flex-col w-full p-8 transition-all duration-300 ${
          isSidebarOpen ? "md:ml-[320px]" : "ml-[25px]"
        }`}
      >
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Approvals</h1>
        {/* Grid container: adjusts columns based on sidebar state */}
        <div
          className={`grid gap-4 transition-all duration-300 ${
            isSidebarOpen ? "grid-cols-1" : "md:grid-cols-2"
          }`}
        >
          {/* First Grid Item: Always shows the image */}
          <div className="w-full bg-white">
            <UploadedImage />
          </div>

          {/* Second Grid Item: Shows loading message or form */}
          <div>
            {loading ? (
              <p className="text-gray-600">Loading data...</p>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white shadow-md rounded-lg p-4 md:p-6 w-full max-w-3xl"
              >
                <div className="space-y-4">
                  {Object.keys(formData).map((key) => {
                    // Sanitize label by removing special characters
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
                          className="border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    );
                  })}
                </div>

                <h2 className="text-xl md:text-2xl font-bold text-gray-800 mt-6">
                  Table Data
                </h2>
                {tableData.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse border border-gray-300 mt-4 ">
                      <tbody>
                        {tableData.map((row, rowIndex) => (
                          <tr key={rowIndex} className="border border-gray-300">
                            {Object.keys(row).map((colIndex) => (
                              <td
                                key={colIndex}
                                className="border border-gray-300 p-2"
                              >
                                <input
                                  type="text"
                                  value={row[colIndex]}
                                  onChange={(e) =>
                                    handleTableChange(e, rowIndex, colIndex)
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

                <button
                  type="submit"
                  disabled={updating}
                  className="mt-6 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-300 disabled:opacity-50"
                >
                  {updating ? "Updating..." : "Submit"}
                </button>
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

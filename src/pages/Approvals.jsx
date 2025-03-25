import { useState, useEffect } from "react";
import axios from "axios";
import Sidebar from "../components/SidebarUser";
import UploadedImage from "../components/DisplayImage";

const Approvals = () => {
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [message, setMessage] = useState("");

  // Fetch uploaded file data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://localhost:8000/upload");
        setFormData(response.data); // Assuming response.data is an object of key-value pairs
      } catch (error) {
        console.error("Error fetching data:", error);
        setMessage("Failed to load data.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Handle input changes
  const handleChange = (e, key) => {
    setFormData({
      ...formData,
      [key]: e.target.value,
    });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setUpdating(true);
      await axios.post("http://localhost:8000/approve", formData);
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
      <Sidebar />
      <div className="flex flex-col w-full p-8 ml-[320px]">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Approvals</h1>
        <UploadedImage />

        {loading ? (
          <p className="text-gray-600">Loading data...</p>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-white shadow-md rounded-lg p-6 w-full max-w-3xl"
          >
            <div className="space-y-4">
              {Object.keys(formData).map((key) => (
                <div key={key} className="flex flex-col">
                  <label className="text-gray-700 font-semibold">{key}</label>
                  <input
                    type="text"
                    value={formData[key]}
                    onChange={(e) => handleChange(e, key)}
                    className="border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              ))}
            </div>

            <button
              type="submit"
              disabled={updating}
              className="mt-6 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-300 disabled:opacity-50"
            >
              {updating ? "Updating..." : "Submit"}
            </button>
          </form>
        )}

        {message && (
          <p className="mt-4 text-lg font-semibold text-green-600">{message}</p>
        )}
      </div>
    </div>
  );
};

export default Approvals;

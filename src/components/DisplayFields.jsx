import { useState, useEffect } from "react";
import axios from "axios";
import AddNewField from "./AddField";
import DeleteConfirmationModal from "./DeleteConfirmation";

const DisplayFields = () => {
  const [fields, setFields] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedField, setSelectedField] = useState(null);
  const [fieldToDelete, setFieldToDelete] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleDeleteClick = (fieldId) => {
    setFieldToDelete(fieldId);
    setIsModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!fieldToDelete) return;

    try {
      await axios.delete(`http://127.0.0.1:8000/data/fields/${fieldToDelete}`);
      setFields(fields.filter((field) => field._id !== fieldToDelete));
    } catch (error) {
      setError("Failed to delete field. Please try again.");
      console.error("Error:", error);
    } finally {
      setIsModalOpen(false);
      setFieldToDelete(null);
    }
  };

  const fetchFields = async () => {
    try {
      const response = await axios.get("http://127.0.0.1:8000/data/fields");
      setFields(response.data);
      setError(""); // Clear error if request succeeds
    } 
    catch (err){
      setError("Failed to load fields. Please try again later.");
    } 
    finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFields(); // Fetch once on component mount

    const interval = setInterval(() => {
      fetchFields(); // Fetch data every 5 seconds
    }, 5000);

    return () => clearInterval(interval); // Cleanup interval on unmount
  }, []);

  return (
    <div className="w-full max-w-screen-xl mx-auto my-5 text-center flex gap-5">
      {/* Field List Table */}
      <div className="flex-1 min-w-[600px] overflow-hidden">
        <h2 className="text-2xl font-bold mb-4 text-center font-nunito">Field List</h2>
        {loading ? (
          <p>Loading fields...</p>
        ) : error ? (
          <p className="text-red-500 text-sm">{error}</p>
        ) : (
          <div className="overflow-hidden border border-gray-300 rounded-md">
            <div className="overflow-y-auto max-h-[500px]">
              <table className="w-full table-auto">
                {/* Fixed Column Headers */}
                <thead className="bg-gray-100 sticky top-0 shadow-md">
                  <tr>
                    <th className="px-4 py-2 uppercase w-1/4">Field Name</th>
                    <th className="px-4 py-2 uppercase w-1/4">Field Type</th>
                    <th className="px-4 py-2 uppercase w-1/4">Requires</th>
                    <th className="px-4 py-2 uppercase w-1/4">Options</th>
                    <th className="px-4 py-2 uppercase w-1/4">Actions</th>
                  </tr>
                </thead>

                {/* Scrollable Body */}
                <tbody className="bg-white">
                  {fields.map((field) => (
                    <tr key={field._id} className="border-b">
                      <td className="px-4 py-2">{field.field_name}</td>
                      <td className="px-4 py-2">{field.field_type}</td>
                      <td className="px-4 py-2">{field.is_required ? "Yes" : "No"}</td>
                      <td className="px-4 py-2">{field.options ? field.options.join(", ") : "N/A"}</td>
                      <td className="px-4 py-2 flex justify-center gap-2">
                        <button
                          className="bg-[#E6F4EA] border border-[#4CAF50] text-[#2E7D32] py-1 px-3 rounded-xl text-sm font-medium hover:bg-[#C8E6C9] transition-colors duration-200"
                          onClick={() => setSelectedField(field)}
                        >
                          Update
                        </button>
                        <button
                          className="bg-[#FDECEA] border border-[#F44336] text-[#C62828] py-1 px-3 rounded-xl text-sm font-medium hover:bg-[#FFCDD2] transition-colors duration-200"
                          onClick={() => handleDeleteClick(field._id)}
                        >
                          Delete
                        </button>
                      </td>

                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Add New Field Component */}
      <div className="flex-1 min-w-[300px]">
        <AddNewField
          selectedField={selectedField}
          setSelectedField={setSelectedField}
          fetchFields={fetchFields}
        />
      </div>

      {/* Delete Confirmation Modal */}
      {isModalOpen && (
        <DeleteConfirmationModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onConfirm={handleDeleteConfirm}
        />
      )}
    </div>
  );
};

export default DisplayFields;

import { useState, useEffect } from "react";
import axios from "axios";
import "./css/DisplayFields.css";
import AddNewField from "./AddField";
import DeleteConfirmationModal from "./DeleteConfirmation";

const DisplayFields = () => {
  const [fields, setFields] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedField, setSelectedField] = useState(null);
  const [fieldToDelete, setFieldToDelete] = useState(null); // Missing state
  const [isModalOpen, setIsModalOpen] = useState(false); // Missing state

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
    } catch (err) {
      setError("Failed to load fields. Please try again later.");
    } finally {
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
    <div className="table-container">
      <h2 className="table-title">Field List</h2>

      {loading ? (
        <p>Loading fields...</p>
      ) : error ? (
        <p className="error-message">{error}</p>
      ) : (
        <table className="fields-table">
          <thead>
            <tr>
              <th>Field Name</th>
              <th>Field Type</th>
              <th>Requires</th>
              <th>Options</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {fields.map((field) => (
              <tr key={field._id}>
                <td>{field.field_name}</td>
                <td>{field.field_type}</td>
                <td>{field.is_required ? "Yes" : "No"}</td>
                <td>{field.options ? field.options.join(", ") : "N/A"}</td>
                <td>
                  <button className="update-btn" onClick={() => setSelectedField(field)}>UPDATE</button>
                  <button className="delete-btn" onClick={() => handleDeleteClick(field._id)}>DELETE</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Render Delete Confirmation Modal */}
      {isModalOpen && (
        <DeleteConfirmationModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onConfirm={handleDeleteConfirm}
        />
      )}

      {/* Pass the selected field data to AddNewField */}
      <AddNewField
        selectedField={selectedField}
        setSelectedField={setSelectedField}
        fetchFields={fetchFields}
      />
    </div>
  );
};

export default DisplayFields;

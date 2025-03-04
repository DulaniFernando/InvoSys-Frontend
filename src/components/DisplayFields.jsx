import { useState, useEffect } from "react";
import axios from "axios";
import "./css/DisplayFields.css";
import AddNewField from "./AddField";

const DisplayFields = () => {
  const [fields, setFields] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedField, setSelectedField] = useState(null);

  const handleDelete = async (fieldId) => {
    if (!window.confirm("Are you sure you want to delete this field?")) {
      return;
    }
  
    try {
      await axios.delete(`http://127.0.0.1:8000/data/fields/${fieldId}`);
      setFields(fields.filter((field) => field._id !== fieldId)); // Update UI after deletion
    } catch (error) {
      setError("Failed to delete field. Please try again.");
      console.error("Error:", error);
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
                  <button className="delete-btn" onClick={() => handleDelete(field._id)} >DELETE</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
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

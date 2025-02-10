import { useState, useEffect } from "react";
import axios from "axios";
import "./css/DisplayFields.css";

const DisplayFields = () => {
  const [fields, setFields] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchFields = async () => {
      try {
        const response = await axios.get("http://127.0.0.1:8000/data/fields");
        setFields(response.data);
      } catch (err) {
        setError("Failed to load fields. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchFields();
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
                  <button className="update-btn">UPDATE</button>
                  <button className="delete-btn">DELETE</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default DisplayFields;

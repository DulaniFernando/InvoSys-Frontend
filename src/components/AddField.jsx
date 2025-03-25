import { useState, useEffect } from "react";
import axios from "axios"; // Import axios
import "./css/AddField.css";
import close from "../assets/close.svg";
import plus from "../assets/plus.svg";

const AddNewField = ({ selectedField, setSelectedField, fetchFields }) => {
  const [fieldType, setFieldType] = useState("text");
  const [fieldName, setFieldName] = useState("");
  const [requires, setRequires] = useState("true");
  const [options, setOptions] = useState([]);
  const [message, setMessage] = useState(""); // Message for success/error
  const [isUpdateMode, setIsUpdateMode] = useState(false); // Track if updating

  const fieldTypes = [
    "text",
    "number",
    "email",
    "date",
    "dropdown",
    "radio",
    "checkbox",
  ];
  const booleanOptions = ["true", "false"];

  useEffect(() => {
    if (selectedField) {
      setFieldName(selectedField.field_name || "");
      setFieldType(selectedField.field_type || "text");
      setRequires(selectedField.is_required ? "true" : "false");
      setOptions(selectedField.options || []);
      setIsUpdateMode(true);
    } else {
      resetForm();
    }
  }, [selectedField]);
  
  // Reset form
  const resetForm = () => {
    setFieldName("");
    setFieldType("text");
    setRequires("true");
    setOptions([]);
    setMessage(""); // Clear message when resetting
    setIsUpdateMode(false);
  };

  // Add a new option
  const addOption = () => {
    if (!["dropdown", "radio", "checkbox"].includes(fieldType)) {
      setMessage("Options are only available for specific field types.");
      return; // Do not add an option for unsupported field types
    }
    setMessage(""); // Clear error message if valid field type
    setOptions([...options, ""]);
  };

  // Update an option value
  const updateOption = (index, value) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  // Remove an option
  const removeOption = (index) => {
    setOptions(options.filter((_, i) => i !== index));
  };

  // Handle form submission with validation
  const handleSubmit = async () => {
    // Validate field name to be only letters (and spaces)
    if (fieldName.trim() === "") {
      setMessage("Please provide a field name.");
      return;
    }

    const nameRegex = /^[A-Za-z\s]+$/;
    if (!nameRegex.test(fieldName)) {
      setMessage("Field Name should only contain letters.");
      return;
    }

    // Validate if at least two options are provided for dropdown, radio, or checkbox
    if (
      ["dropdown", "radio", "checkbox"].includes(fieldType) &&
      options.length < 2
    ) {
      setMessage(
        "At least two options are required for dropdown, radio, or checkbox field types."
      );
      return;
    }

    const fieldData = {
      field_name: fieldName,
      field_type: fieldType,
      is_required: requires === "true",
      options: ["dropdown", "radio", "checkbox"].includes(fieldType)
        ? options
        : null,
    };

    try {
      if (isUpdateMode && selectedField) {
        // Perform update (PUT request)
        await axios.put(`http://127.0.0.1:8000/data/fields/${selectedField._id}`, fieldData);
        setMessage("Field updated successfully!");
      } else {
        // Perform add (POST request)
        await axios.post("http://127.0.0.1:8000/data/fields", fieldData);
        setMessage("Field added successfully!");
      }

      setTimeout(() => {
        resetForm();
        fetchFields(); // Reload field list
        setSelectedField(null); // Clear selected field
      }, 2000);

    } catch (error) {
      setMessage("Failed to add field. Try again.");
      console.error("Error:", error);
    }
  };

  return (
    <div className="form-container">
      <h2 className="form-title">{isUpdateMode ? "Update Field" : "Add New Field"}</h2>
      {message && (
        <p
          className={`message ${message.includes("success") ? "" : "error"}`}
        >
          {message}
        </p>
      )}
      <label className="form-label">Field Name :</label>
      <input
        type="text"
        className="form-input"
        placeholder="Enter Field Name"
        value={fieldName}
        onChange={(e) => setFieldName(e.target.value)}
      />
      <label className="form-label">Input Type :</label>
      <select
        className="form-input"
        value={fieldType}
        onChange={(e) => setFieldType(e.target.value)}
      >
        {fieldTypes.map((type) => (
          <option key={type} value={type}>
            {type}
          </option>
        ))}
      </select>
      <label className="form-label">Requires :</label>
      <select
        className="form-input"
        value={requires}
        onChange={(e) => setRequires(e.target.value)}
      >
        {booleanOptions.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <div className="options-container">
        <label className="form-label">
          Options :
          <img
            src={plus}
            alt="add-icon"
            className="add-icon"
            onClick={addOption}
          />
        </label>
        {options.map((option, index) => (
          <div key={index} className="option-item">
            <input
              type="text"
              className="form-input"
              placeholder={`Option ${index + 1}`}
              value={option}
              onChange={(e) => updateOption(index, e.target.value)}
            />
            <img
              src={close}
              alt="remove-icon"
              className="remove-icon"
              onClick={() => removeOption(index)}
            />
          </div>
        ))}
      </div>
      <div className="button-group">
        <button className="submit-btn" onClick={handleSubmit}>
          {isUpdateMode ? "Update" : "Add Field"}
        </button>
        <button className="reset-btn" onClick={resetForm}>
          Reset
        </button>
      </div>
    </div>
  );
};

export default AddNewField;

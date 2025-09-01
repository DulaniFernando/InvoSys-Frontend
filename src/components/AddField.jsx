/**
 * @fileoverview Component for adding and updating field configurations.
 * Provides form interface for creating and modifying invoice processing fields.
 * @author InvoSys Team
 * @version 1.0.0
 */

import { useState, useEffect } from "react";
import api from "../api";

/**
 * Form component for adding new fields or updating existing ones
 * @component
 * @param {Object} props - Component props
 * @param {Object|null} props.selectedField - Field object to edit, null for new field
 * @param {Function} props.setSelectedField - Function to update selected field state
 * @param {Function} props.fetchFields - Function to refresh the fields list after operations
 * @returns {React.JSX.Element} Field form component with validation and submission
 */
const AddNewField = ({ selectedField, setSelectedField, fetchFields }) => {
  const [fieldName, setFieldName] = useState("");
  const [section, setSection] = useState("select");
  const [message, setMessage] = useState("");
  const [isUpdateMode, setIsUpdateMode] = useState(false);

  useEffect(() => {
    if (selectedField) {
      setFieldName(selectedField.field_name || "");
      setSection(selectedField.section || "select");
      setIsUpdateMode(true);
    } else {
      resetForm();
    }
  }, [selectedField]);

  /**
   * Resets the form to its initial state
   * @function resetForm
   */
  const resetForm = () => {
    setFieldName("");
    setSection("select");
    setMessage("");
    setIsUpdateMode(false);
  };

  /**
   * Handles form submission for creating or updating fields
   * @async
   * @function handleSubmit
   */
  const handleSubmit = async () => {
    if (fieldName.trim() === "") {
      setMessage("Please provide a field name.");
      return;
    }

    const nameRegex = /^[A-Za-z\s]+$/;
    if (!nameRegex.test(fieldName)) {
      setMessage("Field Name should only contain letters.");
      return;
    }

    if (section === "select") {
      setMessage("Please select a valid section.");
      return;
    }

    const fieldData = {
      field_name: fieldName,
      section: section,
    };

    try {
      if (isUpdateMode && selectedField) {
        await api.put(`/data/fields/${selectedField._id}`, fieldData);
        setMessage("Field updated successfully!");
      } else {
        await api.post("/data/fields", fieldData);
        setMessage("Field added successfully!");
      }

      setTimeout(() => {
        resetForm();
        fetchFields();
        setSelectedField(null);
      }, 2000);
    } catch (error) {
      setMessage("Failed to add field. Try again.");
      console.error("Error:", error);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
      <div className="bg-gradient-to-r from-[#5F6F65] to-[#4A5A50] px-6 py-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          {isUpdateMode ? "Update Field" : "Add New Field"}
        </h2>
      </div>

      <div className="p-6">
        {message && (
          <div
            className={`mb-6 p-4 rounded-lg text-center font-medium ${
              message.includes("success")
                ? "bg-green-50 text-green-700 border border-green-200"
                : "bg-red-50 text-red-700 border border-red-200"
            }`}
          >
            {message}
          </div>
        )}

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Field Name
            </label>
            <input
              type="text"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#5F6F65] focus:border-transparent transition-all duration-200 hover:border-gray-300"
              placeholder="Enter field name..."
              value={fieldName}
              onChange={(e) => setFieldName(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Section
            </label>
            <select
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#5F6F65] focus:border-transparent transition-all duration-200 hover:border-gray-300"
              value={section}
              onChange={(e) => setSection(e.target.value)}
            >
              <option value="select" className="text-gray-500">
                Select a section...
              </option>
              <option value="header" className="text-gray-900">
                Header
              </option>
              <option value="DocumentLines" className="text-gray-900">
                Document Lines
              </option>
            </select>
          </div>
        </div>

        <div className="flex gap-3 mt-8">
          <button
            className="flex-1 bg-gradient-to-r from-[#5F6F65] to-[#4A5A50] text-white py-3 px-4 rounded-lg font-semibold transition-all duration-200 hover:from-[#4A5A50] hover:to-[#3A4A40] transform hover:scale-105 shadow-lg hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-[#5F6F65]/30"
            onClick={handleSubmit}
          >
            {isUpdateMode ? "✏️ Update Field" : "➕ Add Field"}
          </button>
          <button
            className="flex-1 bg-[#99B2C6] text-white py-3 px-4 rounded-lg font-semibold transition-all duration-200 hover:bg-gray-600 transform hover:scale-105 shadow-lg hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-gray-300"
            onClick={resetForm}
          >
            🔄 Reset
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddNewField;

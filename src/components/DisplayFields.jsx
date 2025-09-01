/**
 * @fileoverview Component for displaying and managing field configurations.
 * Provides CRUD operations for invoice fields with modal-based deletion confirmation.
 * @author InvoSys Team
 * @version 1.0.0
 */

import { useState, useEffect } from "react";
import api from "../api";
import AddNewField from "./AddField";
import DeleteConfirmationModal from "./DeleteConfirmation";

/**
 * Component for displaying and managing field configurations
 * @component
 * @returns {React.JSX.Element} Field management interface with CRUD operations
 */
const DisplayFields = () => {
  const [fields, setFields] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedField, setSelectedField] = useState(null);
  const [fieldToDelete, setFieldToDelete] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  /**
   * Handles the delete field button click by setting up confirmation modal
   * @function handleDeleteClick
   * @param {string} fieldId - ID of the field to delete
   */
  const handleDeleteClick = (fieldId) => {
    setFieldToDelete(fieldId);
    setIsModalOpen(true);
  };

  /**
   * Confirms and executes field deletion after user confirmation
   * @async
   * @function handleDeleteConfirm
   */
  const handleDeleteConfirm = async () => {
    if (!fieldToDelete) return;

    try {
      await api.delete(`/data/fields/${fieldToDelete}`);
      setFields(fields.filter((field) => field._id !== fieldToDelete));
    } catch (error) {
      setError("Failed to delete field. Please try again.");
      console.error("Error:", error);
    } finally {
      setIsModalOpen(false);
      setFieldToDelete(null);
    }
  };

  /**
   * Fetches all fields from the API
   * @async
   * @function fetchFields
   */
  const fetchFields = async () => {
    try {
      const response = await api.get("/data/fields");
      setFields(response.data);
      setError("");
    } catch (err) {
      setError("Failed to load fields. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFields();

    const interval = setInterval(() => {
      fetchFields();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full flex flex-col lg:flex-row gap-6">
      {/* Field List Table */}
      <div className="flex-1 min-w-0">
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
          <div className="bg-gradient-to-r from-[#5F6F65] to-[#4A5A50] px-6 py-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              📋 Field List
            </h2>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#5F6F65]"></div>
              <span className="ml-3 text-gray-600">Loading fields...</span>
            </div>
          ) : error ? (
            <div className="flex items-center justify-center py-12">
              <div className="text-red-500 text-center">
                <div className="text-4xl mb-2">⚠️</div>
                <p className="font-medium">{error}</p>
              </div>
            </div>
          ) : (
            <div className="overflow-hidden">
              <div className="overflow-x-auto">
                <div className="min-w-[600px]">
                  <div className="grid grid-cols-3 bg-[#eef4e9] text-sm font-semibold text-gray-700 px-6 py-4 border-b border-gray-200">
                    <div className="flex items-center justify-center">
                      <span>Field Name</span>
                    </div>
                    <div className="flex items-center justify-center">
                      <span>Section</span>
                    </div>
                    <div className="flex items-center justify-center">
                      <span>Actions</span>
                    </div>
                  </div>

                  <div className="max-h-[500px] overflow-y-auto">
                    {fields.length > 0 ? (
                      fields.map((field, index) => (
                        <div
                          key={field._id}
                          className="grid grid-cols-3 items-center border-b border-gray-100 px-6 py-4 hover:bg-gray-50 transition-all duration-200"
                        >
                          <div className="flex items-center justify-center">
                            <span className="text-sm font-medium text-gray-800 truncate">
                              {field.field_name}
                            </span>
                          </div>
                          <div className="flex items-center justify-center">
                            <span className="text-sm text-gray-600 px-3 py-1 bg-[#EEF4EF] rounded-full">
                              {field.section}
                            </span>
                          </div>
                          <div className="flex items-center justify-center gap-2">
                            <button
                              className="bg-[#E6F4EA] border border-[#4CAF50] text-[#2E7D32] px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-[#C8E6C9] transition-all duration-200 transform hover:scale-105 shadow-sm hover:shadow-md"
                              onClick={() => setSelectedField(field)}
                            >
                              ✏️ Update
                            </button>
                            <button
                              className="bg-[#FDECEA] border border-[#F44336] text-[#C62828] px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-[#FFCDD2] transition-all duration-200 transform hover:scale-105 shadow-sm hover:shadow-md"
                              onClick={() => handleDeleteClick(field._id)}
                            >
                              🗑️ Delete
                            </button>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="flex flex-col items-center justify-center py-12 text-gray-500">
                        <div className="text-4xl mb-4">📝</div>
                        <p className="text-lg font-medium">No fields found</p>
                        <p className="text-sm mt-1">
                          Add your first field to get started
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Add New Field Component */}
      <div className="lg:w-96 flex-shrink-0">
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

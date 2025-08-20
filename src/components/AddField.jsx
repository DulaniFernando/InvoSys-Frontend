import { useState, useEffect } from "react";
<<<<<<< HEAD
import api from "../api"; // Use your centralized axios instance
=======
import api from "../api"; // 
>>>>>>> Dulani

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

  const resetForm = () => {
    setFieldName("");
    setSection("select");
    setMessage("");
    setIsUpdateMode(false);
  };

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
<<<<<<< HEAD
        await api.put(`/data/fields/${selectedField._id}`, fieldData);
        setMessage("Field updated successfully!");
      } else {
        await api.post("/data/fields", fieldData);
=======
        await api.put(`/data/fields/${selectedField._id}`, fieldData);  // <-- use api here
        setMessage("Field updated successfully!");
      } else {
        await api.post("/data/fields", fieldData);  // <-- use api here
>>>>>>> Dulani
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
    <div className="bg-[#c9dabf4d] p-5 rounded-lg shadow-lg max-w-sm w-full mx-auto">
      <h2 className="text-2xl font-bold text-center font-nunito mb-8">
        {isUpdateMode ? "Update Field" : "Add New Field"}
      </h2>

      {message && (
        <p
          className={`mb-6 p-3 rounded-md text-center ${
            message.includes("success")
              ? "bg-[#1ad5981a] text-[#384455]"
              : "bg-[#ea3a3d1a] text-[#384455]"
          }`}
        >
          {message}
        </p>
      )}

      <div className="space-y-6">
        <div>
          <label className="text-lg font-nunito text-[#809fb8] mb-2 flex justify-between">
            FIELD NAME :
          </label>
          <input
            type="text"
            className="w-full p-2 border-2 border-[#d9e1e7] rounded-xl text-black font-nunito bg-white h-16"
            placeholder="Enter Field Name"
            value={fieldName}
            onChange={(e) => setFieldName(e.target.value)}
          />
        </div>

        <div>
          <label className="text-lg font-nunito text-[#809fb8] mb-2 flex justify-between">
            SECTION :
          </label>
          <select
            className="w-full p-2 border-2 border-[#d9e1e7] rounded-xl text-black font-nunito bg-white h-16"
            value={section}
            onChange={(e) => setSection(e.target.value)}
          >
            <option value="select" className="text-black">
              select
            </option>
            <option value="header" className="text-black">
              header
            </option>
            <option value="DocumentLines" className="text-black">
              DocumentLines
            </option>
          </select>
        </div>
      </div>

      <div className="flex gap-4 justify-between mt-6">
        <button
          className="bg-[#5f6f65] text-white p-3 rounded-lg w-full h-12 font-nunito transition-all duration-200 hover:opacity-80"
          onClick={handleSubmit}
        >
          {isUpdateMode ? "Update" : "Add Field"}
        </button>
        <button
          className="bg-[#9ca3af] text-white p-3 rounded-lg w-full h-12 font-nunito transition-all duration-200 hover:opacity-80"
          onClick={resetForm}
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default AddNewField;

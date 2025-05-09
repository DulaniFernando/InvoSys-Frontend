import { useState, useEffect } from "react";
import axios from "axios"; // Import axios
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
    <div className="bg-[#c9dabf4d] p-5 rounded-lg shadow-lg max-w-sm w-full mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-center font-nunito">{isUpdateMode ? "Update Field" : "Add New Field"}</h2>
      {message && (
        <p className={`mb-4 p-3 rounded-md text-center ${message.includes("success") ? "bg-[#1ad5981a] text-[#384455]" : "bg-[#ea3a3d1a] text-[#384455]"}`}>
          {message}
        </p>
      )}
      <label className="text-lg font-nunito text-[#809fb8] mb-2 flex justify-between">FIELD NAME :</label>
      <input
        type="text"
        className="w-full p-2 border-2 border-[#d9e1e7] rounded-xl mb-3 text-black font-nunito bg-white h-16"
        placeholder="Enter Field Name"
        value={fieldName}
        onChange={(e) => setFieldName(e.target.value)}
      />
      <label className="text-lg font-nunito text-[#809fb8] mb-2 flex justify-between">INPUT TYPE :</label>
      <select
        className="w-full p-2 border-2 border-[#d9e1e7] rounded-xl mb-3 text-black font-nunito bg-white h-16"
        value={fieldType}
        onChange={(e) => setFieldType(e.target.value)}
      >
        {fieldTypes.map((type) => (
          <option key={type} value={type} className="text-black">
            {type}
          </option>
        ))}
      </select>
      <label className="text-lg font-nunito text-[#809fb8] mb-2 flex justify-between">REQUIRES :</label>
      <select
        className="w-full p-2 border-2 border-[#d9e1e7] rounded-xl mb-3 text-black font-nunito bg-white h-16"
        value={requires}
        onChange={(e) => setRequires(e.target.value)}
      >
        {booleanOptions.map((option) => (
          <option key={option} value={option} className="text-black">
            {option}
          </option>
        ))}
      </select>
      <div className="mt-5 mb-3 p-3 bg-white border-2 border-[#d9e1e7] rounded-xl flex flex-col">
        <label className="text-lg font-nunito text-[#809fb8] mb-3 flex justify-between">
          Options :
          <img
            src={plus}
            alt="add-icon"
            className="w-9 h-9 cursor-pointer ml-3 transition-transform duration-200 hover:scale-110"
            onClick={addOption}
          />
        </label>
        {options.map((option, index) => (
          <div key={index} className="flex items-center gap-2 mb-2">
            <input
              type="text"
              className="w-[calc(100%-30px)] p-2 border-2 border-[#d9e1e7] rounded-lg h-10 text-black font-nunito"
              placeholder={`Option ${index + 1}`}
              value={option}
              onChange={(e) => updateOption(index, e.target.value)}
            />
            <img
              src={close}
              alt="remove-icon"
              className="w-9 h-9 cursor-pointer ml-3 transition-transform duration-200 hover:scale-110"
              onClick={() => removeOption(index)}
            />
          </div>
        ))}
      </div>
      <div className="flex gap-4 justify-between">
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

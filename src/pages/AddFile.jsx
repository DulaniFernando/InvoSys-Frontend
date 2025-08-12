// frontend/src/pages/AddFile.jsx

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import "../styles/AddFile.css";
import uploadIcon from "../assets/btn-33.svg";

function AddFile({ resolvingErrorId }) {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState(null);
  const navigate = useNavigate();

  const handleFileChange = (event) => {
    setFile(event.target.files[0]);
    setMessage("");
    setStatus(null);
  };

  const handleUpload = async () => {
    if (!file) {
      setMessage("Please select a file first.");
      setStatus("error");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    // This part is no longer needed, as the error ID is passed via props and handled on the Approvals page.
    // The backend /upload endpoint no longer accepts this parameter.

    try {
      setUploading(true);
      setMessage("");

      const response = await api.post("/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      // ✅ --- START: MODIFIED SECTION ---
      // 1. Unified the navigation logic.
      // REASON: Whether it's a new upload or a re-upload for an error, the next step is always the Approvals page.
      // The success message will now be handled there.
      // 2. Pass the `resolvingErrorId` in the navigation state.
      // HOW: The `state` object in `navigate` carries data to the next route. The Approvals page will read this state.
      navigate("/approvals", {
        state: {
          extractedData: response.data.extracted_text,
          resolvingErrorId: resolvingErrorId, // Pass the ID to the next page
        },
      });
      // ✅ --- END: MODIFIED SECTION ---
    } catch (error) {
      console.error("Upload failed:", error);
      setMessage("Upload failed. Please try again.");
      setStatus("error");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="bg-[#C9DAC0] w-[420px] h-[600px] rounded-[15px] p-4 shadow-lg justify-center items-center">
      <h2>
        {resolvingErrorId ? "Re-upload to Resolve Error" : "Upload Invoice"}
      </h2>
      <div className="relative inline-block border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer w-[320px] h-[250px] bg-white mt-30 ml-9">
        <input
          type="file"
          id="fileElem"
          accept="image/*,application/pdf"
          onChange={handleFileChange}
          className="hidden"
        />
        <label
          htmlFor="fileElem"
          className="flex flex-col items-center justify-center h-full"
        >
          {file ? (
            <>
              {file.type.startsWith("image/") ? (
                <img
                  src={URL.createObjectURL(file)}
                  alt="Selected Preview"
                  className="max-h-[180px] rounded"
                />
              ) : (
                <p className="text-gray-700 text-base">{file.name}</p>
              )}
              <span className="text-gray-500 text-sm mt-2">
                Click to change file
              </span>
            </>
          ) : (
            <>
              <img
                src={uploadIcon}
                alt="Upload Icon"
                className="w-16 h-16 mb-4"
              />
              <span className="text-gray-600 text-base">Upload Invoice</span>
            </>
          )}
        </label>
      </div>

      <button
        onClick={handleUpload}
        disabled={uploading}
        className="bg-[#5F6F65] text-white rounded-[15px] w-[350px] h-[70px] cursor-pointer transition-colors duration-300 hover:bg-[#99B2C6] flex items-center justify-center gap-3 block mx-auto mt-6"
      >
        {uploading && <span className="loader border-white"></span>}
        {uploading ? "Uploading..." : "Upload"}
      </button>

      {message && (
        <p className={`message ${status === "success" ? "success" : "error"}`}>
          {message}
        </p>
      )}

      <div>
        <button
          onClick={() => (window.location.href = "/uploadedFiles")}
          className="view-button"
        ></button>
      </div>
    </div>
  );
}

export default AddFile;

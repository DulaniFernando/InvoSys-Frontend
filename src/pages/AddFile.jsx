/**
 * @fileoverview File upload component for invoice document upload.
 * Handles file selection, validation, upload progress, and error resolution workflows.
 * @author InvoSys Team
 * @version 1.0.0
 */

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import uploadIcon from "../assets/btn-33.svg";

/**
 * File upload component with drag-and-drop support and error handling
 * @component
 * @param {Object} props - Component props
 * @param {string} [props.resolvingErrorId] - Error ID being resolved through re-upload
 * @returns {React.JSX.Element} File upload interface with progress and validation
 */
function AddFile({ resolvingErrorId }) {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState(null);
  const navigate = useNavigate();

  /**
   * Handles file selection from input or drag-and-drop
   * @function handleFileChange
   * @param {React.ChangeEvent} event - File input change event
   */
  const handleFileChange = (event) => {
    setFile(event.target.files[0]);
    setMessage("");
    setStatus(null);
  };

  /**
   * Handles file upload to the server with progress tracking
   * @async
   * @function handleUpload
   */
  const handleUpload = async () => {
    if (!file) {
      setMessage("Please select a file first.");
      setStatus("error");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setUploading(true);
      setMessage("");

      const response = await api.post("/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      navigate("/approvals", {
        state: {
          extractedData: response.data.extracted_text,
          resolvingErrorId: resolvingErrorId,
        },
      });
    } catch (error) {
      console.error("Upload failed:", error);
      setMessage("Upload failed. Please try again.");
      setStatus("error");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="bg-[#C9DAC0] w-full max-w-md mx-auto rounded-xl p-4 sm:p-6 lg:p-8 shadow-lg">
      <div className="mb-6">
        <h2 className="text-lg sm:text-xl font-bold text-[#050708] text-center mb-2">
          {resolvingErrorId ? "Re-upload to Resolve Error" : "Upload Invoice"}
        </h2>
        {resolvingErrorId && (
          <p className="text-sm text-gray-600 text-center">
            Upload a corrected document to resolve the identified error
          </p>
        )}
      </div>

      {/* Upload Area */}
      <div className="relative border-2 border-dashed border-gray-400 rounded-xl p-6 text-center cursor-pointer bg-white mb-6 hover:border-[#5F6F65] transition-colors group">
        <input
          type="file"
          id="fileElem"
          accept="image/*,application/pdf"
          onChange={handleFileChange}
          className="hidden"
        />
        <label
          htmlFor="fileElem"
          className="flex flex-col items-center justify-center min-h-[200px] cursor-pointer"
        >
          {file ? (
            <div className="w-full">
              {file.type.startsWith("image/") ? (
                <div className="flex flex-col items-center">
                  <img
                    src={URL.createObjectURL(file)}
                    alt="Selected Preview"
                    className="max-h-40 max-w-full rounded-lg shadow-md mb-3"
                  />
                  <p className="text-[#050708] font-medium mb-1">{file.name}</p>
                  <span className="text-gray-500 text-sm group-hover:text-[#5F6F65] transition-colors">
                    Click to change file
                  </span>
                </div>
              ) : (
                <div className="flex flex-col items-center">
                  <svg
                    className="w-16 h-16 text-[#5F6F65] mb-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  <p className="text-[#050708] font-medium mb-1">{file.name}</p>
                  <span className="text-gray-500 text-sm group-hover:text-[#5F6F65] transition-colors">
                    Click to change file
                  </span>
                </div>
              )}
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <img
                src={uploadIcon}
                alt="Upload Icon"
                className="w-16 h-16 mb-4 opacity-60 group-hover:opacity-80 transition-opacity"
              />
              <span className="text-gray-600 text-base font-medium mb-2">
                Upload Invoice
              </span>
              <span className="text-gray-500 text-sm">
                Drag and drop or click to select
              </span>
              <span className="text-gray-400 text-xs mt-2">
                Supports: JPG, PNG, PDF
              </span>
            </div>
          )}
        </label>
      </div>

      {/* Upload Button */}
      <button
        onClick={handleUpload}
        disabled={uploading}
        className="bg-[#5F6F65] text-white rounded-xl w-full h-12 sm:h-14 cursor-pointer transition-all duration-300 hover:bg-[#99B2C6] flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed font-semibold transform hover:scale-[1.02] shadow-md hover:shadow-lg"
      >
        {uploading && (
          <svg
            className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
        )}
        {uploading ? "Uploading..." : "Upload"}
      </button>

      {/* Status Message */}
      {message && (
        <div className="mt-4">
          <p
            className={`text-center text-sm font-medium px-4 py-2 rounded-lg ${
              status === "success"
                ? "bg-green-100 text-green-700 border border-green-200"
                : "bg-red-100 text-red-700 border border-red-200"
            }`}
          >
            {message}
          </p>
        </div>
      )}

      {/* Additional Info */}
      <div className="mt-6 text-center">
        <p className="text-xs text-gray-600">
          Your document will be processed automatically after upload
        </p>
      </div>
    </div>
  );
}

export default AddFile;

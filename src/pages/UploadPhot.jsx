/**
 * @fileoverview Simple photo upload component for testing and development.
 * Provides basic file upload functionality with status feedback.
 * @author InvoSys Team
 * @version 1.0.0
 */

import React, { useState } from "react";
import axios from "axios";

/**
 * Basic photo upload component for testing purposes
 * @component
 * @returns {React.JSX.Element} Simple file upload interface
 */
function UploadPhoto() {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  /**
   * Handles file selection from input
   * @function handleFileChange
   * @param {React.ChangeEvent} e - File input change event
   */
  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  /**
   * Handles file upload to server
   * @async
   * @function handleUpload
   */
  const handleUpload = async () => {
    if (!file) {
      alert("Select a file first.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    setIsLoading(true);
    setStatus("");

    try {
      await axios.post("http://localhost:8000/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setStatus("✅ Upload successful!");
      setFile(null);
    } catch (err) {
      console.error(err);
      setStatus("❌ Upload failed.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-4">
      <h2 className="text-xl font-bold mb-4">Upload Invoice</h2>
      <input
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleFileChange}
        disabled={isLoading}
        className="mb-4"
      />

      <button
        onClick={handleUpload}
        disabled={isLoading}
        className="w-full bg-blue-600 text-white py-2 rounded disabled:opacity-50 flex justify-center items-center gap-2"
      >
        {isLoading && <span className="spinner" />}
        {isLoading ? "Uploading..." : "Upload"}
      </button>

      {status && <p className="mt-3 text-center">{status}</p>}

      <style>{`
        .spinner {
          display: inline-block;
          width: 18px;
          height: 18px;
          border: 3px solid rgba(255, 255, 255, 0.3);
          border-top: 3px solid white;
          border-radius: 50%;
          animation: spin 0.6s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

export default UploadPhoto;

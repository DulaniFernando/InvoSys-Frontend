import React, { useState } from "react";
import axios from "axios";

function UploadPhoto() {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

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
      setStatus("Upload successful!");
    } catch (err) {
      console.error(err);
      setStatus("Upload failed.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <h2>Upload Invoice</h2>
      <input
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleFileChange}
      />

      <button onClick={handleUpload} disabled={isLoading}>
        {isLoading ? <span className="spinner"></span> : "Upload"}
      </button>

      <p>{status}</p>

      <style>{`
        .spinner {
          display: inline-block;
          width: 16px;
          height: 16px;
          border: 2px solid rgba(0, 0, 0, 0.2);
          border-top: 2px solid #000;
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

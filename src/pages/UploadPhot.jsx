// UploadPhoto.js
import React, { useState } from "react";
import axios from "axios";

function UploadPhoto() {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("");

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) {
      alert("Select a file first.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file); // Use "file" to match FastAPI param

    try {
      const res = await axios.post("http://localhost:8000/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setStatus("Upload successful!");
    } catch (err) {
      console.error(err);
      setStatus("Upload failed.");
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

      <button onClick={handleUpload}>Upload</button>
      <p>{status}</p>
    </div>
  );
}

export default UploadPhoto;

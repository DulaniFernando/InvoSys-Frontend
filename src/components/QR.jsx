import React, { useState } from "react";
import QRCode from "react-qr-code";

import axios from "axios";

function App() {
  const [file, setFile] = useState(null);
  const [uploadStatus, setUploadStatus] = useState("");
  const uploadUrl = "https://invosys.vercel.app/upload-photo";

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a file first.");
      return;
    }

    const formData = new FormData();
    formData.append("photo", file);

    try {
      const response = await axios.post(
        "http://localhost:8000/upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      setUploadStatus("Upload successful!");
      console.log("Response:", response.data);
    } catch (error) {
      setUploadStatus("Upload failed.");
      console.error("Error uploading file:", error);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>QR Code Photo Upload</h1>
      <div>
        // Replace with actual domain
        <QRCode value={uploadUrl} size={256} />
      </div>
      <div style={{ marginTop: "20px" }}>
        <h2>Upload Photo</h2>
        <input
          type="file"
          accept="image/*"
          capture="environment"
          onChange={handleFileChange}
        />
        <button onClick={handleUpload}>Upload</button>
        {uploadStatus && <p>{uploadStatus}</p>}
      </div>
    </div>
  );
}

export default App;

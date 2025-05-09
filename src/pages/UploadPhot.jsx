import React, { useState } from "react";
import axios from "axios";

function UploadPage() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [uploadStatus, setUploadStatus] = useState("");

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected) {
      setFile(selected);
      setPreview(URL.createObjectURL(selected));
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setUploadStatus("Please select a file first.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file); // match this key with FastAPI endpoint

    try {
      const res = await axios.post("https://xyz123.ngrok.io/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      setUploadStatus("✅ Upload successful!");
      console.log(res.data);
    } catch (err) {
      setUploadStatus("❌ Upload failed.");
      console.error(err);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Capture Invoice</h2>
      <input
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleFileChange}
      />
      {preview && (
        <div style={{ marginTop: 10 }}>
          <img src={preview} alt="Preview" width="100%" />
        </div>
      )}
      <button onClick={handleUpload} style={{ marginTop: 10 }}>
        Upload
      </button>
      <p>{uploadStatus}</p>
    </div>
  );
}

export default UploadPage;

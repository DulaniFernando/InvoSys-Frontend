import { useState } from "react";
import axios from "axios";
import "../styles/AddFile.css";

function AddFile() {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState(null); //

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

    try {
      setUploading(true);
      setMessage("");
      const response = await axios.post(
        "http://localhost:8000/uploadfiles",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            //'Access-Control-Allow-Origin' : '*',
          },
        }
      );

      setMessage(`File uploaded successfully! `);
      setStatus("success");
    } catch (error) {
      setStatus("error");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="upload-container">
      <div className="upload-box">
        <h2>File Upload</h2>
        <input type="file" onChange={handleFileChange} className="file-input" />
        <button
          onClick={handleUpload}
          disabled={uploading}
          className="upload-button"
        >
          {uploading ? "Uploading..." : "Upload"}
        </button>
        {message && (
          <p
            className={`message ${status === "success" ? "success" : "error"}`}
          >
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
    </div>
  );
}

export default AddFile;

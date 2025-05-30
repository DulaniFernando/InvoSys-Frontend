import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api"; // Import the secured axios instance
import "../styles/AddFile.css";
import uploadIcon from "../assets/btn-33.svg";

function AddFile() {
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

    try {
      setUploading(true);
      setMessage("");

      const response = await api.post("/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setMessage("File uploaded successfully!");
      navigate("/approvals", {
        state: { extractedData: response.data.extracted_text },
      });
      setStatus("success");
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
      <h2>Upload Invoice</h2>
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

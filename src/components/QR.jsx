import React, { useState } from "react";
import QRCode from "react-qr-code";

import axios from "axios";

function App() {
  const [file, setFile] = useState(null);
  const [uploadStatus, setUploadStatus] = useState("");
  const uploadUrl = "https://xyz123.ngrok.io/upload-photo";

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
    <div className="bg-[#C9DAC0] w-[420px] h-[600px] rounded-[15px] p-4 shadow-lg justify-center items-center">
      <h2>Capture the Invoice</h2>
      <p className="text-[#526D82] text-[14px] font-semibold">
        Scan the QR code from your phone to capture the image
      </p>
      <div className="flex justify-center items-center mt-30">
        <QRCode value={uploadUrl} size={256} bgColor="transparent" />
      </div>
    </div>
  );
}

export default App;

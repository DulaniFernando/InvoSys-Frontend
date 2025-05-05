import { useState, useEffect } from "react";
import api from "../api"; // ✅ Use your custom axios instance

const UploadedFile = () => {
  const [fileUrl, setFileUrl] = useState("");
  const [fileType, setFileType] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let fileObjectUrl = null;

    const fetchFile = async () => {
      try {
        const response = await api.get("/upload/file", {
          responseType: "blob",
        });

        fileObjectUrl = URL.createObjectURL(response.data);
        setFileUrl(fileObjectUrl);
        setFileType(response.data.type);
      } catch (error) {
        console.error("Error fetching file:", error);
        setError("Failed to load file.");
      } finally {
        setLoading(false);
      }
    };

    fetchFile();

    return () => {
      if (fileObjectUrl) {
        URL.revokeObjectURL(fileObjectUrl);
      }
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        Uploaded File
      </h2>

      {loading ? (
        <p className="text-gray-600">Loading file...</p>
      ) : error ? (
        <p className="text-red-600">{error}</p>
      ) : fileType.includes("image") ? (
        <img
          src={fileUrl}
          alt="Uploaded"
          className="w-full max-w-lg rounded-lg shadow-md border border-gray-300"
        />
      ) : fileType === "application/pdf" ? (
        <iframe
          src={fileUrl}
          title="Uploaded PDF"
          className="w-full h-180 border border-gray-300"
        />
      ) : (
        <p className="text-gray-600">Unsupported file format</p>
      )}
    </div>
  );
};

export default UploadedFile;

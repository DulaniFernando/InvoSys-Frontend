/**
 * @fileoverview Component for displaying uploaded files (images and PDFs) with blob URL handling.
 * Fetches file data from the API and creates object URLs for secure file display.
 * @author InvoSys Team
 * @version 1.0.0
 */

import { useState, useEffect } from "react";
import api from "../api";

/**
 * Component that fetches and displays uploaded files (images or PDFs)
 * @component
 * @returns {React.JSX.Element} File display component with loading and error states
 */
const UploadedFile = () => {
  const [fileUrl, setFileUrl] = useState("");
  const [fileType, setFileType] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let fileObjectUrl = null;

    /**
     * Fetches file data from the API and creates a blob URL for display
     * @async
     * @function fetchFile
     */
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

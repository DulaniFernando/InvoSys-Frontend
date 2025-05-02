import { useState, useEffect } from "react";
import axios from "axios";

const ImageDisplay = ({ fileId }) => {
  const [fileUrl, setFileUrl] = useState("");
  const [fileType, setFileType] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    console.log("fileId received by ImageDisplay:", fileId);

    if (!fileId) {
      setError("Invalid file ID.");
      setLoading(false);
      return;
    }

    const fetchFile = async () => {
      try {
        const response = await axios.get(
          `http://localhost:8000/files/${fileId}`,
          {
            responseType: "blob",
          }
        );

        const blob = response.data;
        const fileObjectUrl = URL.createObjectURL(blob);

        setFileUrl(fileObjectUrl);

        // Normalize type to just 'image', 'pdf', or 'unsupported'
        const mimeType = blob.type;
        if (mimeType.includes("image")) {
          setFileType("image");
        } else if (mimeType.includes("pdf")) {
          setFileType("pdf");
        } else {
          setFileType("unsupported");
        }
      } catch (err) {
        console.error("Error fetching file:", err);
        setError("Failed to load file.");
      } finally {
        setLoading(false);
      }
    };

    fetchFile();

    return () => {
      if (fileUrl) {
        URL.revokeObjectURL(fileUrl);
      }
    };
  }, [fileId]);

  return (
    <div className="w-full h-auto flex flex-col items-center justify-center">
      {loading ? (
        <p className="text-gray-600">Loading file...</p>
      ) : error ? (
        <p className="text-red-600">{error}</p>
      ) : fileType === "image" ? (
        <img
          src={fileUrl}
          alt="Uploaded"
          className="max-w-full h-auto object-contain rounded shadow"
        />
      ) : fileType === "pdf" ? (
        <>
          <iframe
            src={fileUrl}
            title="Uploaded PDF"
            className="w-full h-[600px] border border-gray-300 rounded"
          />
          <a
            href={fileUrl}
            download
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 text-sm text-blue-600 hover:underline"
          >
            Open in new tab
          </a>
        </>
      ) : (
        <p className="text-gray-600">Unsupported file format.</p>
      )}
    </div>
  );
};

export default ImageDisplay;

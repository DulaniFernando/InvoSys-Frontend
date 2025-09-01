/**
 * @fileoverview Component for displaying file history images and PDFs with blob URL handling.
 * Fetches specific file by ID and renders appropriate viewer based on file type.
 * @author InvoSys Team
 * @version 1.0.0
 */

import React, { useState, useEffect } from "react";
import api from "../api";

/**
 * Component that displays history files (images or PDFs) by file ID
 * @component
 * @param {Object} props - Component props
 * @param {string} props.fileId - Unique identifier for the file to display
 * @param {string} [props.className=""] - Additional CSS classes for styling
 * @param {string} [props.alt="Document"] - Alt text for images
 * @returns {React.JSX.Element} File display component with loading and error states
 */
const HistoryImageDisplay = ({ fileId, className = "", alt = "Document" }) => {
  const [fileUrl, setFileUrl] = useState(null);
  const [isPdf, setIsPdf] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let objectUrl;

    /**
     * Fetches file data by ID and creates a blob URL for display
     * @async
     * @function fetchFile
     */
    const fetchFile = async () => {
      if (!fileId) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);

        const fileResponse = await api.get(`/files/${fileId}`, {
          responseType: "blob",
        });

        const contentType =
          fileResponse.headers["content-type"] || fileResponse.data.type;
        setIsPdf(contentType?.includes("pdf"));

        // Create object URL for display
        const blob = fileResponse.data;
        objectUrl = URL.createObjectURL(blob);
        setFileUrl(objectUrl);
      } catch (fileError) {
        console.warn("Failed to load file:", fileError);
        setError("Failed to load document");
        // Fallback URL in case of CORS issues
        setFileUrl(`${api.defaults.baseURL}/approved/files/${fileId}`);
      } finally {
        setLoading(false);
      }
    };

    fetchFile();

    // Cleanup function to revoke object URLs
    return () => {
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [fileId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#5F6F65]"></div>
      </div>
    );
  }

  if (error || !fileUrl) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500">
        <div className="text-center">
          <div className="mx-auto h-16 w-16 text-gray-400 mb-4">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1"
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>
          <p className="text-gray-500">{error || "No document available"}</p>
        </div>
      </div>
    );
  }

  if (isPdf) {
    return (
      <iframe
        src={fileUrl}
        className={`w-full h-full border-0 rounded-lg ${className}`}
        title="PDF Preview"
        frameBorder="0"
      />
    );
  }

  return (
    <img
      src={fileUrl}
      alt={alt}
      className={`max-h-full w-auto object-contain rounded-lg shadow-sm ${className}`}
    />
  );
};

export default HistoryImageDisplay;

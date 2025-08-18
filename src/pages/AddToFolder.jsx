import React, { useState, useEffect } from "react";
import api from "../api"; // Use your configured axios instance

function AddFileToFolder() {
  const [folders, setFolders] = useState([]);
  const [selectedFolder, setSelectedFolder] = useState("");
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [loadingFolders, setLoadingFolders] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchFolders = async () => {
      try {
        const response = await api.get("/folders");
        setFolders(response.data);
      } catch (err) {
        setError("Failed to fetch folders");
      } finally {
        setLoadingFolders(false);
      }
    };

    fetchFolders();
  }, []);

  const handleFolderChange = (e) => {
    setSelectedFolder(e.target.value);
  };

  const handleFileChange = (e) => {
    setSelectedFiles(Array.from(e.target.files));
  };

  const handleAddFilesToFolder = async () => {
    if (!selectedFolder) {
      setError("Please select a folder.");
      return;
    }
    if (selectedFiles.length === 0) {
      setError("Please select files to upload.");
      return;
    }
    setError("");
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("folder_id", selectedFolder);
      selectedFiles.forEach((file) => {
        formData.append("files", file); // Backend should accept multiple files under 'files'
      });

      await api.post("/folder/addFiles", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Files added successfully");
      setSelectedFiles([]);
      setSelectedFolder("");
    } catch (err) {
      setError("Failed to add files to folder.");
    } finally {
      setUploading(false);
    }
  };

  if (loadingFolders) return <p>Loading folders...</p>;
  if (error) return <p className="text-red-600">{error}</p>;

  return (
    <div>
      <h3>Add Files to Folder</h3>

      <div>
        <label>Select Folder:</label>
        <select value={selectedFolder} onChange={handleFolderChange}>
          <option value="">Select Folder</option>
          {folders.map((folder) => (
            <option key={folder.id} value={folder.id}>
              {folder.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label>Select Files:</label>
        <input type="file" multiple onChange={handleFileChange} />
      </div>

      <button onClick={handleAddFilesToFolder} disabled={uploading}>
        {uploading ? "Uploading..." : "Add Files"}
      </button>
    </div>
  );
}

export default AddFileToFolder;

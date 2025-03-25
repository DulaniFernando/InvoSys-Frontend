import React, { useState, useEffect } from "react";
import axios from "axios";

const FileManager = () => {
  const [folders, setFolders] = useState([]);
  const [files, setFiles] = useState([]);
  const [folderName, setFolderName] = useState("");
  const [selectedFolder, setSelectedFolder] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);

  // Fetch folders on component mount
  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/view_folders") // API to fetch all folders
      .then((response) => {
        setFolders(response.data); // Update state with fetched folders
      })
      .catch((error) => {
        console.error("Error fetching folders:", error);
      });

    // Fetch files after loading folders
    axios.get("http://127.0.0.1:8000/uploadedFiles").then((response) => {
      setFiles(response.data.files);
    });
  }, []);

  // Create a new folder
  const createFolder = () => {
    const formData = new FormData();
    formData.append("name", folderName);

    axios
      .post("http://127.0.0.1:8000/create_folder", formData)
      .then((response) => {
        alert(response.data.message);
        setFolders([...folders, { folder_id: response.data.folder_id, name: folderName }]);
        setFolderName(""); // Reset folder name after creation
      })
      .catch((error) => {
        console.error("Error creating folder:", error);
        alert("Error creating folder. Please try again.");
      });
  };

  // Upload a file to the selected folder
  const uploadFile = () => {
    if (!selectedFolder || !selectedFile) {
      alert("Please select a folder and file");
      return;
    }
    const formData = new FormData();
    formData.append("file", selectedFile);
    formData.append("folder_id", selectedFolder);

    axios
      .post("http://127.0.0.1:8000/upload_file/", formData)
      .then((response) => {
        alert(response.data.message);
      })
      .catch((error) => {
        console.error("Error uploading file:", error);
        alert("Error uploading file. Please try again.");
      });
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">File Manager</h2>

        {/* Create Folder */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Folder Name"
            value={folderName}
            onChange={(e) => setFolderName(e.target.value)}
            className="border border-gray-300 p-2 rounded-md w-full focus:outline-none focus:ring focus:ring-blue-300"
          />
          <button
            onClick={createFolder}
            className="mt-2 bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition"
          >
            Add Folder
          </button>
        </div>

        {/* Select Folder & Upload File */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-700">Upload File</h3>
          <select
            onChange={(e) => setSelectedFolder(e.target.value)}
            className="border border-gray-300 p-2 rounded-md w-full mt-2 focus:outline-none focus:ring focus:ring-blue-300"
          >
            <option value="">Select Folder</option>
            {folders.length > 0 ? (
              folders.map((folder) => (
                <option key={folder.folder_id} value={folder.folder_id}>
                  {folder.name}
                </option>
              ))
            ) : (
              <option value="">No folders available</option>
            )}
          </select>

          <input
            type="file"
            onChange={(e) => setSelectedFile(e.target.files[0])}
            className="mt-2 w-full border border-gray-300 p-2 rounded-md focus:outline-none focus:ring focus:ring-blue-300"
          />
          <button
            onClick={uploadFile}
            className="mt-2 bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 transition"
          >
            Upload
          </button>
        </div>

        {/* Display Folders */}
        <h3 className="text-lg font-semibold text-gray-700 mb-2">Folders</h3>
        <ul className="bg-gray-50 p-4 rounded-md shadow-inner">
          {folders.length > 0 ? (
            folders.map((folder) => (
              <li key={folder.folder_id} className="py-1 text-gray-700">
                📁 {folder.name}{" "}
                <span className="text-sm text-gray-500">
                  (Created at: {new Date(folder.created_at).toLocaleString()})
                </span>
              </li>
            ))
          ) : (
            <li className="text-gray-500">No folders available</li>
          )}
        </ul>

        {/* Display Files */}
        <h3 className="text-lg font-semibold text-gray-700 mt-6 mb-2">Files</h3>
        <ul className="bg-gray-50 p-4 rounded-md shadow-inner">
          {files.length > 0 ? (
            files.map((file, index) => (
              <li key={index} className="py-1 text-gray-700">
                📄 {file.name}{" "}
                <span className="text-sm text-gray-500">
                  (Folder ID: {file.folder_id})
                </span>
              </li>
            ))
          ) : (
            <li className="text-gray-500">No files uploaded</li>
          )}
        </ul>
      </div>
    </div>
  );
};

export default FileManager;

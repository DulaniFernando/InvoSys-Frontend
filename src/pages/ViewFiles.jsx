import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";
import "../styles/ViewFile.css";


function UploadedFiles() {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sortBy, setSortBy] = useState("upload_date");
  const [order, setOrder] = useState("desc");
  const [searchTerm, setSearchTerm] = useState("");

  const navigate = useNavigate();

  const fetchFiles = async (sortBy, order) => {
    setLoading(true);
    try {
      const response = await axios.get("http://localhost:8000/uploadedfiles", {
        params: { sort_by: sortBy, order },
      });
      setFiles(response.data);
    } catch (err) {
      setError("Failed to fetch files");
      console.error("Error fetching files:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFiles(sortBy, order);
  }, [sortBy, order]); // Refetch data when sortBy or order changes

  const handleDelete = async (fileId) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this file?");
    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:8000/deletefile/${fileId}`);
      setFiles((prevFiles) => prevFiles.filter((file) => file.file_id !== fileId));
    } catch (err) {
      console.error("Error deleting file:", err);
      setError("Failed to delete the file");
    }
  };

  const handleDownload = async (fileId) => {
    console.log("Downloading file with ID:", fileId);
    try {
      const response = await axios.get(`http://localhost:8000/download/${fileId}`, {
        responseType: "blob",
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      const filename = response.headers["content-disposition"]
        ? response.headers["content-disposition"].split("filename=")[1]
        : `file-${fileId}.pdf`;

      link.href = url;
      link.setAttribute("download", filename);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      console.error("Error downloading file:", err);
      setError("Failed to download the file");
    }
  };

  //  Filter files based on search term
  const filteredFiles = files.filter((file) =>
    file.filename.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <Navbar />
      <div className="uploaded-files-container">
        <h2>Uploaded Files</h2>

        <button className="add-file-button" onClick={() => navigate("/addfile")}>
          Add File
        </button>
        <br /><br />

       {/*SEARCH*/} 

        <input
  type="text"
  placeholder="Search files..."
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
  className="w<-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200 ease-in-out"
/>

       {/*sorting*/}
        <div className="sort-container">
          <label>Sort by:</label>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="upload_date">Upload Date</option>
            <option value="filename">Filename</option>
          </select>

          <label>Order:</label>
          <select value={order} onChange={(e) => setOrder(e.target.value)}>
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
        </div>

        {loading ? (
          <p>Loading...</p>
        ) : error ? (
          <p>{error}</p>
        ) : filteredFiles.length === 0 ? (
          <p>No matching files found.</p>
        ) : (
          <table className="files-table">
            <thead>
              <tr>
                <th>File ID</th>
                <th>Filename</th>
                <th>Upload Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredFiles.map((file) => (
                <tr key={file.file_id}>
                  <td>{file.file_id}</td>
                  <td>{file.filename}</td>
                  <td>{new Date(file.upload_date).toLocaleString()}</td>
                  <td>
                    <button onClick={() => handleDownload(file.file_id)}>Download</button>
                    <button onClick={() => handleDelete(file.file_id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default UploadedFiles;

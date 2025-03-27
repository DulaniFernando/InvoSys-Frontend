import React, { useState, useEffect } from 'react';
import axios from 'axios';

function AddFileToFolder() {
  const [folders, setFolders] = useState([]);
  const [selectedFolder, setSelectedFolder] = useState('');
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch folders when the component mounts
  useEffect(() => {
    const fetchFolders = async () => {
      try {
        const response = await axios.get('http://localhost:8000/folders');
        setFolders(response.data); 
      } catch (err) {
        setError('Failed to fetch folders');
      } finally {
        setLoading(false);
      }
    };

    fetchFolders();
  }, []);

  const handleFolderChange = (e) => {
    setSelectedFolder(e.target.value);
  };

  const handleAddFilesToFolder = async () => {
    try {
      const selectedFiles = []; // Assuming files are selected via a file input
      await axios.post('http://localhost:8000/folder/addFiles', {
        folder_id: selectedFolder,
        files: selectedFiles,
      });
      alert('Files added successfully');
    } catch (err) {
      setError('Failed to add files to folder.');
    }
  };

  if (loading) return <p>Loading folders...</p>;
  if (error) return <p>{error}</p>;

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

      <button onClick={handleAddFilesToFolder}>Add Files</button>
    </div>
  );
}

export default AddFileToFolder;

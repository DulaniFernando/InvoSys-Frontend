import React, { useState } from 'react';
import axios from 'axios';

function AddFolder() {
  const [folderName, setFolderName] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const handleFolderNameChange = (e) => {
    setFolderName(e.target.value);
  };

  const handleCreateFolder = async (e) => {
    e.preventDefault();
    if (!folderName) {
      setError('Please enter a folder name.');
      return;
    }

    try {
      // Send the folder name to your backend
      const response = await axios.post('http://localhost:8000/folder', { folder_name: folderName });
      setSuccess('Folder created successfully!');
      setFolderName('');
    } catch (err) {
      setError('Failed to create folder. Please try again.');
    }
  };

  return (
    <div className="add-folder-container">
      <h3>Create New Folder</h3>
      <form onSubmit={handleCreateFolder}>
        <div>
          <label htmlFor="folder-name">Folder Name:</label>
          <input
            type="text"
            id="folder-name"
            value={folderName}
            onChange={handleFolderNameChange}
            placeholder="Enter folder name"
          />
        </div>
        <button type="submit">Create Folder</button>
      </form>
      {error && <p className="error">{error}</p>}
      {success && <p className="success">{success}</p>}
    </div>
  );
}

export default AddFolder;

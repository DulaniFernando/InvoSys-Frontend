import { useState, useEffect } from "react";
import axios from "axios";

const UploadedImage = () => {
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchImage = async () => {
      try {
        const response = await axios.get("http://localhost:8000/upload/image", {
          responseType: "blob", // Ensure response is treated as an image file
        });

        const imageObjectUrl = URL.createObjectURL(response.data);
        setImageUrl(imageObjectUrl);
      } catch (error) {
        console.error("Error fetching image:", error);
        setError("Failed to load image.");
      } finally {
        setLoading(false);
      }
    };

    fetchImage();

    return () => {
      // Cleanup: Revoke the object URL when component unmounts
      if (imageUrl) {
        URL.revokeObjectURL(imageUrl);
      }
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        Uploaded Image
      </h2>

      {loading ? (
        <p className="text-gray-600">Loading image...</p>
      ) : error ? (
        <p className="text-red-600">{error}</p>
      ) : (
        <img
          src={imageUrl}
          alt="Uploaded"
          className="w-full max-w-lg rounded-lg shadow-md border border-gray-300"
        />
      )}
    </div>
  );
};

export default UploadedImage;

import React, { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";

const FileDragUploadClaude = () => {
  // Stores the actual File object selected via drag/drop or click
  const [file, setFile] = useState(undefined);

  // Stores base64 preview of the file (used to show image preview)
  const [preview, setPreview] = useState(null);

  /**
   * onDrop is called automatically by react-dropzone
   * when user drops files or selects via file picker
   */
  const onDrop = useCallback((acceptedFiles) => {
    // Browser API to read file content
    const reader = new FileReader();

    // react-dropzone gives files as an array
    const selectedFile = acceptedFiles[0];
    setFile(selectedFile);

    /**
     * FileReader works asynchronously
     * onload will be triggered AFTER file is fully read
     */
    reader.onload = function () {
      // reader.result contains base64 string
      setPreview(reader.result);
    };

    // Converts file into base64 URL (useful for preview)
    reader.readAsDataURL(selectedFile);
  }, []);

  /**
   * useDropzone hook handles:
   * - drag & drop
   * - click to upload
   * - file input handling internally
   */
  const {
    getRootProps, // props for drop area container
    getInputProps, // props for hidden input element
    isDragActive, // boolean when file is being dragged
  } = useDropzone({ onDrop });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (typeof file === "undefined") return;

    // FormData used to send file to backend
    const formData = new FormData();

    // Append file with key name "file"
    formData.append("file", file);

    console.log("file", file);
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        {/* 
          getRootProps → applied to div
          makes div behave like a file drop zone
        */}
        <div {...getRootProps()}>
          {/* 
            getInputProps → applied to input
            react-dropzone controls this input internally
          */}
          <input {...getInputProps()} />

          {/* UI feedback when dragging */}
          {isDragActive ? (
            <p>Drop the files here ...</p>
          ) : (
            <p>Drag 'n' drop some files here, or click to select files</p>
          )}
        </div>

        <button type="submit">Submit</button>
      </form>

      {/* Image preview after file load */}
      {preview && <img src={preview} alt="previewImage" />}
    </>
  );
};

export default FileDragUploadClaude;

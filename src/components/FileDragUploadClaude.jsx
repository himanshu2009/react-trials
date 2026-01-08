import React, { useState,useCallback } from "react";

import { useDropzone } from "react-dropzone";
const FileDragUploadClaude = () => {
  const [file, setFile] = useState(undefined);
  const [preview, setPreview] = useState(null);


  const onDrop = useCallback(acceptedFiles => {

      const reader = new FileReader();


    // file read takes time to when fully loaded this function will called
    reader.onload = function () {
      // console.log('file',file.result)
      setPreview(reader.result);
    };
    

    reader.readAsDataURL(acceptedFiles[0]);
    // Do something with the files
  }, [])
  const {getRootProps, getInputProps, isDragActive} = useDropzone({onDrop})

  const handleSubmit = (e) => {
    e.preventDefault();

    if (typeof file === "undefined") return;

    // created formData object to send to backend

    const formData = new FormData();

    formData.append("file", file);

    console.log(e.target);

    console.log("file", file);
  };

//   const handleFileChange = (e) => {
//     // console.log(e.target.file.value);

//     //  showing file list (arrayLike)
//     console.log(e.target.files);
//     setFile(e.target.files[0]);

//     // browser api to read file content
  

// // JS executes line by line
// // ↓
// // onload callback is registered
// // ↓
// // readAsDataURL starts file reading (async)
// // ↓
// // JS continues (non-blocking)
// // ↓
// // File finishes loading
// // ↓
// // onload callback is triggered
//   };

  return (
    <>
      <form onSubmit={handleSubmit}>
        {/* <input
          type="file"
          name="file"
          placeholder="upload"
          onChange={handleFileChange}
          required
        /> */}
          <div {...getRootProps()}>
      <input {...getInputProps()} />
      {
        isDragActive ?
          <p>Drop the files here ...</p> :
          <p>Drag 'n' drop some files here, or click to select files</p>
      }
    </div>
        <button type="submit">Submit</button>
      </form>

      {preview && <img src={preview} alt="previewImage"></img>}
    </>
  );
};

export default FileDragUploadClaude;

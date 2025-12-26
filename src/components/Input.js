import React, { useState } from "react";
import "./Input.css";
import { collection, addDoc } from "firebase/firestore";
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import { songsDB, storage } from "../firebase";

import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

const UploadForm = () => {
  const [file, setFile] = useState(null);
  const [no, setNo] = useState("");
  const [name, setName] = useState("");
  const [verse, setVerse] = useState("");
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file || !no) {
      alert("Please fill all required fields");
      return;
    }

    setUploading(true);

    try {
      // 1. Upload file to Storage
      const storageRef = ref(storage, `test/${file.name}`);
      const uploadTask = uploadBytesResumable(storageRef, file);

      // Wait for upload to complete
      const snapshot = await new Promise((resolve, reject) => {
        uploadTask.on(
          "state_changed",
          (snap) => {
            const progress = (snap.bytesTransferred / snap.totalBytes) * 100;
            setProgress(progress);
          },
          reject,
          () => resolve(uploadTask.snapshot)
        );
      });

      // 2. Get download URL
      const downloadURL = await getDownloadURL(snapshot.ref);

      // 3. Save data to Firestore
      await addDoc(collection(songsDB, "test"), {
        no,
        name,
        verse,

        src: "songs/" + file.name,
        //fileUrl: downloadURL,
        //fileSize: file.size,
        //fileType: file.type,
        createdAt: new Date(),
        //updatedAt: new Date(),
      });

      alert("Upload successful!");

      // Reset form
      setNo("");
      setName("");
      setFile(null);
      setProgress(0);
    } catch (error) {
      console.error("Error uploading:", error);
      alert("Upload failed!");
    } finally {
      setUploading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="input-container">
      <div>
        <AppBar position="static">
          <Toolbar>
            <Typography variant="h6">INPUT THE SONG DETAILS</Typography>
          </Toolbar>
        </AppBar>
        <TextField
          required
          id="outlined-name"
          label="No"
          Value={no}
          onChange={(e) => setNo(e.target.value)}
          margin="normal"
          variant="outlined"
        />
        <br />
        <TextField
          required
          id="outlined-name"
          label="Name"
          Value={name}
          onChange={(e) => setName(e.target.value)}
          margin="normal"
          variant="outlined"
        />
        <br />
        <TextField
          id="outlined-multiline-static"
          label="YouTube Link"
          multiline
          rows="2"
          defaultValue={verse}
          onChange={(e) => setVerse(e.target.value)}
          margin="normal"
          variant="outlined"
        />
        <br />
      </div>

      <div>
        <TextField
          required
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          margin="normal"
          variant="outlined"
        />
      </div>

      {progress > 0 && (
        <div className="progress-bar">
          <div className="progress" style={{ width: `${progress}%` }} />
          <span>{Math.round(progress)}%</span>
        </div>
      )}

      <div className="button-container">
        <Button
          color="secondary"
          variant="contained"
          type="submit"
          disabled={uploading}
        >
          {uploading ? "Uploading..." : "Upload"}
        </Button>
      </div>
    </form>
  );
};

export default UploadForm;

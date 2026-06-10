// import React, { useState } from "react";
// import API from "../services/api";

// export default function FileUploader() {
//   const [file, setFile] = useState(null);
//   const [url, setUrl] = useState("");
//   const [status, setStatus] = useState("");
//   const [uploading, setUploading] = useState(false);  // 🔥 Prevent double uploads
//   const [loadingLink, setLoadingLink] = useState(false);

//   async function handleFileUpload(e) {
//     e.preventDefault();

//     if (uploading) return; // 🔥 prevents multiple clicks
//     if (!file) return setStatus("Select file first");

//     const form = new FormData();
//     form.append("file", file);

//     setStatus("Uploading...");
//     setUploading(true); // lock

//     try {
//       const { data } = await API.post("/files/upload", form, {
//         headers: { "Content-Type": "multipart/form-data" }
//       });

//       setStatus("Uploaded. Extract: " + (data.preview || "").slice(0, 200));
//       setFile(null);

//     } catch (err) {
//       setStatus("Upload failed");
//       console.error(err);
//     } finally {
//       setUploading(false); // unlock
//     }
//   }

//   async function handleLink(e) {
//     e.preventDefault();

//     if (loadingLink) return; // 🔥 prevents spam submit
//     if (!url) return setStatus("Enter url");

//     setStatus("Fetching...");
//     setLoadingLink(true);

//     try {
//       const { data } = await API.post("/files/link", { url });
//       setStatus("Saved. Extract: " + (data.preview || "").slice(0, 200));
//       setUrl("");

//     } catch (err) {
//       setStatus("Failed to save link");
//       console.error(err);
//     } finally {
//       setLoadingLink(false);
//     }
//   }

//   return (
//     <div className="uploader">
//       <h3>Upload PDF / Image</h3>
//       <form onSubmit={handleFileUpload}>
//         <input 
//           type="file" 
//           onChange={(e) => setFile(e.target.files?.[0] || null)}
//         />

//         <button 
//           type="submit" 
//           className="btn" 
//           disabled={uploading}  // 🔥 disable button
//         >
//           {uploading ? "Uploading..." : "Upload"}
//         </button>
//       </form>

//       <h3>Add Link</h3>
//       <form onSubmit={handleLink}>
//         <input 
//           value={url} 
//           onChange={(e) => setUrl(e.target.value)} 
//           placeholder="https://..."
//         />

//         <button 
//           className="btn"
//           disabled={loadingLink}  // 🔥 disable button
//         >
//           {loadingLink ? "Saving..." : "Save Link"}
//         </button>
//       </form>

//       <div className="status">{status}</div>
//     </div>
//   );
// }






import React, { useState } from "react";
import API from "../services/api";

export default function FileUploader() {
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState("");

  async function upload(e) {
    e.preventDefault();
    if (!file) return setMsg("Choose a file");
    const form = new FormData();
    form.append("file", file);
    try {
      const token = localStorage.getItem("token");
      const res = await API.post("/files/upload", form, {
        headers: { "Content-Type": "multipart/form-data", Authorization: `Bearer ${token}` }
      });
      setMsg("Uploaded: " + (res.data.extracted?.slice(0,200) || ""));
    } catch (err) {
      setMsg("Upload failed: " + (err.response?.data?.error || err.message));
    }
  }

  return (
    <div className="uploader">
      <form onSubmit={upload}>
        <input type="file" onChange={e=>setFile(e.target.files[0])}/>
        <button className="btn" type="submit">Upload</button>
      </form>
      {msg && <div className="hint">{msg}</div>}
    </div>
  );
}

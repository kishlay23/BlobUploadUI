import "./App.css";
import { useState } from "react";
import ParticleCanvas from "./components/ParticleCanvas";
import useFileUpload from "./hooks/useFileUpload";

export default function App() {
  const {
    file,
    uploading,
    status,
    glowPulse,
    inputRef,
    handleFile,
    handleUpload,
    clearFile,
  } = useFileUpload();

  const [dragOver, setDragOver] = useState(false);

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    handleFile(e.dataTransfer.files[0]);
  };

  return (
    <>
      <ParticleCanvas />

      <div
        style={{
          width: "100%",
          maxWidth: 480,
          padding: "0 1rem",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Heading */}
        <div
          className="heading-wrap"
          style={{ textAlign: "center", marginBottom: "2rem" }}
        >
          <div
            className="badge"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              background: "rgba(224,172,16,0.1)",
              border: "1px solid rgba(224,172,16,0.3)",
              borderRadius: 999,
              padding: "4px 14px",
              marginBottom: "1rem",
            }}
          >
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                background: "#e0ac10",
                display: "inline-block",
                boxShadow: "0 0 6px #e0ac10",
              }}
            />
            <span
              style={{
                fontSize: 12,
                color: "#e0ac10",
                fontFamily: "'Syne', sans-serif",
                fontWeight: 600,
                letterSpacing: 1,
              }}
            >
              AZURE BLOB STORAGE
            </span>
          </div>

          <h1
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: 38,
              fontWeight: 800,
              color: "#fff",
              lineHeight: 1.15,
              marginBottom: "0.85rem",
              letterSpacing: "-1px",
              textShadow: "0 0 40px rgba(224,172,16,0.2)",
            }}
          >
            PDF Document <span style={{ color: "#e0ac10" }}>Portal</span>
          </h1>

          <p
            className="para-wrap"
            style={{
              fontSize: 15,
              color: "rgba(168, 213, 194, 0.75)",
              lineHeight: 1.7,
              maxWidth: 360,
              margin: "0 auto",
              fontWeight: 300,
            }}
          >
            Securely upload and store your PDF documents to the cloud. Fast,
            reliable, and encrypted at rest.
          </p>
        </div>

        {/* Card */}
        <div
          className={`upload-card ${glowPulse ? "glow-pulse" : ""}`}
          style={{ padding: "2.25rem 2rem" }}
        >
          <div style={{ marginBottom: "1.5rem" }}>
            <p
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: 20,
                fontWeight: 700,
                color: "#e8dfc8",
                marginBottom: 4,
              }}
            >
              Upload a File
            </p>
            <p style={{ fontSize: 13, color: "rgba(136,136,136,0.85)" }}>
              Only PDF format is accepted · Max size 10 MB
            </p>
          </div>

          <div className="divider" />

          {/* Drop zone */}
          <div
            className="dropzone"
            onClick={() => !uploading && inputRef.current?.click()}
            onDrop={handleDrop}
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            style={{
              border: `2px dashed ${dragOver ? "#e0ac10" : file ? "#7ab87a" : "rgba(216,213,204,0.35)"}`,
              borderRadius: 16,
              padding: "2.25rem 1.5rem",
              textAlign: "center",
              cursor: uploading ? "not-allowed" : "pointer",
              background: dragOver
                ? "rgba(224,172,16,0.07)"
                : file
                  ? "rgba(122,184,122,0.06)"
                  : "rgba(255,255,255,0.02)",
              marginBottom: "1.25rem",
            }}
          >
            <input
              ref={inputRef}
              type="file"
              accept="application/pdf"
              style={{ display: "none" }}
              onChange={(e) => handleFile(e.target.files[0])}
            />

            {file ? (
              <div>
                <p
                  className="icon-float"
                  style={{ fontSize: 34, marginBottom: 10 }}
                >
                  📄
                </p>
                <p
                  style={{
                    fontSize: 14,
                    fontWeight: 600,
                    color: "#a0e0a0",
                    marginBottom: 4,
                  }}
                >
                  {file.name}
                </p>
                <p style={{ fontSize: 12, color: "#666" }}>
                  {(file.size / 1024).toFixed(1)} KB · Ready to upload
                </p>
              </div>
            ) : (
              <div>
                <p
                  className="icon-float"
                  style={{ fontSize: 34, marginBottom: 10 }}
                >
                  ☁️
                </p>
                <p
                  style={{
                    fontSize: 14,
                    fontWeight: 500,
                    color: "rgba(200,200,200,0.7)",
                    marginBottom: 4,
                  }}
                >
                  Drop your PDF here
                </p>
                <p style={{ fontSize: 12, color: "#555" }}>
                  or click to browse files
                </p>
              </div>
            )}
          </div>

          {/* Status */}
          {status && (
            <div
              className="status-msg"
              style={{
                padding: "10px 14px",
                borderRadius: 10,
                fontSize: 13,
                fontWeight: 500,
                marginBottom: "1.25rem",
                background:
                  status.type === "success"
                    ? "rgba(45,110,45,0.15)"
                    : "rgba(192,57,43,0.12)",
                color: status.type === "success" ? "#6ddb6d" : "#e87070",
                border: `1px solid ${status.type === "success" ? "rgba(109,219,109,0.25)" : "rgba(232,112,112,0.25)"}`,
              }}
            >
              {status.type === "success" ? "✓ " : "✕ "}
              {status.message}
            </div>
          )}

          {/* Button */}
          <button
            className="upload-btn"
            onClick={handleUpload}
            disabled={!file || uploading}
            style={{
              width: "100%",
              padding: "14px",
              borderRadius: 14,
              border: "none",
              background:
                !file || uploading
                  ? "rgba(255,255,255,0.06)"
                  : "linear-gradient(135deg, #e0ac10 0%, #c8920a 100%)",
              color: !file || uploading ? "rgba(150,150,150,0.5)" : "#0b1f2a",
              fontSize: 15,
              fontWeight: 700,
              cursor: !file || uploading ? "not-allowed" : "pointer",
              fontFamily: "'Syne', sans-serif",
              letterSpacing: 0.3,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              boxShadow:
                file && !uploading
                  ? "0 4px 20px rgba(224,172,16,0.25)"
                  : "none",
            }}
          >
            {uploading ? (
              <>
                <div
                  style={{
                    width: 16,
                    height: 16,
                    borderRadius: "50%",
                    border: "2px solid rgba(150,150,150,0.3)",
                    borderTopColor: "#aaa",
                    animation: "spin 0.7s linear infinite",
                  }}
                />
                Uploading...
              </>
            ) : (
              "Upload PDF →"
            )}
          </button>

          {file && !uploading && (
            <p
              onClick={clearFile}
              style={{
                textAlign: "center",
                fontSize: 12,
                color: "rgba(150,150,150,0.5)",
                marginTop: "1rem",
                cursor: "pointer",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.target.style.color = "#aaa")}
              onMouseLeave={(e) =>
                (e.target.style.color = "rgba(150,150,150,0.5)")
              }
            >
              Choose a different file
            </p>
          )}
        </div>

        <p
          style={{
            textAlign: "center",
            fontSize: 11.5,
            color: "rgba(100,120,110,0.6)",
            marginTop: "1.5rem",
            letterSpacing: 0.3,
          }}
        >
          🔒 Encrypted in transit · Stored securely on Azure
        </p>
      </div>
    </>
  );
}

// import { useState, useRef } from "react";

// const API_BASE = "http://localhost:5019/api";

// const CONTAINER_NAME = "pdf-uploads"; // 👈 change this to your container name

// export default function App() {
//   const [file, setFile] = useState(null);
//   const [uploading, setUploading] = useState(false);
//   const [status, setStatus] = useState(null); // { type: "success" | "error", message: string }
//   const [dragOver, setDragOver] = useState(false);
//   const inputRef = useRef();

//   const handleFile = (selected) => {
//     setStatus(null);
//     if (!selected) return;
//     if (
//       !selected.name.toLowerCase().endsWith(".pdf") ||
//       selected.type !== "application/pdf"
//     ) {
//       setStatus({ type: "error", message: "Only PDF files are allowed." });
//       return;
//     }
//     setFile(selected);
//   };

//   const handleUpload = async () => {
//     if (!file) return;
//     setUploading(true);
//     setStatus(null);
//     try {
//       const formData = new FormData();
//       formData.append("file", file);
//       const res = await fetch(`${API_BASE}/blobapi/${CONTAINER_NAME}`, {
//         method: "POST",
//         body: formData,
//       });
//       const data = await res.json();
//       if (res.ok) {
//         setStatus({
//           type: "success",
//           message: data.message || "File uploaded successfully!",
//         });
//         setFile(null);
//         if (inputRef.current) inputRef.current.value = "";
//       } else {
//         setStatus({ type: "error", message: data.message || "Upload failed." });
//       }
//     } catch {
//       setStatus({ type: "error", message: "Could not connect to server." });
//     } finally {
//       setUploading(false);
//     }
//   };

//   const handleDrop = (e) => {
//     e.preventDefault();
//     setDragOver(false);
//     handleFile(e.dataTransfer.files[0]);
//   };

//   return (
//     <>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&display=swap');
//         *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
//         body {
//           font-family: 'Instrument Sans', sans-serif;
//           background: #1d5761;
//           min-height: 100vh;
//           display: flex;
//           align-items: center;
//           justify-content: center;

//         }

//         @keyframes spin { to { transform: rotate(360deg); } }
//         @keyframes fadeUp { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
//       `}</style>

//       <div
//         style={{
//           width: "100%",
//           maxWidth: 460,
//           background: "#0a3b2d",
//           borderRadius: 20,
//           border: "1px solid #e0ac10",
//           padding: "2.5rem 2rem",
//           animation: "fadeUp 0.3s ease",
//         }}
//       >
//         {/* Header */}
//         <div style={{ marginBottom: "2rem" }}>
//           <p
//             style={{
//               fontSize: 22,
//               fontWeight: 600,
//               color: "#d1baba",
//               marginBottom: 4,
//             }}
//           >
//             Upload PDF
//           </p>
//           <p style={{ fontSize: 14, color: "#888" }}>
//             Select or drag a PDF file to upload to Azure Blob Storage
//           </p>
//         </div>

//         {/* Drop zone */}
//         <div
//           onClick={() => !uploading && inputRef.current?.click()}
//           onDrop={handleDrop}
//           onDragOver={(e) => {
//             e.preventDefault();
//             setDragOver(true);
//           }}
//           onDragLeave={() => setDragOver(false)}
//           style={{
//             border: `2px dashed ${dragOver ? "#c0a060" : file ? "#b5c9a0" : "#d8d5cc"}`,
//             borderRadius: 14,
//             padding: "2rem 1.5rem",
//             textAlign: "center",
//             cursor: uploading ? "not-allowed" : "pointer",
//             background: dragOver ? "#ffbb33" : file ? "#f7fbf2" : "#fafaf8",
//             transition: "all 0.2s",
//             marginBottom: "1.25rem",
//           }}
//         >
//           <input
//             ref={inputRef}
//             type="file"
//             accept="application/pdf"
//             style={{ display: "none" }}
//             onChange={(e) => handleFile(e.target.files[0])}
//           />

//           {file ? (
//             <div>
//               <p style={{ fontSize: 28, marginBottom: 8 }}>📄</p>
//               <p
//                 style={{
//                   fontSize: 14,
//                   fontWeight: 500,
//                   color: "#2d5a1b",
//                   marginBottom: 4,
//                 }}
//               >
//                 {file.name}
//               </p>
//               <p style={{ fontSize: 12, color: "#888" }}>
//                 {(file.size / 1024).toFixed(1)} KB
//               </p>
//             </div>
//           ) : (
//             <div>
//               <p style={{ fontSize: 28, marginBottom: 8 }}>☁️</p>
//               <p
//                 style={{
//                   fontSize: 14,
//                   fontWeight: 500,
//                   color: "#555",
//                   marginBottom: 4,
//                 }}
//               >
//                 Drop your PDF here
//               </p>
//               <p style={{ fontSize: 12, color: "#aaa" }}>or click to browse</p>
//             </div>
//           )}
//         </div>

//         {/* Status message */}
//         {status && (
//           <div
//             style={{
//               padding: "10px 14px",
//               borderRadius: 10,
//               fontSize: 13,
//               fontWeight: 500,
//               marginBottom: "1.25rem",
//               background: status.type === "success" ? "#f0faf0" : "#fff5f5",
//               color: status.type === "success" ? "#2d6e2d" : "#c0392b",
//               border: `1px solid ${status.type === "success" ? "#b8e6b8" : "#f5c6c6"}`,
//               animation: "fadeUp 0.2s ease",
//             }}
//           >
//             {status.type === "success" ? "✓ " : "✕ "}
//             {status.message}
//           </div>
//         )}

//         {/* Upload button */}
//         <button
//           onClick={handleUpload}
//           disabled={!file || uploading}
//           style={{
//             width: "100%",
//             padding: "13px",
//             borderRadius: 12,
//             border: "none",
//             background: !file || uploading ? "#e0ddd6" : "#1a1a1a",
//             color: !file || uploading ? "#aaa" : "#fff",
//             fontSize: 15,
//             fontWeight: 600,
//             cursor: !file || uploading ? "not-allowed" : "pointer",
//             fontFamily: "'Instrument Sans', sans-serif",
//             transition: "background 0.2s",
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center",
//             gap: 10,
//           }}
//         >
//           {uploading ? (
//             <>
//               <div
//                 style={{
//                   width: 16,
//                   height: 16,
//                   borderRadius: "50%",
//                   border: "2px solid #888",
//                   borderTopColor: "#fff",
//                   animation: "spin 0.7s linear infinite",
//                 }}
//               />
//               Uploading...
//             </>
//           ) : (
//             "Upload PDF"
//           )}
//         </button>

//         {/* Change file link */}
//         {file && !uploading && (
//           <p
//             onClick={() => {
//               setFile(null);
//               setStatus(null);
//               if (inputRef.current) inputRef.current.value = "";
//             }}
//             style={{
//               textAlign: "center",
//               fontSize: 13,
//               color: "#aaa",
//               marginTop: "1rem",
//               cursor: "pointer",
//             }}
//           >
//             Choose a different file
//           </p>
//         )}
//       </div>
//     </>
//   );
// }

// import { useState, useRef } from "react";

// const API_BASE = "http://localhost:5019/api";
// const CONTAINER_NAME = "pdf-uploads";

// export default function App() {
//   const [file, setFile] = useState(null);
//   const [uploading, setUploading] = useState(false);
//   const [status, setStatus] = useState(null);
//   const [dragOver, setDragOver] = useState(false);
//   const inputRef = useRef();

//   const handleFile = (selected) => {
//     setStatus(null);
//     if (!selected) return;
//     if (
//       !selected.name.toLowerCase().endsWith(".pdf") ||
//       selected.type !== "application/pdf"
//     ) {
//       setStatus({ type: "error", message: "Only PDF files are allowed." });
//       return;
//     }
//     setFile(selected);
//   };

//   const handleUpload = async () => {
//     if (!file) return;
//     setUploading(true);
//     setStatus(null);
//     try {
//       const formData = new FormData();
//       formData.append("file", file);
//       const res = await fetch(`${API_BASE}/blobapi/${CONTAINER_NAME}`, {
//         method: "POST",
//         body: formData,
//       });
//       const data = await res.json();
//       if (res.ok) {
//         setStatus({
//           type: "success",
//           message: data.message || "File uploaded successfully!",
//         });
//         setFile(null);
//         if (inputRef.current) inputRef.current.value = "";
//       } else {
//         setStatus({ type: "error", message: data.message || "Upload failed." });
//       }
//     } catch {
//       setStatus({ type: "error", message: "Could not connect to server." });
//     } finally {
//       setUploading(false);
//     }
//   };

//   const handleDrop = (e) => {
//     e.preventDefault();
//     setDragOver(false);
//     handleFile(e.dataTransfer.files[0]);
//   };

//   return (
//     <>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&display=swap');
//         *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
//         body {
//           font-family: 'Instrument Sans', sans-serif;
//           background: #1d5761;
//           min-height: 100vh;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//         }
//         @keyframes spin { to { transform: rotate(360deg); } }
//         @keyframes fadeUp { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
//       `}</style>

//       <div
//         style={{ width: "100%", maxWidth: 460, animation: "fadeUp 0.3s ease" }}
//       >
//         {/* ✅ NEW: Page Heading & Paragraph */}
//         <div style={{ textAlign: "center", marginBottom: "2rem" }}>
//           <h1
//             style={{
//               fontSize: 32,
//               fontWeight: 700,
//               color: "#e0ac10",
//               marginBottom: "0.75rem",
//               letterSpacing: "-0.5px",
//             }}
//           >
//             PDF Document Portal
//           </h1>
//           <p
//             style={{
//               fontSize: 15,
//               color: "#a8d5c2",
//               lineHeight: 1.6,
//               maxWidth: 380,
//               margin: "0 auto",
//             }}
//           >
//             Securely upload your PDF documents to Azure Blob Storage. Files are
//             stored safely and can be accessed anytime from your container.
//           </p>
//         </div>

//         {/* Upload Card */}
//         <div
//           style={{
//             background: "#0a3b2d",
//             borderRadius: 20,
//             border: "1px solid #e0ac10",
//             padding: "2.5rem 2rem",
//           }}
//         >
//           {/* Card Header */}
//           <div style={{ marginBottom: "2rem" }}>
//             <p
//               style={{
//                 fontSize: 22,
//                 fontWeight: 600,
//                 color: "#d1baba",
//                 marginBottom: 4,
//               }}
//             >
//               Upload PDF
//             </p>
//             <p style={{ fontSize: 14, color: "#888" }}>
//               Select or drag a PDF file to upload to Azure Blob Storage
//             </p>
//           </div>

//           {/* Drop zone */}
//           <div
//             onClick={() => !uploading && inputRef.current?.click()}
//             onDrop={handleDrop}
//             onDragOver={(e) => {
//               e.preventDefault();
//               setDragOver(true);
//             }}
//             onDragLeave={() => setDragOver(false)}
//             style={{
//               border: `2px dashed ${dragOver ? "#c0a060" : file ? "#b5c9a0" : "#d8d5cc"}`,
//               borderRadius: 14,
//               padding: "2rem 1.5rem",
//               textAlign: "center",
//               cursor: uploading ? "not-allowed" : "pointer",
//               background: dragOver ? "#ffbb33" : file ? "#f7fbf2" : "#fafaf8",
//               transition: "all 0.2s",
//               marginBottom: "1.25rem",
//             }}
//           >
//             <input
//               ref={inputRef}
//               type="file"
//               accept="application/pdf"
//               style={{ display: "none" }}
//               onChange={(e) => handleFile(e.target.files[0])}
//             />
//             {file ? (
//               <div>
//                 <p style={{ fontSize: 28, marginBottom: 8 }}>📄</p>
//                 <p
//                   style={{
//                     fontSize: 14,
//                     fontWeight: 500,
//                     color: "#2d5a1b",
//                     marginBottom: 4,
//                   }}
//                 >
//                   {file.name}
//                 </p>
//                 <p style={{ fontSize: 12, color: "#888" }}>
//                   {(file.size / 1024).toFixed(1)} KB
//                 </p>
//               </div>
//             ) : (
//               <div>
//                 <p style={{ fontSize: 28, marginBottom: 8 }}>☁️</p>
//                 <p
//                   style={{
//                     fontSize: 14,
//                     fontWeight: 500,
//                     color: "#555",
//                     marginBottom: 4,
//                   }}
//                 >
//                   Drop your PDF here
//                 </p>
//                 <p style={{ fontSize: 12, color: "#aaa" }}>
//                   or click to browse
//                 </p>
//               </div>
//             )}
//           </div>

//           {/* Status message */}
//           {status && (
//             <div
//               style={{
//                 padding: "10px 14px",
//                 borderRadius: 10,
//                 fontSize: 13,
//                 fontWeight: 500,
//                 marginBottom: "1.25rem",
//                 background: status.type === "success" ? "#f0faf0" : "#fff5f5",
//                 color: status.type === "success" ? "#2d6e2d" : "#c0392b",
//                 border: `1px solid ${status.type === "success" ? "#b8e6b8" : "#f5c6c6"}`,
//                 animation: "fadeUp 0.2s ease",
//               }}
//             >
//               {status.type === "success" ? "✓ " : "✕ "}
//               {status.message}
//             </div>
//           )}

//           {/* Upload button */}
//           <button
//             onClick={handleUpload}
//             disabled={!file || uploading}
//             style={{
//               width: "100%",
//               padding: "13px",
//               borderRadius: 12,
//               border: "none",
//               background: !file || uploading ? "#e0ddd6" : "#1a1a1a",
//               color: !file || uploading ? "#aaa" : "#fff",
//               fontSize: 15,
//               fontWeight: 600,
//               cursor: !file || uploading ? "not-allowed" : "pointer",
//               fontFamily: "'Instrument Sans', sans-serif",
//               transition: "background 0.2s",
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "center",
//               gap: 10,
//             }}
//           >
//             {uploading ? (
//               <>
//                 <div
//                   style={{
//                     width: 16,
//                     height: 16,
//                     borderRadius: "50%",
//                     border: "2px solid #888",
//                     borderTopColor: "#fff",
//                     animation: "spin 0.7s linear infinite",
//                   }}
//                 />
//                 Uploading...
//               </>
//             ) : (
//               "Upload PDF"
//             )}
//           </button>

//           {/* Change file link */}
//           {file && !uploading && (
//             <p
//               onClick={() => {
//                 setFile(null);
//                 setStatus(null);
//                 if (inputRef.current) inputRef.current.value = "";
//               }}
//               style={{
//                 textAlign: "center",
//                 fontSize: 13,
//                 color: "#aaa",
//                 marginTop: "1rem",
//                 cursor: "pointer",
//               }}
//             >
//               Choose a different file
//             </p>
//           )}
//         </div>
//       </div>
//     </>
//   );
// }

// import { useState, useRef, useEffect } from "react";

// const API_BASE = "http://localhost:5019/api";
// const CONTAINER_NAME = "pdf-uploads";

// function ParticleCanvas() {
//   const canvasRef = useRef();
//   useEffect(() => {
//     const canvas = canvasRef.current;
//     const ctx = canvas.getContext("2d");
//     let animId;
//     const resize = () => {
//       canvas.width = window.innerWidth;
//       canvas.height = window.innerHeight;
//     };
//     resize();
//     window.addEventListener("resize", resize);

//     const particles = Array.from({ length: 55 }, () => ({
//       x: Math.random() * window.innerWidth,
//       y: Math.random() * window.innerHeight,
//       r: Math.random() * 1.8 + 0.4,
//       dx: (Math.random() - 0.5) * 0.35,
//       dy: (Math.random() - 0.5) * 0.35,
//       opacity: Math.random() * 0.5 + 0.15,
//     }));

//     const draw = () => {
//       ctx.clearRect(0, 0, canvas.width, canvas.height);
//       particles.forEach((p) => {
//         p.x += p.dx;
//         p.y += p.dy;
//         if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
//         if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
//         ctx.beginPath();
//         ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
//         ctx.fillStyle = `rgba(224, 172, 16, ${p.opacity})`;
//         ctx.fill();
//       });
//       // Draw faint connecting lines
//       for (let i = 0; i < particles.length; i++) {
//         for (let j = i + 1; j < particles.length; j++) {
//           const dist = Math.hypot(
//             particles[i].x - particles[j].x,
//             particles[i].y - particles[j].y,
//           );
//           if (dist < 110) {
//             ctx.beginPath();
//             ctx.strokeStyle = `rgba(224, 172, 16, ${0.08 * (1 - dist / 110)})`;
//             ctx.lineWidth = 0.6;
//             ctx.moveTo(particles[i].x, particles[i].y);
//             ctx.lineTo(particles[j].x, particles[j].y);
//             ctx.stroke();
//           }
//         }
//       }
//       animId = requestAnimationFrame(draw);
//     };
//     draw();
//     return () => {
//       cancelAnimationFrame(animId);
//       window.removeEventListener("resize", resize);
//     };
//   }, []);
//   return (
//     <canvas
//       ref={canvasRef}
//       style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}
//     />
//   );
// }

// export default function App() {
//   const [file, setFile] = useState(null);
//   const [uploading, setUploading] = useState(false);
//   const [status, setStatus] = useState(null);
//   const [dragOver, setDragOver] = useState(false);
//   const [glowPulse, setGlowPulse] = useState(false);
//   const inputRef = useRef();

//   const handleFile = (selected) => {
//     setStatus(null);
//     if (!selected) return;
//     if (
//       !selected.name.toLowerCase().endsWith(".pdf") ||
//       selected.type !== "application/pdf"
//     ) {
//       setStatus({ type: "error", message: "Only PDF files are allowed." });
//       return;
//     }
//     setFile(selected);
//     setGlowPulse(true);
//     setTimeout(() => setGlowPulse(false), 800);
//   };

//   const handleUpload = async () => {
//     if (!file) return;
//     setUploading(true);
//     setStatus(null);
//     try {
//       const formData = new FormData();
//       formData.append("file", file);
//       const res = await fetch(`${API_BASE}/blobapi/${CONTAINER_NAME}`, {
//         method: "POST",
//         body: formData,
//       });
//       const data = await res.json();
//       if (res.ok) {
//         setStatus({
//           type: "success",
//           message: data.message || "File uploaded successfully!",
//         });
//         setFile(null);
//         if (inputRef.current) inputRef.current.value = "";
//       } else {
//         setStatus({ type: "error", message: data.message || "Upload failed." });
//       }
//     } catch {
//       setStatus({ type: "error", message: "Could not connect to server." });
//     } finally {
//       setUploading(false);
//     }
//   };

//   const handleDrop = (e) => {
//     e.preventDefault();
//     setDragOver(false);
//     handleFile(e.dataTransfer.files[0]);
//   };

//   return (
//     <>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
//         *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

//         body {
//           font-family: 'DM Sans', sans-serif;
//           background: #0b1f2a;
//           min-height: 100vh;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           overflow: hidden;
//         }

//         /* Radial background glow */
//         body::before {
//           content: '';
//           position: fixed;
//           inset: 0;
//           background:
//             radial-gradient(ellipse 60% 50% at 20% 30%, rgba(29, 87, 97, 0.45) 0%, transparent 70%),
//             radial-gradient(ellipse 50% 60% at 80% 70%, rgba(10, 59, 45, 0.5) 0%, transparent 70%),
//             radial-gradient(ellipse 40% 40% at 50% 50%, rgba(224, 172, 16, 0.04) 0%, transparent 70%);
//           pointer-events: none;
//           z-index: 0;
//         }

//         @keyframes spin { to { transform: rotate(360deg); } }

//         @keyframes fadeUp {
//           from { opacity: 0; transform: translateY(24px); }
//           to   { opacity: 1; transform: translateY(0); }
//         }

//         @keyframes fadeUpDelay {
//           0%, 30% { opacity: 0; transform: translateY(16px); }
//           100%    { opacity: 1; transform: translateY(0); }
//         }

//         @keyframes shimmer {
//           0%   { background-position: -400px 0; }
//           100% { background-position: 400px 0; }
//         }

//         @keyframes borderGlow {
//           0%, 100% { box-shadow: 0 0 16px rgba(224,172,16,0.25), 0 0 40px rgba(224,172,16,0.08), inset 0 1px 0 rgba(255,255,255,0.05); }
//           50%       { box-shadow: 0 0 32px rgba(224,172,16,0.45), 0 0 70px rgba(224,172,16,0.15), inset 0 1px 0 rgba(255,255,255,0.05); }
//         }

//         @keyframes pulse {
//           0%   { box-shadow: 0 0 0 0 rgba(224,172,16,0.5); }
//           70%  { box-shadow: 0 0 0 14px rgba(224,172,16,0); }
//           100% { box-shadow: 0 0 0 0 rgba(224,172,16,0); }
//         }

//         @keyframes float {
//           0%, 100% { transform: translateY(0px); }
//           50%       { transform: translateY(-6px); }
//         }

//         @keyframes badgePop {
//           0%   { transform: scale(0.8); opacity: 0; }
//           70%  { transform: scale(1.05); }
//           100% { transform: scale(1); opacity: 1; }
//         }

//         .upload-card {
//           animation: fadeUp 0.5s cubic-bezier(0.22, 1, 0.36, 1) both, borderGlow 3s ease-in-out infinite;
//           border: 1px solid rgba(224,172,16,0.5);
//           border-radius: 24px;
//           background: linear-gradient(145deg, rgba(10,42,32,0.97) 0%, rgba(8,30,22,0.99) 100%);
//           backdrop-filter: blur(20px);
//           -webkit-backdrop-filter: blur(20px);
//           box-shadow: 0 24px 80px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.04) inset;
//           position: relative;
//           overflow: hidden;
//         }

//         /* Top shimmer line */
//         .upload-card::before {
//           content: '';
//           position: absolute;
//           top: 0; left: 0; right: 0;
//           height: 1px;
//           background: linear-gradient(90deg, transparent, rgba(224,172,16,0.8), transparent);
//           animation: shimmer 3s ease-in-out infinite;
//           background-size: 400px 1px;
//         }

//         /* Inner subtle glow */
//         .upload-card::after {
//           content: '';
//           position: absolute;
//           top: -60px; left: 50%;
//           transform: translateX(-50%);
//           width: 200px; height: 120px;
//           background: radial-gradient(ellipse, rgba(224,172,16,0.08) 0%, transparent 70%);
//           pointer-events: none;
//         }

//         .heading-wrap {
//           animation: fadeUp 0.5s 0.05s cubic-bezier(0.22,1,0.36,1) both;
//         }

//         .para-wrap {
//           animation: fadeUpDelay 0.7s 0.1s cubic-bezier(0.22,1,0.36,1) both;
//         }

//         .upload-btn {
//           position: relative;
//           overflow: hidden;
//           transition: transform 0.15s, box-shadow 0.2s, background 0.2s;
//         }
//         .upload-btn:not(:disabled):hover {
//           transform: translateY(-2px);
//           box-shadow: 0 8px 28px rgba(224,172,16,0.3);
//           background: #2a2a2a !important;
//         }
//         .upload-btn:not(:disabled):active {
//           transform: translateY(0px);
//         }
//         .upload-btn::after {
//           content: '';
//           position: absolute;
//           top: -50%; left: -60%;
//           width: 40%; height: 200%;
//           background: linear-gradient(105deg, transparent, rgba(255,255,255,0.12), transparent);
//           transform: skewX(-20deg);
//           transition: left 0.5s;
//         }
//         .upload-btn:not(:disabled):hover::after {
//           left: 130%;
//         }

//         .dropzone {
//           transition: all 0.25s cubic-bezier(0.22,1,0.36,1);
//           position: relative;
//           overflow: hidden;
//         }
//         .dropzone:hover {
//           border-color: #c0a060 !important;
//           background: #f0f7ee !important;
//           transform: scale(1.01);
//         }

//         .status-msg {
//           animation: fadeUp 0.25s cubic-bezier(0.22,1,0.36,1);
//         }

//         .icon-float {
//           display: inline-block;
//           animation: float 3s ease-in-out infinite;
//         }

//         .badge {
//           animation: badgePop 0.4s cubic-bezier(0.22,1,0.36,1) both;
//         }

//         .glow-pulse {
//           animation: pulse 0.8s ease-out;
//         }

//         .divider {
//           height: 1px;
//           background: linear-gradient(90deg, transparent, rgba(224,172,16,0.2), transparent);
//           margin: 1.5rem 0;
//         }
//       `}</style>

//       {/* Animated particle background */}
//       <ParticleCanvas />

//       <div
//         style={{
//           width: "100%",
//           maxWidth: 480,
//           padding: "0 1rem",
//           position: "relative",
//           zIndex: 1,
//         }}
//       >
//         {/* Heading */}
//         <div
//           className="heading-wrap"
//           style={{ textAlign: "center", marginBottom: "2rem" }}
//         >
//           {/* Badge */}
//           <div
//             className="badge"
//             style={{
//               display: "inline-flex",
//               alignItems: "center",
//               gap: 6,
//               background: "rgba(224,172,16,0.1)",
//               border: "1px solid rgba(224,172,16,0.3)",
//               borderRadius: 999,
//               padding: "4px 14px",
//               marginBottom: "1rem",
//             }}
//           >
//             <span
//               style={{
//                 width: 7,
//                 height: 7,
//                 borderRadius: "50%",
//                 background: "#e0ac10",
//                 display: "inline-block",
//                 boxShadow: "0 0 6px #e0ac10",
//               }}
//             />
//             <span
//               style={{
//                 fontSize: 12,
//                 color: "#e0ac10",
//                 fontFamily: "'Syne', sans-serif",
//                 fontWeight: 600,
//                 letterSpacing: 1,
//               }}
//             >
//               AZURE BLOB STORAGE
//             </span>
//           </div>

//           <h1
//             style={{
//               fontFamily: "'Syne', sans-serif",
//               fontSize: 38,
//               fontWeight: 800,
//               color: "#fff",
//               lineHeight: 1.15,
//               marginBottom: "0.85rem",
//               letterSpacing: "-1px",
//               textShadow: "0 0 40px rgba(224,172,16,0.2)",
//             }}
//           >
//             PDF Document <span style={{ color: "#e0ac10" }}>Portal</span>
//           </h1>

//           <p
//             className="para-wrap"
//             style={{
//               fontSize: 15,
//               color: "rgba(168, 213, 194, 0.75)",
//               lineHeight: 1.7,
//               maxWidth: 360,
//               margin: "0 auto",
//               fontWeight: 300,
//             }}
//           >
//             Securely upload and store your PDF documents to the cloud. Fast,
//             reliable, and encrypted at rest.
//           </p>
//         </div>

//         {/* Card */}
//         <div
//           className={`upload-card ${glowPulse ? "glow-pulse" : ""}`}
//           style={{ padding: "2.25rem 2rem" }}
//         >
//           {/* Card header */}
//           <div style={{ marginBottom: "1.5rem" }}>
//             <p
//               style={{
//                 fontFamily: "'Syne', sans-serif",
//                 fontSize: 20,
//                 fontWeight: 700,
//                 color: "#e8dfc8",
//                 marginBottom: 4,
//               }}
//             >
//               Upload a File
//             </p>
//             <p style={{ fontSize: 13, color: "rgba(136,136,136,0.85)" }}>
//               Only PDF format is accepted · Max size 50 MB
//             </p>
//           </div>

//           <div className="divider" />

//           {/* Drop zone */}
//           <div
//             className="dropzone"
//             onClick={() => !uploading && inputRef.current?.click()}
//             onDrop={handleDrop}
//             onDragOver={(e) => {
//               e.preventDefault();
//               setDragOver(true);
//             }}
//             onDragLeave={() => setDragOver(false)}
//             style={{
//               border: `2px dashed ${dragOver ? "#e0ac10" : file ? "#7ab87a" : "rgba(216,213,204,0.35)"}`,
//               borderRadius: 16,
//               padding: "2.25rem 1.5rem",
//               textAlign: "center",
//               cursor: uploading ? "not-allowed" : "pointer",
//               background: dragOver
//                 ? "rgba(224,172,16,0.07)"
//                 : file
//                   ? "rgba(122,184,122,0.06)"
//                   : "rgba(255,255,255,0.02)",
//               marginBottom: "1.25rem",
//             }}
//           >
//             <input
//               ref={inputRef}
//               type="file"
//               accept="application/pdf"
//               style={{ display: "none" }}
//               onChange={(e) => handleFile(e.target.files[0])}
//             />

//             {file ? (
//               <div>
//                 <p
//                   className="icon-float"
//                   style={{ fontSize: 34, marginBottom: 10 }}
//                 >
//                   📄
//                 </p>
//                 <p
//                   style={{
//                     fontSize: 14,
//                     fontWeight: 600,
//                     color: "#a0e0a0",
//                     marginBottom: 4,
//                   }}
//                 >
//                   {file.name}
//                 </p>
//                 <p style={{ fontSize: 12, color: "#666" }}>
//                   {(file.size / 1024).toFixed(1)} KB · Ready to upload
//                 </p>
//               </div>
//             ) : (
//               <div>
//                 <p
//                   className="icon-float"
//                   style={{ fontSize: 34, marginBottom: 10 }}
//                 >
//                   ☁️
//                 </p>
//                 <p
//                   style={{
//                     fontSize: 14,
//                     fontWeight: 500,
//                     color: "rgba(200,200,200,0.7)",
//                     marginBottom: 4,
//                   }}
//                 >
//                   Drop your PDF here
//                 </p>
//                 <p style={{ fontSize: 12, color: "#555" }}>
//                   or click to browse files
//                 </p>
//               </div>
//             )}
//           </div>

//           {/* Status */}
//           {status && (
//             <div
//               className="status-msg"
//               style={{
//                 padding: "10px 14px",
//                 borderRadius: 10,
//                 fontSize: 13,
//                 fontWeight: 500,
//                 marginBottom: "1.25rem",
//                 background:
//                   status.type === "success"
//                     ? "rgba(45,110,45,0.15)"
//                     : "rgba(192,57,43,0.12)",
//                 color: status.type === "success" ? "#6ddb6d" : "#e87070",
//                 border: `1px solid ${status.type === "success" ? "rgba(109,219,109,0.25)" : "rgba(232,112,112,0.25)"}`,
//               }}
//             >
//               {status.type === "success" ? "✓ " : "✕ "}
//               {status.message}
//             </div>
//           )}

//           {/* Button */}
//           <button
//             className="upload-btn"
//             onClick={handleUpload}
//             disabled={!file || uploading}
//             style={{
//               width: "100%",
//               padding: "14px",
//               borderRadius: 14,
//               border: "none",
//               background:
//                 !file || uploading
//                   ? "rgba(255,255,255,0.06)"
//                   : "linear-gradient(135deg, #e0ac10 0%, #c8920a 100%)",
//               color: !file || uploading ? "rgba(150,150,150,0.5)" : "#0b1f2a",
//               fontSize: 15,
//               fontWeight: 700,
//               cursor: !file || uploading ? "not-allowed" : "pointer",
//               fontFamily: "'Syne', sans-serif",
//               letterSpacing: 0.3,
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "center",
//               gap: 10,
//               boxShadow:
//                 file && !uploading
//                   ? "0 4px 20px rgba(224,172,16,0.25)"
//                   : "none",
//             }}
//           >
//             {uploading ? (
//               <>
//                 <div
//                   style={{
//                     width: 16,
//                     height: 16,
//                     borderRadius: "50%",
//                     border: "2px solid rgba(150,150,150,0.3)",
//                     borderTopColor: "#aaa",
//                     animation: "spin 0.7s linear infinite",
//                   }}
//                 />
//                 Uploading...
//               </>
//             ) : (
//               "Upload PDF →"
//             )}
//           </button>

//           {file && !uploading && (
//             <p
//               onClick={() => {
//                 setFile(null);
//                 setStatus(null);
//                 if (inputRef.current) inputRef.current.value = "";
//               }}
//               style={{
//                 textAlign: "center",
//                 fontSize: 12,
//                 color: "rgba(150,150,150,0.5)",
//                 marginTop: "1rem",
//                 cursor: "pointer",
//                 transition: "color 0.2s",
//               }}
//               onMouseEnter={(e) => (e.target.style.color = "#aaa")}
//               onMouseLeave={(e) =>
//                 (e.target.style.color = "rgba(150,150,150,0.5)")
//               }
//             >
//               Choose a different file
//             </p>
//           )}
//         </div>

//         {/* Footer note */}
//         <p
//           style={{
//             textAlign: "center",
//             fontSize: 11.5,
//             color: "rgba(100,120,110,0.6)",
//             marginTop: "1.5rem",
//             letterSpacing: 0.3,
//           }}
//         >
//           🔒 Encrypted in transit · Stored securely on Azure
//         </p>
//       </div>
//     </>
//   );
// }

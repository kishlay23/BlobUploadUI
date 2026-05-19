import { useState, useRef } from "react";
import { API_BASE, CONTAINER_NAME } from "../constants/config";

export default function useFileUpload() {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [status, setStatus] = useState(null);
  const [glowPulse, setGlowPulse] = useState(false);
  const inputRef = useRef();

  const handleFile = (selected) => {
    setStatus(null);
    if (!selected) return;
    if (
      !selected.name.toLowerCase().endsWith(".pdf") ||
      selected.type !== "application/pdf"
    ) {
      setStatus({ type: "error", message: "Only PDF files are allowed." });
      return;
    }
    setFile(selected);
    setGlowPulse(true);
    setTimeout(() => setGlowPulse(false), 800);
  };

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);
    setStatus(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch(`${API_BASE}/blobapi/${CONTAINER_NAME}`, {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (res.ok) {
        setStatus({
          type: "success",
          message: data.message || "File uploaded successfully!",
        });
        setFile(null);
        if (inputRef.current) inputRef.current.value = "";
      } else {
        setStatus({ type: "error", message: data.message || "Upload failed." });
      }
    } catch {
      setStatus({ type: "error", message: "Could not connect to server." });
    } finally {
      setUploading(false);
    }
  };

  const clearFile = () => {
    setFile(null);
    setStatus(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  return {
    file,
    uploading,
    status,
    glowPulse,
    inputRef,
    handleFile,
    handleUpload,
    clearFile,
  };
}

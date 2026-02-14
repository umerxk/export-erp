import { useRef, useState } from "react";
import { getApiBaseUrl, getAuthToken } from "../lib/api";

export default function FileUploadField({
  label = "Upload File",
  accept = "image/*",
  endpoint = "/api/company-certifications/upload",
  fieldName = "file",
  buttonText = "Upload",
  value = "",
  onUploaded,
  onError,
}) {
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [localError, setLocalError] = useState("");

  async function handleSelectFile(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setLocalError("");
    try {
      const formData = new FormData();
      formData.append(fieldName, file);

      const response = await fetch(`${getApiBaseUrl()}${endpoint}`, {
        method: "POST",
        headers: {
          ...(getAuthToken() ? { Authorization: `Bearer ${getAuthToken()}` } : {}),
        },
        body: formData,
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data.error || data.details || "File upload failed");
      }

      onUploaded?.(data.scanned_image_path || data.path || "");
    } catch (error) {
      const message = error.message || "File upload failed";
      setLocalError(message);
      onError?.(message);
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  }

  return (
    <div className="space-y-2">
      <label className="label">{label}</label>
      <input ref={inputRef} type="file" accept={accept} className="hidden" onChange={handleSelectFile} />
      <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-700 bg-slate-950 p-2">
        <button type="button" className="btn-primary" onClick={() => inputRef.current?.click()} disabled={uploading}>
          {uploading ? "Uploading..." : buttonText}
        </button>
        <p className="text-xs text-slate-400">
          {value ? "Image uploaded" : "No image selected"}
        </p>
      </div>
      {localError && <p className="text-xs text-red-300">{localError}</p>}
    </div>
  );
}

"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  confirmUploadsComplete,
  deleteUploadedFile,
  generateWatermarkedPreviews,
  requestUploadUrls,
  type ConfirmedUpload,
  type UploadFileRequest,
} from "@/app/admin/bookings/[id]/actions";
import type { UploadSlot } from "@/lib/storage/keys";

/** Keys are never guarded (not server-only), so this stays a plain inline helper. */
function filenameFromKey(key: string): string {
  return key.split("/").pop() ?? key;
}

function FileRow({
  filename,
  isDeleting,
  onDelete,
}: {
  filename: string;
  isDeleting: boolean;
  onDelete: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3 py-1 text-sm">
      <span className="truncate text-fg-muted">{filename}</span>
      <button
        type="button"
        onClick={onDelete}
        disabled={isDeleting}
        className="shrink-0 text-xs font-medium text-fg-faint hover:text-fg disabled:opacity-40"
      >
        {isDeleting ? "Deleting…" : "Delete"}
      </button>
    </div>
  );
}

function uploadFileWithProgress(
  url: string,
  file: File,
  onProgress: (percent: number) => void
): Promise<void> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("PUT", url);
    xhr.setRequestHeader("Content-Type", file.type);
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) onProgress(Math.round((e.loaded / e.total) * 100));
    };
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) resolve();
      else reject(new Error(`Upload failed with status ${xhr.status}`));
    };
    xhr.onerror = () => reject(new Error("Network error during upload"));
    xhr.send(file);
  });
}

export default function BookingUploadForm({
  bookingId,
  originalPhotoKeys,
  previewVideoKey,
  masterVideoKeys,
  hasGeneratedPreviews,
}: {
  bookingId: number;
  originalPhotoKeys: string[];
  previewVideoKey: string | null;
  masterVideoKeys: string[];
  hasGeneratedPreviews: boolean;
}) {
  const router = useRouter();
  const photoInputRef = useRef<HTMLInputElement>(null);
  const previewVideoInputRef = useRef<HTMLInputElement>(null);
  const masterVideoInputRef = useRef<HTMLInputElement>(null);

  const existingPhotoCount = originalPhotoKeys.length;

  const [isUploading, setIsUploading] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [deletingKey, setDeletingKey] = useState<string | null>(null);
  const [progress, setProgress] = useState<Record<string, number>>({});
  const [error, setError] = useState<string | null>(null);
  const [uploadMessage, setUploadMessage] = useState<string | null>(null);

  async function handleDelete(slot: UploadSlot, key: string) {
    if (!window.confirm(`Delete ${filenameFromKey(key)}? This can't be undone.`)) return;
    setError(null);
    setUploadMessage(null);
    setDeletingKey(key);
    try {
      const { error: deleteError } = await deleteUploadedFile(bookingId, slot, key);
      if (deleteError) {
        setError(deleteError);
        return;
      }
      setUploadMessage(`Deleted ${filenameFromKey(key)}.`);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed.");
    } finally {
      setDeletingKey(null);
    }
  }

  async function handleUpload() {
    setError(null);
    setUploadMessage(null);

    const photoFiles = Array.from(photoInputRef.current?.files ?? []);
    const previewVideoFile = previewVideoInputRef.current?.files?.[0] ?? null;
    const masterVideoFiles = Array.from(masterVideoInputRef.current?.files ?? []);

    const selected: { slot: UploadSlot; file: File }[] = [
      ...photoFiles.map((file) => ({ slot: "original-photo" as UploadSlot, file })),
      ...(previewVideoFile ? [{ slot: "preview-video" as UploadSlot, file: previewVideoFile }] : []),
      ...masterVideoFiles.map((file) => ({ slot: "master-video" as UploadSlot, file })),
    ];

    if (selected.length === 0) {
      setError("Choose at least one file to upload.");
      return;
    }

    setIsUploading(true);
    try {
      const fileRequests: UploadFileRequest[] = selected.map(({ slot, file }) => ({
        slot,
        filename: file.name,
        contentType: file.type,
        sizeBytes: file.size,
      }));

      const { uploads, error: requestError } = await requestUploadUrls(bookingId, fileRequests);
      if (requestError || !uploads) {
        setError(requestError ?? "Could not prepare uploads.");
        return;
      }

      await Promise.all(
        uploads.map((upload, i) =>
          uploadFileWithProgress(upload.uploadUrl, selected[i].file, (percent) =>
            setProgress((prev) => ({ ...prev, [selected[i].file.name]: percent }))
          )
        )
      );

      const confirmed: ConfirmedUpload[] = uploads.map((u) => ({ slot: u.slot, key: u.key }));
      const { error: confirmError } = await confirmUploadsComplete(bookingId, confirmed);
      if (confirmError) {
        setError(confirmError);
        return;
      }

      setUploadMessage(`Uploaded ${selected.length} file${selected.length === 1 ? "" : "s"} successfully.`);
      if (photoInputRef.current) photoInputRef.current.value = "";
      if (previewVideoInputRef.current) previewVideoInputRef.current.value = "";
      if (masterVideoInputRef.current) masterVideoInputRef.current.value = "";
      setProgress({});
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setIsUploading(false);
    }
  }

  async function handleGeneratePreviews() {
    setError(null);
    setUploadMessage(null);
    setIsGenerating(true);
    try {
      const { error: genError } = await generateWatermarkedPreviews(bookingId);
      if (genError) {
        setError(genError);
        return;
      }
      setUploadMessage("Preview sent. The client can see it on their booking page now.");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Preview generation failed.");
    } finally {
      setIsGenerating(false);
    }
  }

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-border p-6">
        <p className="text-sm text-fg-muted">
          {existingPhotoCount} photo{existingPhotoCount === 1 ? "" : "s"} uploaded so far · preview
          video {previewVideoKey ? "✓" : "not uploaded"} · {masterVideoKeys.length} master video
          {masterVideoKeys.length === 1 ? "" : "s"} uploaded
        </p>

        {(originalPhotoKeys.length > 0 || previewVideoKey || masterVideoKeys.length > 0) && (
          <div className="mt-4 max-h-64 space-y-1.5 overflow-y-auto rounded-lg border border-border p-3">
            {originalPhotoKeys.map((key) => (
              <FileRow
                key={key}
                filename={filenameFromKey(key)}
                isDeleting={deletingKey === key}
                onDelete={() => handleDelete("original-photo", key)}
              />
            ))}
            {previewVideoKey && (
              <FileRow
                filename={filenameFromKey(previewVideoKey)}
                isDeleting={deletingKey === previewVideoKey}
                onDelete={() => handleDelete("preview-video", previewVideoKey)}
              />
            )}
            {masterVideoKeys.map((key) => (
              <FileRow
                key={key}
                filename={filenameFromKey(key)}
                isDeleting={deletingKey === key}
                onDelete={() => handleDelete("master-video", key)}
              />
            ))}
          </div>
        )}

        <div className="mt-6 space-y-5">
          <label className="block">
            <span className="text-sm font-medium text-fg-muted">Edited full-quality photos</span>
            <input
              ref={photoInputRef}
              type="file"
              accept="image/*"
              multiple
              className="mt-2 w-full rounded-lg border border-border bg-transparent px-4 py-3 text-sm text-fg outline-none file:mr-4 file:rounded-full file:border-0 file:bg-fg file:px-4 file:py-2 file:text-xs file:font-semibold file:text-bg"
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-fg-muted">
              Preview video (needed for video-only jobs; use your own watermarked or smaller export)
            </span>
            <input
              ref={previewVideoInputRef}
              type="file"
              accept="video/*"
              className="mt-2 w-full rounded-lg border border-border bg-transparent px-4 py-3 text-sm text-fg outline-none file:mr-4 file:rounded-full file:border-0 file:bg-fg file:px-4 file:py-2 file:text-xs file:font-semibold file:text-bg"
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-fg-muted">
              Full-quality master video(s) (optional — select multiple if you have several)
            </span>
            <input
              ref={masterVideoInputRef}
              type="file"
              accept="video/*"
              multiple
              className="mt-2 w-full rounded-lg border border-border bg-transparent px-4 py-3 text-sm text-fg outline-none file:mr-4 file:rounded-full file:border-0 file:bg-fg file:px-4 file:py-2 file:text-xs file:font-semibold file:text-bg"
            />
          </label>

          {Object.entries(progress).length > 0 && (
            <div className="space-y-2">
              {Object.entries(progress).map(([filename, percent]) => (
                <div key={filename} className="text-xs text-fg-faint">
                  {filename}: {percent}%
                </div>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={handleUpload}
            disabled={isUploading}
            className="rounded-full bg-fg px-6 py-3 text-sm font-semibold text-bg transition-opacity hover:opacity-85 disabled:opacity-40"
          >
            {isUploading ? "Uploading…" : "Upload Files"}
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-border p-6">
        <p className="text-sm text-fg-muted">
          {hasGeneratedPreviews
            ? "The client can already see their preview. Press this again after replacing a photo or the preview video."
            : "Upload photos, a preview video, or both, then send the preview. Photos get your watermark. The preview video is shown as you uploaded it, so use a watermarked or smaller version."}
        </p>
        <button
          type="button"
          onClick={handleGeneratePreviews}
          disabled={isGenerating || (existingPhotoCount === 0 && !previewVideoKey)}
          className="mt-4 rounded-full border border-border px-6 py-3 text-sm font-semibold text-fg transition-colors hover:border-fg disabled:opacity-40"
        >
          {isGenerating ? "Sending…" : hasGeneratedPreviews ? "Update Preview" : "Send Preview to Client"}
        </button>
      </div>

      {error && <p className="text-sm text-fg">{error}</p>}
      {uploadMessage && <p className="text-sm text-fg-muted">{uploadMessage}</p>}
    </div>
  );
}

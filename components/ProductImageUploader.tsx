"use client";

import React, { useState, useRef } from "react";

interface Props {
  sku: string;
  images: string[];
  onChange: (nextImages: string[]) => void;
}

const MAX_IMAGES = 8;
const TARGET_SIZE = 510;

async function processToWhiteSquare510(blob: Blob): Promise<Blob> {
  const img = await createImageBitmap(blob);
  const canvas = document.createElement("canvas");
  canvas.width = TARGET_SIZE;
  canvas.height = TARGET_SIZE;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, TARGET_SIZE, TARGET_SIZE);

  const maxInner = TARGET_SIZE - 40;
  const scale = Math.min(maxInner / img.width, maxInner / img.height);
  const drawW = img.width * scale;
  const drawH = img.height * scale;
  const offsetX = (TARGET_SIZE - drawW) / 2;
  const offsetY = (TARGET_SIZE - drawH) / 2;

  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (result) => {
        if (result) resolve(result);
        else reject(new Error("Không thể xuất ảnh WebP 510x510"));
      },
      "image/webp",
      0.92
    );
  });
}

export function ProductImageUploader({ sku, images, onChange }: Props) {
  const [processing, setProcessing] = useState(false);
  const [statusText, setStatusText] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFiles = async (fileList: File[]) => {
    if (!fileList.length) return;
    const remaining = MAX_IMAGES - images.length;
    if (remaining <= 0) {
      alert(`Mỗi sản phẩm tối đa ${MAX_IMAGES} ảnh.`);
      return;
    }

    const targets = fileList.slice(0, remaining);
    setProcessing(true);
    const uploadedUrls: string[] = [];

    try {
      for (let i = 0; i < targets.length; i++) {
        const file = targets[i];
        let processedBlob: Blob = file;

        // Bước 1: Thử xóa nền AI (dynamic import + Object URL để tránh lỗi e.replace)
        try {
          setStatusText(`(${i + 1}/${targets.length}) Đang xóa nền AI...`);
          const { removeBackground } = await import("@imgly/background-removal");
          const objectUrl = URL.createObjectURL(file);
          try {
            processedBlob = await removeBackground(objectUrl);
          } finally {
            URL.revokeObjectURL(objectUrl);
          }
        } catch (bgErr) {
          console.warn("Bỏ qua xóa nền AI, dùng ảnh gốc:", bgErr);
          setStatusText(`(${i + 1}/${targets.length}) Giữ ảnh gốc, đang căn khung 510×510px...`);
        }

        // Bước 2: Đóng khung nền trắng 510x510px & nén WebP
        setStatusText(`(${i + 1}/${targets.length}) Đang thiết kế khung trắng 510×510px...`);
        const webp510 = await processToWhiteSquare510(processedBlob);

        // Bước 3: Đẩy lên Cloudflare R2
        setStatusText(`(${i + 1}/${targets.length}) Đang đẩy lên Cloudflare R2...`);
        const formData = new FormData();
        formData.append("file", webp510, `${sku || "sp"}-${Date.now()}.webp`);
        formData.append("sku", sku || "sp");

        const res = await fetch("/api/upload", { method: "POST", body: formData });
        const data = await res.json();
        if (!res.ok || !data.url) throw new Error(data.error || "Upload R2 thất bại");

        uploadedUrls.push(data.url);
      }

      onChange([...images, ...uploadedUrls].slice(0, MAX_IMAGES));
      setStatusText("");
    } catch (err) {
      alert("Lỗi xử lý ảnh: " + String(err));
      setStatusText("");
    } finally {
      setProcessing(false);
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLDivElement>) => {
    const items = Array.from(e.clipboardData.items);
    const imageFiles = items
      .filter((item) => item.type.startsWith("image/"))
      .map((item) => item.getAsFile())
      .filter((f): f is File => f !== null);

    if (imageFiles.length > 0) {
      e.preventDefault();
      handleFiles(imageFiles);
    }
  };

  const removeAt = (idx: number) => {
    onChange(images.filter((_, i) => i !== idx));
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <label className="font-semibold text-xs text-slate-700">
          Bộ ảnh sản phẩm ({images.length}/{MAX_IMAGES}) — Tự xóa nền & chuẩn 510×510px
        </label>
        <button
          type="button"
          disabled={processing || images.length >= MAX_IMAGES}
          onClick={() => fileInputRef.current?.click()}
          className="text-xs font-bold text-sky-600 hover:underline disabled:opacity-50"
        >
          + Chọn ảnh từ máy
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={(e) => {
            if (e.target.files) handleFiles(Array.from(e.target.files));
            e.target.value = "";
          }}
        />
      </div>

      <div
        tabIndex={0}
        onPaste={handlePaste}
        className="border-2 border-dashed border-sky-300 bg-sky-50/50 rounded-xl p-4 text-center text-xs text-slate-600 focus:outline-none focus:border-sky-600 cursor-pointer"
      >
        {processing ? (
          <span className="font-semibold text-sky-700">{statusText}</span>
        ) : (
          <span>
            Bấm vào khung này rồi nhấn <strong>Ctrl + V</strong> để dán ảnh trực tiếp
            (tự xóa nền, căn giữa 510×510px, tự đẩy lên R2)
          </span>
        )}
      </div>

      {images.length > 0 && (
        <div className="grid grid-cols-4 gap-2.5">
          {images.map((url, idx) => (
            <div
              key={url + idx}
              className="relative group border border-slate-200 rounded-lg bg-white p-1"
            >
              <img
                src={url}
                alt={`Ảnh ${idx + 1}`}
                className="w-full aspect-square object-contain rounded"
              />
              {idx === 0 && (
                <span className="absolute top-1 left-1 bg-sky-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                  Ảnh chính
                </span>
              )}
              <button
                type="button"
                onClick={() => removeAt(idx)}
                className="absolute top-1 right-1 w-5 h-5 rounded-full bg-rose-600 text-white text-[10px] font-bold opacity-0 group-hover:opacity-100 transition"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
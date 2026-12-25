"use client";

import React, { useState } from "react";

interface Props {
  images: string[];
  alt: string;
}

export function ProductGallery({ images, alt }: Props) {
  const safeImages = (images || []).filter(Boolean).slice(0, 8);
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  if (safeImages.length === 0) {
    return (
      <div className="bg-slate-50 rounded-xl flex items-center justify-center p-4 aspect-square border border-dashed border-slate-200">
        <span className="text-slate-400 text-sm">Đang cập nhật ảnh</span>
      </div>
    );
  }

  const currentUrl = safeImages[activeIndex] || safeImages[0];

  return (
    <div className="space-y-3">
      {/* Ảnh chính */}
      <div
        onClick={() => setZoomed(true)}
        className="bg-white rounded-xl border border-slate-200 flex items-center justify-center p-4 aspect-square cursor-zoom-in overflow-hidden"
        title="Bấm để phóng to"
      >
        <img
          src={currentUrl}
          alt={`${alt} - ảnh ${activeIndex + 1}`}
          className="w-full h-full object-contain"
        />
      </div>

      {/* Hàng ảnh thu nhỏ (tối đa 8 ảnh) */}
      {safeImages.length > 1 && (
        <div className="grid grid-cols-4 gap-2">
          {safeImages.map((url, idx) => (
            <button
              key={url + idx}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`rounded-lg border p-1 bg-white aspect-square overflow-hidden transition ${
                idx === activeIndex
                  ? "border-sky-600 ring-2 ring-sky-200"
                  : "border-slate-200 hover:border-slate-400"
              }`}
            >
              <img
                src={url}
                alt={`${alt} - thu nhỏ ${idx + 1}`}
                className="w-full h-full object-contain"
              />
            </button>
          ))}
        </div>
      )}

      {/* Modal phóng to ảnh */}
      {zoomed && (
        <div
          onClick={() => setZoomed(false)}
          className="fixed inset-0 z-50 bg-slate-950/80 flex items-center justify-center p-4 cursor-zoom-out"
        >
          <img
            src={currentUrl}
            alt={alt}
            className="max-w-full max-h-[90vh] object-contain bg-white rounded-xl p-2"
          />
        </div>
      )}
    </div>
  );
}
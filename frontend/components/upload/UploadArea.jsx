"use client";

import DragDropUpload from "./DragDropUpload";
import ImagePreview from "./ImagePreview";
import Card from "../ui/Card";

export default function UploadArea({ previewUrl, onFileSelect, onClear }) {
  return (
    <Card className="p-8 md:p-10">
      <div className="mb-8 text-center">
        <h2 className="font-display text-2xl font-semibold text-white md:text-3xl">Upload Image</h2>
        <p className="mt-2 text-slate-300">
          Drag and drop an image or browse from your device to begin analysis.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <DragDropUpload onFileSelect={onFileSelect} />
        <ImagePreview previewUrl={previewUrl} onClear={onClear} />
      </div>
    </Card>
  );
}

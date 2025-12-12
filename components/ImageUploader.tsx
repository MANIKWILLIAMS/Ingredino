import React, { useCallback, useState } from 'react';
import { Upload, Camera, Image as ImageIcon, Loader2 } from 'lucide-react';

interface ImageUploaderProps {
  onImageSelected: (file: File) => void;
  isAnalyzing: boolean;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelected, isAnalyzing }) => {
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onImageSelected(e.dataTransfer.files[0]);
    }
  }, [onImageSelected]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      onImageSelected(e.target.files[0]);
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto">
      <div
        className={`relative group flex flex-col items-center justify-center w-full h-80 rounded-3xl border-4 border-dashed transition-all duration-300 ease-in-out
        ${dragActive ? "border-primary bg-primary/5" : "border-gray-300 bg-white hover:border-primary/50 hover:bg-gray-50"}
        ${isAnalyzing ? "opacity-50 pointer-events-none" : "cursor-pointer"}
        shadow-sm hover:shadow-md
        `}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          id="file-upload"
          type="file"
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          onChange={handleChange}
          accept="image/*"
          disabled={isAnalyzing}
        />

        <div className="text-center p-6 flex flex-col items-center">
          {isAnalyzing ? (
            <>
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full animate-pulse"></div>
                <Loader2 className="w-16 h-16 text-primary animate-spin relative z-10" />
              </div>
              <p className="mt-6 text-xl font-semibold text-gray-700 animate-pulse">
                Analyzing product...
              </p>
              <p className="text-sm text-gray-500 mt-2">Identifying ingredients & nutrients</p>
            </>
          ) : (
            <>
              <div className="bg-primary/10 p-4 rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
                <Upload className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Upload Product Image
              </h3>
              <p className="text-gray-500 mb-6 max-w-xs mx-auto">
                Drag and drop your image here, or tap to browse your files
              </p>
              
              <div className="flex gap-3">
                <div className="px-4 py-2 bg-white border border-gray-200 rounded-lg shadow-sm flex items-center gap-2 text-sm font-medium text-gray-600 group-hover:border-primary/30 transition-colors">
                  <ImageIcon className="w-4 h-4" /> Gallery
                </div>
                <div className="px-4 py-2 bg-primary text-white rounded-lg shadow-md flex items-center gap-2 text-sm font-medium hover:bg-primary-dark transition-colors">
                  <Camera className="w-4 h-4" /> Camera
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ImageUploader;
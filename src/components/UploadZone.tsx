import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, Film, Image, Music } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

interface UploadZoneProps {
  onFilesAccepted: (files: File[]) => void;
  isUploading: boolean;
}

export const UploadZone: React.FC<UploadZoneProps> = ({ onFilesAccepted, isUploading }) => {
  const onDrop = useCallback((acceptedFiles: File[], rejectedFiles: any[]) => {
    if (rejectedFiles.length > 0) {
      toast.error('Some files were rejected. Please check file types and sizes.');
    }
    
    if (acceptedFiles.length > 0) {
      onFilesAccepted(acceptedFiles);
    }
  }, [onFilesAccepted]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.webp', '.heic'],
      'video/*': ['.mp4', '.mov', '.avi', '.webm', '.mkv'],
      'audio/*': ['.mp3', '.wav', '.aac', '.m4a']
    },
    disabled: isUploading,
    maxSize: 104857600,
    multiple: true
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full"
    >
      <div
        {...getRootProps()}
        className={`
          relative border-2 border-dashed rounded-xl p-12 text-center
          transition-all duration-200 cursor-pointer
          ${isDragActive ? 'border-purple-500 bg-purple-50' : 'border-gray-300 hover:border-purple-300 bg-white'}
          ${isUploading ? 'opacity-50 cursor-not-allowed' : ''}
        `}
      >
        <input {...getInputProps()} />
        
        {isDragActive ? (
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.2 }}
            className="space-y-4"
          >
            <Upload className="w-16 h-16 mx-auto text-purple-500" />
            <p className="text-xl font-semibold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">Drop your files here!</p>
          </motion.div>
        ) : (
          <div className="space-y-4">
            <div className="flex justify-center space-x-4">
              <Image className="w-10 h-10 text-gray-400" />
              <Film className="w-10 h-10 text-gray-400" />
              <Music className="w-10 h-10 text-gray-400" />
            </div>
            
            <div>
              <p className="text-xl font-semibold text-gray-700 mb-2">
                Drop your photos and videos here
              </p>
              <p className="text-sm text-gray-500 mb-4">
                or click to browse your files
              </p>
              <p className="text-xs text-gray-400">
                Supports: JPG, PNG, HEIC, MP4, MOV, WebM (Max 100MB per file)
              </p>
            </div>

            <button
              type="button"
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all duration-200 shadow-lg font-medium"
              disabled={isUploading}
            >
              {isUploading ? 'Uploading...' : 'Select Files'}
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
};
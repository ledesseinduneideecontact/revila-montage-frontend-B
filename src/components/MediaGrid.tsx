import React from 'react';
import { MediaFile } from '../services/types';
import { Film, Image, Music, X, Calendar, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

interface MediaGridProps {
  files: MediaFile[];
  onRemoveFile: (id: string) => void;
}

export const MediaGrid: React.FC<MediaGridProps> = ({ files, onRemoveFile }) => {
  const getFileIcon = (type: string) => {
    switch (type) {
      case 'image':
        return <Image className="w-5 h-5" />;
      case 'video':
        return <Film className="w-5 h-5" />;
      case 'audio':
        return <Music className="w-5 h-5" />;
      default:
        return null;
    }
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatDuration = (seconds?: number) => {
    if (!seconds) return '';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  if (files.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="w-full"
    >
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-700">
          Uploaded Media ({files.length} files)
        </h3>
        <p className="text-sm text-gray-500">
          Ready to create your memories video
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        <AnimatePresence>
          {files.map((file, index) => (
            <motion.div
              key={file.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.2, delay: index * 0.05 }}
              className="relative group"
            >
              <div className="relative aspect-square rounded-lg overflow-hidden bg-gray-100 shadow-sm hover:shadow-md transition-shadow">
                {file.metadata?.thumbnail ? (
                  <img
                    src={`${API_URL}/uploads/${file.metadata.thumbnail}`}
                    alt={file.originalName}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
                    <div className="text-gray-400">
                      {getFileIcon(file.type)}
                    </div>
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => onRemoveFile(file.id)}
                    className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/70 to-transparent">
                  <div className="flex items-center justify-between text-white">
                    <div className="flex items-center space-x-1">
                      {getFileIcon(file.type)}
                      {file.metadata.duration && (
                        <span className="text-xs">
                          {formatDuration(file.metadata.duration)}
                        </span>
                      )}
                    </div>
                    <span className="text-xs">
                      {formatFileSize(file.size)}
                    </span>
                  </div>
                </div>

                <div className={clsx(
                  'absolute top-2 left-2 px-2 py-1 rounded text-xs font-medium',
                  file.type === 'image' && 'bg-green-500 text-white',
                  file.type === 'video' && 'bg-blue-500 text-white',
                  file.type === 'audio' && 'bg-purple-500 text-white'
                )}>
                  {file.type}
                </div>
              </div>

              <div className="mt-2 space-y-1">
                <p className="text-xs text-gray-600 truncate">
                  {file.originalName}
                </p>
                {file.metadata.date && (
                  <div className="flex items-center text-xs text-gray-500">
                    <Calendar className="w-3 h-3 mr-1" />
                    {formatDate(file.metadata.date)}
                  </div>
                )}
                {file.metadata.gps && (
                  <div className="flex items-center text-xs text-gray-500">
                    <MapPin className="w-3 h-3 mr-1" />
                    Location available
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};
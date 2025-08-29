import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Download, Loader, CheckCircle, XCircle, Clock } from 'lucide-react';
import { GenerationJob } from '../services/types';
import clsx from 'clsx';

interface GenerationPanelProps {
  job: GenerationJob | null;
  onGenerate: (duration: number) => void;
  onDownload: (filename: string) => void;
  isGenerating: boolean;
  canGenerate: boolean;
}

export const GenerationPanel: React.FC<GenerationPanelProps> = ({
  job,
  onGenerate,
  onDownload,
  isGenerating,
  canGenerate
}) => {
  const [duration, setDuration] = useState(90);

  const durationOptions = [
    { value: 30, label: '30 sec', description: 'Quick highlights' },
    { value: 60, label: '1 min', description: 'Short memory' },
    { value: 90, label: '1.5 min', description: 'Recommended' },
    { value: 120, label: '2 min', description: 'Extended story' },
    { value: 180, label: '3 min', description: 'Full experience' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full bg-white rounded-xl shadow-sm p-6"
    >
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-4">Video Duration</h3>
          <div className="flex flex-wrap gap-2">
            {durationOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => setDuration(option.value)}
                disabled={isGenerating}
                className={clsx(
                  'px-4 py-2 rounded-lg transition-all duration-200',
                  duration === option.value
                    ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200',
                  isGenerating && 'opacity-50 cursor-not-allowed'
                )}
              >
                <div className="text-sm font-medium">{option.label}</div>
                <div className="text-xs opacity-80">{option.description}</div>
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {!isGenerating && !job && (
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onGenerate(duration)}
              disabled={!canGenerate}
              className={clsx(
                'w-full py-4 rounded-xl font-semibold text-white transition-all duration-200',
                'bg-gradient-to-r from-blue-600 to-purple-600',
                'hover:from-blue-700 hover:to-purple-700',
                'flex items-center justify-center space-x-2',
                !canGenerate && 'opacity-50 cursor-not-allowed'
              )}
            >
              <Play className="w-5 h-5" />
              <span>Generate My Video Memory</span>
            </motion.button>
          )}

          {(isGenerating || (job && job.status === 'processing')) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-center space-x-3">
                <Loader className="w-6 h-6 animate-spin text-purple-600" />
                <span className="text-gray-700 font-medium">Creating your memories...</span>
              </div>

              {job && (
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${job.progress}%` }}
                    transition={{ duration: 0.5 }}
                    className="h-full bg-gradient-to-r from-purple-500 to-blue-500"
                  />
                </div>
              )}

              <div className="text-center text-sm text-gray-500">
                {job ? `${job.progress}% complete` : 'Initializing...'}
              </div>
            </motion.div>
          )}

          {job && job.status === 'completed' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-center space-x-2 text-green-600">
                <CheckCircle className="w-6 h-6" />
                <span className="font-semibold">Video created successfully!</span>
              </div>

              <button
                onClick={() => job.outputFilename && onDownload(job.outputFilename)}
                className="w-full py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-semibold hover:from-green-600 hover:to-emerald-700 transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg"
              >
                <Download className="w-5 h-5" />
                <span>Download Video</span>
              </button>

              <button
                onClick={() => onGenerate(duration)}
                className="w-full py-3 bg-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-300 transition-colors"
              >
                Generate Another Version
              </button>
            </motion.div>
          )}

          {job && job.status === 'failed' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-center space-x-2 text-red-600">
                <XCircle className="w-6 h-6" />
                <span className="font-semibold">Generation failed</span>
              </div>

              {job.error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-sm text-red-700">{job.error}</p>
                </div>
              )}

              <button
                onClick={() => onGenerate(duration)}
                className="w-full py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-semibold hover:from-purple-700 hover:to-blue-700 transition-all duration-200 shadow-lg"
              >
                Try Again
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {job && job.status === 'queued' && (
          <div className="flex items-center justify-center space-x-2 text-gray-600">
            <Clock className="w-5 h-5" />
            <span className="text-sm">Your video is queued for processing...</span>
          </div>
        )}
      </div>
    </motion.div>
  );
};
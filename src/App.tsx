import { motion } from 'framer-motion';
import { Camera } from 'lucide-react';
import { UploadZone } from './components/UploadZone';
import { MediaGrid } from './components/MediaGrid';
import { StyleSelector } from './components/StyleSelector';
import { GenerationPanel } from './components/GenerationPanel';
import { VideoPlayer } from './components/VideoPlayer';
import { useGeneration } from './hooks/useGeneration';

function App() {
  const {
    files,
    templates,
    selectedStyle,
    setSelectedStyle,
    currentJob,
    isUploading,
    isGenerating,
    handleFilesAccepted,
    handleRemoveFile,
    handleGenerate,
    handleDownload
  } = useGeneration();

  const showVideoPlayer = currentJob?.status === 'completed' && currentJob.outputFilename;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
      <header className="bg-white/90 backdrop-blur-md shadow-lg border-b border-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <motion.div
                initial={{ rotate: -180, scale: 0 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="p-2 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl shadow-lg"
              >
                <Camera className="w-6 h-6 text-white" />
              </motion.div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Revila Montage
              </h1>
            </div>
            <p className="text-sm text-gray-500 hidden sm:block">
              Create stunning video montages with AI-powered editing
            </p>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {!showVideoPlayer && (
            <>
              <section className="animate-fade-in">
                <h2 className="text-xl font-semibold bg-gradient-to-r from-purple-700 to-blue-700 bg-clip-text text-transparent mb-4">
                  Step 1: Upload Your Media
                </h2>
                <UploadZone 
                  onFilesAccepted={handleFilesAccepted}
                  isUploading={isUploading}
                />
              </section>

              {files.length > 0 && (
                <section className="animate-slide-up">
                  <h2 className="text-xl font-semibold bg-gradient-to-r from-purple-700 to-blue-700 bg-clip-text text-transparent mb-4">
                    Step 2: Review Your Media
                  </h2>
                  <MediaGrid 
                    files={files}
                    onRemoveFile={handleRemoveFile}
                  />
                </section>
              )}

              {files.length >= 2 && templates.length > 0 && (
                <section className="animate-slide-up">
                  <h2 className="text-xl font-semibold bg-gradient-to-r from-purple-700 to-blue-700 bg-clip-text text-transparent mb-4">
                    Step 3: Choose Your Style
                  </h2>
                  <StyleSelector
                    templates={templates}
                    selectedStyle={selectedStyle}
                    onStyleSelect={setSelectedStyle}
                  />
                </section>
              )}

              {files.length >= 2 && (
                <section className="animate-slide-up">
                  <h2 className="text-xl font-semibold bg-gradient-to-r from-purple-700 to-blue-700 bg-clip-text text-transparent mb-4">
                    Step 4: Generate Your Video
                  </h2>
                  <GenerationPanel
                    job={currentJob}
                    onGenerate={handleGenerate}
                    onDownload={handleDownload}
                    isGenerating={isGenerating}
                    canGenerate={files.length >= 2}
                  />
                </section>
              )}
            </>
          )}

          {showVideoPlayer && currentJob.outputFilename && (
            <section className="animate-fade-in">
              <div className="mb-6">
                <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-2">
                  Your Video Montage is Ready!
                </h2>
                <p className="text-gray-600">
                  Watch, download, or create another version with different styles.
                </p>
              </div>
              
              <VideoPlayer
                videoUrl={`/api/download/stream/${currentJob.outputFilename}`}
                filename={currentJob.outputFilename}
                onDownload={() => handleDownload(currentJob.outputFilename!)}
              />

              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                <button
                  onClick={() => handleDownload(currentJob.outputFilename!)}
                  className="py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-semibold hover:from-green-600 hover:to-emerald-700 transition-all duration-200 shadow-lg"
                >
                  Download Video
                </button>
                <button
                  onClick={() => window.location.reload()}
                  className="py-3 bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 rounded-xl font-medium hover:from-purple-200 hover:to-blue-200 transition-all duration-200 border border-purple-200"
                >
                  Create New Video
                </button>
              </div>
            </section>
          )}
        </div>
      </main>

      <footer className="mt-16 py-6 border-t border-purple-100 bg-white/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-500">
            Create beautiful video montages automatically with AI-powered editing
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
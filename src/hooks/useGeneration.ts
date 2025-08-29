import { useState, useEffect, useCallback } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import {
  uploadFiles,
  deleteFile,
  getTemplates,
  generateVideo,
  getJobStatus,
  initSocket
} from '../services/api';
import { MediaFile, GenerationJob } from '../services/types';

export const useGeneration = () => {
  const [files, setFiles] = useState<MediaFile[]>([]);
  const [selectedStyle, setSelectedStyle] = useState('dynamic');
  const [currentJob, setCurrentJob] = useState<GenerationJob | null>(null);

  useEffect(() => {
    const socketConnection = initSocket();

    socketConnection.on('generation-progress', (data: any) => {
      if (currentJob && data.jobId === currentJob.jobId) {
        setCurrentJob(prev => prev ? { ...prev, ...data } : null);
      }
    });

    socketConnection.on('generation-complete', (data: any) => {
      if (currentJob && data.jobId === currentJob.jobId) {
        setCurrentJob(prev => prev ? { ...prev, status: 'completed', ...data } : null);
        toast.success('Video generated successfully!');
      }
    });

    return () => {
      socketConnection.off('generation-progress');
      socketConnection.off('generation-complete');
    };
  }, [currentJob]);

  const { data: templates = [] } = useQuery({
    queryKey: ['templates'],
    queryFn: getTemplates,
  });

  const uploadMutation = useMutation({
    mutationFn: uploadFiles,
    onSuccess: (data) => {
      setFiles(prev => [...prev, ...data.files]);
      toast.success(`${data.files.length} files uploaded successfully`);
    },
    onError: () => {
      toast.error('Failed to upload files');
    }
  });

  const generateMutation = useMutation({
    mutationFn: async ({ duration }: { duration: number }) => {
      const result = await generateVideo(files, selectedStyle, { duration });
      return result;
    },
    onSuccess: async (data) => {
      const job: GenerationJob = {
        jobId: data.jobId,
        status: 'queued',
        progress: 0
      };
      setCurrentJob(job);
      toast.success('Video generation started!');

      const pollStatus = setInterval(async () => {
        try {
          const status = await getJobStatus(data.jobId);
          setCurrentJob(status);

          if (status.status === 'completed' || status.status === 'failed') {
            clearInterval(pollStatus);
          }
        } catch (error) {
          console.error('Error polling job status:', error);
        }
      }, 2000);
    },
    onError: () => {
      toast.error('Failed to start video generation');
    }
  });

  const handleFilesAccepted = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) return;
    
    if (acceptedFiles.length > 100) {
      toast.error('Maximum 100 files allowed at once');
      return;
    }

    uploadMutation.mutate(acceptedFiles);
  }, []);

  const handleRemoveFile = useCallback(async (id: string) => {
    try {
      await deleteFile(id);
      setFiles(prev => prev.filter(f => f.id !== id));
      toast.success('File removed');
    } catch (error) {
      toast.error('Failed to remove file');
    }
  }, []);

  const handleGenerate = useCallback((duration: number) => {
    if (files.length < 3) {
      toast.error('Please upload at least 3 files to create a video');
      return;
    }

    generateMutation.mutate({ duration });
  }, [files, selectedStyle]);

  const handleDownload = useCallback((filename: string) => {
    const link = document.createElement('a');
    link.href = `/api/download/${filename}`;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('Download started');
  }, []);

  const resetJob = useCallback(() => {
    setCurrentJob(null);
  }, []);

  return {
    files,
    templates,
    selectedStyle,
    setSelectedStyle,
    currentJob,
    isUploading: uploadMutation.isPending,
    isGenerating: generateMutation.isPending || (currentJob?.status === 'processing'),
    handleFilesAccepted,
    handleRemoveFile,
    handleGenerate,
    handleDownload,
    resetJob
  };
};
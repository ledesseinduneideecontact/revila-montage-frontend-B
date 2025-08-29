import axios from 'axios';
import { io, Socket } from 'socket.io-client';
import { 
  MediaFile, 
  VideoTemplate, 
  GenerationJob, 
  GenerationOptions,
  UploadResponse 
} from './types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true
});

let socket: Socket | null = null;

export const initSocket = (): Socket => {
  if (!socket) {
    const socketUrl = import.meta.env.VITE_API_URL || 'http://localhost:8080';
    socket = io(socketUrl, {
      transports: ['websocket', 'polling'],
      withCredentials: true
    });

    socket.on('connect', () => {
      console.log('Connected to server');
    });

    socket.on('disconnect', () => {
      console.log('Disconnected from server');
    });
  }
  return socket;
};

export const uploadFiles = async (files: File[]): Promise<UploadResponse> => {
  const formData = new FormData();
  files.forEach((file) => {
    formData.append('files', file);
  });

  const response = await api.post<UploadResponse>('/api/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    onUploadProgress: (progressEvent) => {
      const progress = progressEvent.total
        ? Math.round((progressEvent.loaded / progressEvent.total) * 100)
        : 0;
      
      if (socket) {
        socket.emit('upload-client-progress', { progress });
      }
    },
  });

  return response.data;
};

export const deleteFile = async (id: string): Promise<void> => {
  await api.delete(`/api/upload/${id}`);
};

export const getTemplates = async (): Promise<VideoTemplate[]> => {
  const response = await api.get<{ templates: VideoTemplate[] }>('/api/generate/templates');
  return response.data.templates;
};

export const generateVideo = async (
  files: MediaFile[],
  style: string,
  options: GenerationOptions = {}
): Promise<{ jobId: string; estimatedTime: number }> => {
  const response = await api.post('/api/generate', {
    files,
    style,
    options,
  });

  return response.data;
};

export const getJobStatus = async (jobId: string): Promise<GenerationJob> => {
  const response = await api.get<GenerationJob>(`/api/generate/status/${jobId}`);
  return response.data;
};

export const downloadVideo = (filename: string): string => {
  return `/api/download/${filename}`;
};

export const streamVideo = (filename: string): string => {
  return `/api/download/stream/${filename}`;
};

export const deleteVideo = async (filename: string): Promise<void> => {
  await api.delete(`/api/download/${filename}`);
};
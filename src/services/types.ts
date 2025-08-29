export interface MediaFile {
  id: string;
  filename: string;
  originalName: string;
  path: string;
  size: number;
  type: 'image' | 'video' | 'audio' | 'unknown';
  metadata: MediaMetadata;
  uploadedAt: string;
  thumbnail?: string;
}

export interface MediaMetadata {
  type: string;
  extension: string;
  mimeType: string;
  width?: number;
  height?: number;
  duration?: number;
  date?: string;
  orientation?: number;
  gps?: {
    lat: number;
    lng: number;
  };
  fps?: number;
  bitrate?: number;
  hasAudio?: boolean;
  dominantColors?: string[];
  thumbnail?: string;
}

export interface VideoTemplate {
  id: string;
  name: string;
  description: string;
}

export interface GenerationJob {
  jobId: string;
  status: 'queued' | 'processing' | 'completed' | 'failed';
  progress: number;
  outputFilename?: string;
  error?: string;
}

export interface GenerationOptions {
  duration?: number;
  style?: string;
  includeAudio?: boolean;
}

export interface UploadResponse {
  success: boolean;
  message: string;
  files: MediaFile[];
}
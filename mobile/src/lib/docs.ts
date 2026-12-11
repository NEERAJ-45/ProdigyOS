import {
  File,
  FileArchive,
  FileCode,
  FileImage,
  FileText,
  FileVideo,
  Folder,
  type LucideIcon,
} from 'lucide-react-native';

import type { DocNode, DocStatus } from '@/hooks/use-docs';

const CODE_TYPES = ['js', 'ts', 'tsx', 'jsx', 'py', 'java', 'c', 'cpp', 'go', 'rs', 'sql', 'sh', 'json', 'html', 'css'];

export function isTextDoc(doc: DocNode) {
  return doc.mimeType?.startsWith('text/') || ['md', 'txt', 'json', 'csv', 'html', 'css'].includes(doc.fileType) || CODE_TYPES.includes(doc.fileType);
}

export function isPdfDoc(doc: DocNode) {
  return doc.fileType === 'pdf' || doc.mimeType === 'application/pdf';
}

export function isImageDoc(doc: DocNode) {
  return doc.mimeType?.startsWith('image/');
}

export function docIcon(doc: DocNode): LucideIcon {
  if (doc.kind === 'folder') return Folder;
  if (isPdfDoc(doc) || doc.fileType === 'docx') return FileText;
  if (isImageDoc(doc)) return FileImage;
  if (CODE_TYPES.includes(doc.fileType)) return FileCode;
  if (doc.mimeType?.startsWith('video/')) return FileVideo;
  if (doc.mimeType?.includes('zip') || doc.mimeType?.includes('compressed')) return FileArchive;
  return File;
}

export function formatSize(bytes: number) {
  if (!bytes) return '—';
  const units = ['B', 'KB', 'MB', 'GB'];
  let value = bytes;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit += 1;
  }
  return `${value >= 10 || unit === 0 ? Math.round(value) : value.toFixed(1)} ${units[unit]}`;
}

export function formatDate(value?: string | null) {
  if (!value) return '';
  return new Date(value).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}

export const STATUS_LABEL: Record<DocStatus, string> = {
  TO_READ: 'To read',
  READING: 'Reading',
  COMPLETED: 'Completed',
  REFERENCE: 'Reference',
};

export function absoluteFileUrl(id: string) {
  return `${process.env.EXPO_PUBLIC_API_URL ?? (__DEV__ ? 'http://10.0.2.2:3000' : 'https://prodigydevs.vercel.app')}/api/docs/read/${id}`;
}

export function tempPathFor(name: string) {
  return name.replace(/[^\w.-]+/g, '_');
}

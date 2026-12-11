import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { File } from 'expo-file-system';

import { apiFetch, apiGet, apiSend } from '@/api/client';

export type DocKind = 'file' | 'folder';
export type DocStatus = 'TO_READ' | 'READING' | 'COMPLETED' | 'REFERENCE';
export type DocSort = 'name' | 'size' | 'type' | 'modified';

export interface DocNode {
  id: string;
  title: string;
  kind: DocKind;
  parentId: string | null;
  category: string;
  status: DocStatus;
  progress: number;
  fileType: string;
  mimeType: string;
  size: number;
  fileName: string;
  deletedAt?: string | null;
  trashedFrom?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface DocsPage {
  folders: DocNode[];
  files: DocNode[];
  hasMore: boolean;
  nextCursor: string | null;
}

export interface DocPath {
  id: string;
  title: string;
}

export function useDocsQuery(params: {
  parentId: string | null;
  trashed?: boolean;
  q?: string;
  sort?: DocSort;
  dir?: 'asc' | 'desc';
}) {
  const { parentId, trashed = false, q = '', sort = 'name', dir = 'asc' } = params;
  return useQuery<DocsPage>({
    queryKey: ['docs', parentId ?? 'root', trashed, q, sort, dir],
    queryFn: () => {
      const search = new URLSearchParams({
        parentId: parentId ?? 'root',
        sort,
        dir,
        limit: '200',
        trashed: trashed ? '1' : '0',
      });
      if (q) search.set('q', q);
      return apiGet<DocsPage>(`/api/db/docs?${search.toString()}`);
    },
  });
}

export function useDocNodeQuery(id: string | null) {
  return useQuery<{ doc: DocNode; path: DocPath[] }>({
    queryKey: ['doc-node', id],
    queryFn: () => apiGet<{ doc: DocNode; path: DocPath[] }>(`/api/db/docs/${id}`),
    enabled: !!id,
  });
}

function useInvalidateDocs() {
  const queryClient = useQueryClient();
  return () => {
    void queryClient.invalidateQueries({ queryKey: ['docs'] });
    void queryClient.invalidateQueries({ queryKey: ['doc-node'] });
    void queryClient.invalidateQueries({ queryKey: ['doc-content'] });
  };
}

export function useCreateDoc() {
  const invalidate = useInvalidateDocs();
  return useMutation({
    mutationFn: (input: { kind: DocKind; title: string; parentId: string | null }) =>
      apiSend<{ doc: DocNode }>('/api/db/docs', 'POST', input),
    onSuccess: invalidate,
  });
}

export function useRenameDoc() {
  const invalidate = useInvalidateDocs();
  return useMutation({
    mutationFn: ({ id, title }: { id: string; title: string }) =>
      apiSend<{ doc: DocNode }>(`/api/db/docs?id=${encodeURIComponent(id)}`, 'PUT', { title }),
    onSuccess: invalidate,
  });
}

export function useBulkDocAction() {
  const invalidate = useInvalidateDocs();
  return useMutation({
    mutationFn: (input: { action: 'trash' | 'restore' | 'move'; ids: string[]; parentId?: string | null }) =>
      apiSend<{ success: boolean; affected: number }>('/api/db/docs/bulk', 'POST', input),
    onSuccess: invalidate,
  });
}

export function useDuplicateDoc() {
  const invalidate = useInvalidateDocs();
  return useMutation({
    mutationFn: ({ id, parentId }: { id: string; parentId?: string | null }) =>
      apiSend<{ doc: DocNode }>('/api/db/docs/duplicate', 'POST', { id, parentId }),
    onSuccess: invalidate,
  });
}

export function usePurgeDoc() {
  const invalidate = useInvalidateDocs();
  return useMutation({
    mutationFn: ({ id }: { id: string }) =>
      apiSend<{ success: boolean; purged: number }>(
        `/api/db/docs/trash?id=${encodeURIComponent(id)}`,
        'DELETE',
      ),
    onSuccess: invalidate,
  });
}

export function useEmptyTrash() {
  const invalidate = useInvalidateDocs();
  return useMutation({
    mutationFn: () => apiSend<{ success: boolean; purged: number }>('/api/db/docs/trash?all=1', 'DELETE'),
    onSuccess: invalidate,
  });
}

export function useTextContentQuery(id: string | null, enabled = true) {
  return useQuery<{ type: string; text?: string; html?: string }>({
    queryKey: ['doc-content', id],
    queryFn: () => apiGet<{ type: string; text?: string; html?: string }>(`/api/docs/content/${id}`),
    enabled: !!id && enabled,
  });
}

export function useSaveDocContent() {
  const invalidate = useInvalidateDocs();
  return useMutation({
    mutationFn: ({ id, content }: { id: string; content: string }) =>
      apiSend<{ success: boolean }>(`/api/docs/content/${encodeURIComponent(id)}`, 'PUT', { content }),
    onSuccess: invalidate,
  });
}

export async function downloadDocFile(id: string) {
  const res = await apiFetch(`/api/docs/read/${id}`);
  return res.arrayBuffer();
}

export async function uploadDoc(input: {
  uri: string;
  name: string;
  mimeType: string;
  parentId: string | null;
  onProgress?: (pct: number) => void;
}) {
  const file = new File(input.uri);
  const size = file.size;
  if (!size) throw new Error('Cannot read file size');

  const init = await apiSend<{ uploadId: string; chunkSize: number; chunkCount: number }>(
    '/api/docs/upload/init',
    'POST',
    { name: input.name, parentId: input.parentId, mimeType: input.mimeType, size },
  );

  for (let index = 0; index < init.chunkCount; index += 1) {
    const start = index * init.chunkSize;
    const end = Math.min(start + init.chunkSize, size);
    const buffer = await file.slice(start, end).arrayBuffer();
    await apiFetch(`/api/docs/upload/${init.uploadId}/chunk?index=${index}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/octet-stream' },
      body: buffer,
    });
    input.onProgress?.(((index + 1) / init.chunkCount) * 100);
  }

  return apiSend<{ doc: DocNode }>(`/api/docs/upload/${init.uploadId}/complete`, 'POST');
}

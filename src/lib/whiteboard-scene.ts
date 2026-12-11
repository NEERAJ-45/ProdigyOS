import { z } from 'zod';

const id = z.string().min(1);
const shapeSchema = z.strictObject({
  id, kind: z.enum(['rectangle', 'ellipse']), x: z.number(), y: z.number(),
  width: z.number().positive(), height: z.number().positive(), label: z.string(),
});
const connectionSchema = z.strictObject({ id, from: id, to: id });
const canvasSchema = z.strictObject({
  version: z.literal(1), shapes: z.array(shapeSchema), connections: z.array(connectionSchema),
}).refine(({ shapes, connections }) => {
  const shapeIds = new Set(shapes.map(shape => shape.id));
  const allIds = new Set([...shapeIds, ...connections.map(edge => edge.id)]);
  return allIds.size === shapes.length + connections.length &&
    connections.every(({ from, to }) => shapeIds.has(from) && shapeIds.has(to));
});

export type Shape = z.infer<typeof shapeSchema>;
export type Connection = z.infer<typeof connectionSchema>;
export type CanvasDoc = z.infer<typeof canvasSchema>;

type ParsedScene = { kind: 'editable'; doc: CanvasDoc } | { kind: 'legacy' | 'unreadable'; raw: string };

export function parseScene(raw: string | undefined): ParsedScene {
  if (!raw) return { kind: 'editable', doc: { version: 1, shapes: [], connections: [] } };
  let value: unknown;
  try {
    value = JSON.parse(raw);
  } catch {
    return { kind: 'unreadable', raw };
  }
  // Before the official Excalidraw serializer, boards stored elements/appState/files without a type.
  if (value && typeof value === 'object' && 'elements' in value && Array.isArray(value.elements)) {
    if ('type' in value ? value.type === 'excalidraw' : 'appState' in value || 'files' in value) {
      return { kind: 'legacy', raw };
    }
  }
  const doc = canvasSchema.safeParse(value);
  return doc.success ? { kind: 'editable', doc: doc.data } : { kind: 'unreadable', raw };
}

// File envelope and element fields: https://docs.eraser.io/freeform-diagram-format.md
export function exportEraser(title: string, doc: CanvasDoc): string {
  const elements = [
    ...doc.shapes.map(({ id, kind, x, y, width, height, label }) => ({
      tag: 'Shape', id, shape: kind, x, y, width, height,
      texts: label.split(/\r\n|\r|\n/).map(text => ({ text })),
    })),
    ...doc.connections.map(({ id, from, to }) => ({ tag: 'Relationship', id, from, to })),
  ];
  return `freeform-diagram\n\n${JSON.stringify({ title, elements }, null, 2)}`;
}

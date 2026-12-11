import { describe, expect, it } from 'vitest';
import { exportEraser, parseScene, type CanvasDoc } from '@/lib/whiteboard-scene';

const doc: CanvasDoc = {
  version: 1,
  shapes: [
    { id: 'a', kind: 'rectangle', x: -5, y: 0, width: 90, height: 30, label: 'Read\n"Trees"' },
    { id: 'b', kind: 'ellipse', x: 120, y: 4.5, width: 80, height: 50, label: 'Practice' },
  ],
  connections: [{ id: 'edge', from: 'a', to: 'b' }],
};

describe('parseScene', () => {
  it.each([undefined, ''])('opens a new board for %j', raw => {
    expect(parseScene(raw)).toEqual({ kind: 'editable', doc: { version: 1, shapes: [], connections: [] } });
  });

  it('round-trips native geometry, labels, and connections', () => {
    expect(parseScene(JSON.stringify(doc))).toEqual({ kind: 'editable', doc });
  });

  it.each([
    ' { "type": "excalidraw", "version": 2, "elements": [] }\r\n',
    '{"elements":[{"type":"image","fileId":"f"}],"appState":{"collaborators":{}},"files":{"f":{"dataURL":"data:image/png;base64,AAAA"}}}\n',
  ])('preserves original Excalidraw source', raw => {
    expect(parseScene(raw)).toEqual({ kind: 'legacy', raw });
  });

  it.each([
    '  {broken\n', 'null', '[]', '{}', '{"type":"foreign","elements":[]}',
    JSON.stringify({ ...doc, version: 2 }),
    JSON.stringify({ ...doc, connections: null }),
    JSON.stringify({ ...doc, shapes: [{ ...doc.shapes[0], kind: 'triangle' }] }),
    JSON.stringify({ ...doc, shapes: [{ ...doc.shapes[0], x: '5' }], connections: [] }),
    JSON.stringify({ ...doc, shapes: [doc.shapes[0], ...doc.shapes] }),
    JSON.stringify({ ...doc, connections: [{ id: 'edge', from: 'a', to: 'missing' }] }),
  ])('preserves unreadable input %s', raw => {
    expect(parseScene(raw)).toEqual({ kind: 'unreadable', raw });
  });
});

it('exports an Eraser freeform file with labeled shapes and stable relationship endpoints', () => {
  const [header, blank, ...body] = exportEraser('Study 📖', doc).split('\n');
  expect([header, blank]).toEqual(['freeform-diagram', '']);
  expect(JSON.parse(body.join('\n'))).toMatchObject({
    title: 'Study 📖',
    elements: [
      { tag: 'Shape', id: 'a', shape: 'rectangle', x: -5, y: 0, width: 90, height: 30, texts: [{ text: 'Read' }, { text: '"Trees"' }] },
      { tag: 'Shape', id: 'b', shape: 'ellipse', x: 120, y: 4.5, width: 80, height: 50, texts: [{ text: 'Practice' }] },
      { tag: 'Relationship', from: 'a', to: 'b' },
    ],
  });
});

// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import StudyCanvas from '../StudyCanvas';
import type { CanvasDoc } from '@/lib/whiteboard-scene';

afterEach(cleanup);
const board = { boardId: 'math', name: 'Exam prep', scene: '' };
const button = (name: RegExp) => screen.getByRole('button', { name });

it('emits board-specific edits and removes incident connections with their shape', () => {
  const save = vi.fn<(id: string, scene: string) => void>();
  const latest = (): CanvasDoc => JSON.parse(save.mock.lastCall![1]);
  render(<StudyCanvas board={board} onChange={save} />);
  expect(save).not.toHaveBeenCalled();
  fireEvent.click(button(/add rectangle/i));
  fireEvent.change(screen.getByLabelText(/shape label/i), { target: { value: 'Algebra' } });
  fireEvent.click(button(/add ellipse/i));
  const [a, b] = latest().shapes;
  expect(a).toMatchObject({ kind: 'rectangle', label: 'Algebra' });
  expect(b.kind).toBe('ellipse');
  fireEvent.change(screen.getByLabelText(/connect to/i), { target: { value: a.id } });
  expect(latest().connections).toEqual([{ id: expect.any(String), from: b.id, to: a.id }]);
  fireEvent.click(button(/delete selection/i));
  expect(latest()).toMatchObject({ shapes: [a], connections: [] });
  expect(save.mock.calls.every(([id]) => id === board.boardId)).toBe(true);
});

const saved = { version: 1, shapes: [{ id: 'a', kind: 'rectangle', label: 'Proof', x: 10, y: 50, width: 120, height: 60 }], connections: [] };
it('moves a loaded shape without requiring a drag', () => {
  const save = vi.fn();
  render(<StudyCanvas board={{ ...board, scene: JSON.stringify(saved) }} onChange={save} />);
  fireEvent.click(button(/rectangle: Proof/i));
  expect(save).not.toHaveBeenCalled();
  fireEvent.click(button(/move right/i));
  expect(JSON.parse(save.mock.lastCall![1]).shapes[0].x).toBeGreaterThan(10);
});

it.each([
  [' {"type":"excalidraw","elements":[],"appState":{}}\r\n', 'excalidraw'],
  ['  broken 📝\r\n', 'txt'],
])('downloads the unmodified read-only scene %j', (scene, extension) => {
  const save = vi.fn();
  render(<StudyCanvas board={{ ...board, scene }} onChange={save} />);
  const link = screen.getByRole('link', { name: /download/i }) as HTMLAnchorElement;
  expect(link.download).toBe(`Exam prep.${extension}`);
  expect(decodeURIComponent(link.href.slice(link.href.indexOf(',') + 1))).toBe(scene);
  expect(screen.queryByRole('button', { name: /add rectangle/i })).toBeNull();
  expect(save).not.toHaveBeenCalled();
});

it('exports current edits rather than the initially loaded board', () => {
  render(<StudyCanvas board={board} onChange={() => {}} />);
  fireEvent.click(button(/add rectangle/i));
  fireEvent.change(screen.getByLabelText(/shape label/i), { target: { value: 'New topic' } });
  const link = screen.getByRole('link', { name: /eraser/i }) as HTMLAnchorElement;
  expect(link.download).toBe('Exam prep.eraserdiagram');
  expect(decodeURIComponent(link.href)).toContain('New topic');
});

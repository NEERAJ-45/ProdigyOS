import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import type { WhiteboardRecord } from '@/lib/services/whiteboard';
import Page from './page';

const boards = [
  { boardId: 'a', name: 'Alpha', scene: 'original A' },
  { boardId: 'b', name: 'Beta', scene: 'original B' },
];
const save = vi.fn(), remove = vi.fn();
vi.mock('@/hooks/use-whiteboard', () => ({
  useBoardsQuery: () => ({ data: { data: boards } }),
  useSaveWhiteboard: () => ({ mutateAsync: save }),
  useDeleteWhiteboard: () => ({ mutateAsync: remove }),
}));
// Like the canvas, this editor reads its initial scene only on mount.
vi.mock('@/components/plan/StudyCanvas', () => ({
  default: ({ board, onChange }: { board: WhiteboardRecord; onChange: (id: string, scene: string) => void }) => (
    <input aria-label="Scene" defaultValue={board.scene} onChange={e => onChange(board.boardId, e.target.value)} />
  ),
}));

const edit = (value: string) => fireEvent.change(screen.getByLabelText('Scene'), { target: { value } });
const click = (name: string | RegExp) => fireEvent.click(screen.getByRole('button', { name }));
const tick = (ms = 1000) => act(() => vi.advanceTimersByTimeAsync(ms));
beforeEach(() => {
  vi.useFakeTimers();
  localStorage.clear();
  save.mockReset().mockResolvedValue({ success: true });
  remove.mockReset().mockResolvedValue({ success: true });
});
afterEach(() => { cleanup(); vi.useRealTimers(); vi.restoreAllMocks(); });

it('restores a switched-away draft and saves each board independently in edit order', async () => {
  let finish!: () => void;
  save.mockImplementationOnce(() => new Promise<void>(resolve => { finish = resolve; }));
  render(<Page />);
  edit('intermediate'); edit('first A');
  expect(save).not.toHaveBeenCalled();
  click('Beta');
  expect(screen.getByLabelText('Scene')).toHaveValue('original B');
  edit('first B'); click('Alpha');
  expect(screen.getByLabelText('Scene')).toHaveValue('first A');
  edit('newest A'); await tick();
  expect(save.mock.calls.map(([v]) => v)).toEqual([{ boardId: 'a', scene: 'first A' }, { boardId: 'b', scene: 'first B' }]);
  await act(async () => finish());
  expect(save).toHaveBeenLastCalledWith({ boardId: 'a', scene: 'newest A' });
});

it('retains a failed scene for explicit retry without another edit', async () => {
  save.mockRejectedValueOnce(new Error('offline'));
  render(<Page />); edit('retry me'); await tick();
  click(/retry/i); await tick(0);
  expect(save).toHaveBeenCalledTimes(2);
  expect(save).toHaveBeenLastCalledWith({ boardId: 'a', scene: 'retry me' });
  expect(screen.getByText('Saved')).toBeInTheDocument();
});

it('drops pending edits and waits for an in-flight upsert before deleting', async () => {
  let finish!: () => void;
  save.mockImplementationOnce(() => new Promise<void>(resolve => { finish = resolve; }));
  vi.spyOn(window, 'confirm').mockReturnValue(true);
  render(<Page />); edit('in flight'); await tick(); edit('queued'); click('Delete Alpha');
  await tick(); expect(remove).not.toHaveBeenCalled();
  await act(async () => finish()); await tick();
  expect(remove).toHaveBeenCalledWith({ boardId: 'a' });
  expect(save).toHaveBeenCalledTimes(1);
});

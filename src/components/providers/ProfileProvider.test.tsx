import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { STORAGE_KEYS } from '@/lib/storage-keys';
import { ProfileProvider } from './ProfileProvider';

const { useSession } = vi.hoisted(() => ({ useSession: vi.fn() }));
vi.mock('next-auth/react', () => ({ useSession, signOut: vi.fn() }));
vi.mock('@/components/onboarding/OnboardingWizard', () => ({
  OnboardingWizard: ({ onComplete }: { onComplete: () => void }) => (
    <button onClick={onComplete}>Finish onboarding</button>
  ),
}));

const loading = { status: 'loading', data: null };
const signedIn = { status: 'authenticated', data: { user: { email: 'sam@example.com' } } };
const workspace = () => <ProfileProvider><input aria-label="Draft" /></ProfileProvider>;

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  localStorage.removeItem(STORAGE_KEYS.ONBOARDED);
});

it('waits for the first session result and preserves an edited draft during refresh', () => {
  vi.useFakeTimers();
  localStorage.setItem(STORAGE_KEYS.ONBOARDED, 'true');
  useSession.mockReturnValue(loading);
  const view = render(workspace());
  act(() => vi.advanceTimersByTime(10_000));
  expect(screen.getByRole('status')).toHaveTextContent('Opening your workspace…');
  expect(screen.queryByRole('textbox')).not.toBeInTheDocument();

  useSession.mockReturnValue(signedIn);
  view.rerender(workspace());
  expect(screen.queryByRole('status')).not.toBeInTheDocument();
  fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Keep this draft' } });

  useSession.mockReturnValue(loading);
  view.rerender(workspace());
  expect(screen.queryByRole('status')).not.toBeInTheDocument();
  expect(screen.getByRole('textbox')).toHaveValue('Keep this draft');
});

it('shows the bolt for 1.5 seconds on a fast signed-out launch', () => {
  vi.useFakeTimers();
  const fetch = vi.fn();
  vi.stubGlobal('fetch', fetch);
  useSession.mockReturnValue({ status: 'unauthenticated', data: null });
  render(workspace());
  act(() => vi.advanceTimersByTime(1499));
  expect(screen.getByRole('status')).toBeInTheDocument();
  act(() => vi.advanceTimersByTime(1));
  expect(screen.getByRole('textbox')).toBeVisible();
  expect(screen.queryByRole('status')).not.toBeInTheDocument();
  expect(fetch).not.toHaveBeenCalled();
});

it('opens for a first-time user and dismisses onboarding on completion', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(Response.json({ onboarded: false })));
  useSession.mockReturnValue(signedIn);
  render(workspace());
  const finish = await screen.findByRole('button', { name: 'Finish onboarding' }, { timeout: 5000 });
  expect(screen.getByRole('textbox')).toBeVisible();
  fireEvent.click(finish);
  expect(finish).not.toBeInTheDocument();
});

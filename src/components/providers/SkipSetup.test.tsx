import { fireEvent, render, screen } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { afterEach, expect, it, vi } from 'vitest';
import { ProfileProvider } from './ProfileProvider';
import '@/components/onboarding/OnboardingWizard'; // Preload the lazy chunk before timing user interactions.

const session = vi.hoisted(() => ({ status: 'authenticated', data: { user: { email: 'sam@example.com' } } }));
vi.mock('next-auth/react', () => ({ useSession: () => session, signOut: vi.fn() }));
const open = () => render(<QueryClientProvider client={new QueryClient()}><ProfileProvider>Workspace</ProfileProvider></QueryClientProvider>);
afterEach(() => { localStorage.clear(); vi.unstubAllGlobals(); });

it('skips without saving answers and remembers only the current account on reload', async () => {
  const request = vi.fn().mockImplementation(() => Promise.resolve(Response.json({ onboarded: false })));
  vi.stubGlobal('fetch', request);
  const first = open();
  await screen.findByText('Step 1 of 5', {}, { timeout: 5000 });
  fireEvent.click(screen.getByRole('button', { name: 'Continue' }));
  fireEvent.click(screen.getByRole('button', { name: 'Skip setup' }));
  expect(screen.queryByText('Set Up Your Learning Plan')).not.toBeInTheDocument();
  first.unmount();
  const reload = open();
  await screen.findByText('Workspace', {}, { timeout: 5000 });
  expect(screen.queryByText('Set Up Your Learning Plan')).not.toBeInTheDocument();
  expect(request.mock.calls).toEqual([['/api/db/onboarding?email=sam%40example.com']]);
  reload.unmount();
  session.data.user.email = 'another@example.com';
  open();
  expect(await screen.findByRole('button', { name: 'Skip setup' }, { timeout: 5000 })).toBeInTheDocument();
}, 10000);

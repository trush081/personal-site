'use server';

import { revalidatePath, updateTag } from 'next/cache';

import { getAuthState } from '@/lib/auth';
import { deleteConnection, SPOTIFY_TAG } from '@/lib/spotify';
import type { ActionResult } from './auth';

export const disconnectSpotify = async (): Promise<ActionResult> => {
  if ((await getAuthState()).status !== 'owner') return { ok: false, error: 'Not authorized.' };

  try {
    await deleteConnection();
  } catch {
    return { ok: false, error: 'Could not disconnect. Please try again.' };
  }
  updateTag(SPOTIFY_TAG);
  revalidatePath('/stats');
  revalidatePath('/dashboard', 'layout');
  return { ok: true, message: 'Disconnected.' };
};

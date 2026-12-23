import { createHash, randomBytes } from 'node:crypto';
import { createServer, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { createClient } from '@supabase/supabase-js';
import { expect, test, type Page } from '@playwright/test';

// Run with `npm run test:e2e:signed-in`, which starts the local database these tests write to.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? '';
const secretKey = process.env.SUPABASE_SECRET_KEY ?? '';

// These tests create users and edit content, so refuse anything but a local database.
if (new URL(supabaseUrl || 'http://unset').hostname !== '127.0.0.1') {
  throw new Error('Signed-in tests only run against a local Supabase. Use: npm run test:e2e:signed-in');
}

const admin = createClient(supabaseUrl, secretKey, { auth: { persistSession: false, autoRefreshToken: false } });

// Unique per attempt, so a CI retry doesn't collide with what the first attempt created.
const run = randomBytes(4).toString('hex');
const password = randomBytes(16).toString('hex');
const owner = `owner-${run}@example.com`;
const member = `member-${run}@example.com`;
const appName = `Test App ${run}`;

let callbackServer: Server;
let callbackUrl: string;
let client: { id: string; secret: string };

const createUser = async (email: string) => {
  const { data, error } = await admin.auth.admin.createUser({ email, password, email_confirm: true });
  if (error) throw error;
  return data.user.id;
};

test.beforeAll(async () => {
  const ownerId = await createUser(owner);
  await createUser(member);
  const { error: roleError } = await admin.from('profiles').update({ role: 'owner' }).eq('id', ownerId);
  if (roleError) throw roleError;

  // Stands in for an app like Agenda: the page people land on after approving.
  callbackServer = createServer((_req, res) => res.end('Signed in to the app'));
  await new Promise<void>((resolve) => { callbackServer.listen(0, '127.0.0.1', resolve); });
  callbackUrl = `http://127.0.0.1:${(callbackServer.address() as AddressInfo).port}/callback`;

  const { data, error } = await admin.auth.admin.oauth.createClient({
    client_name: appName,
    redirect_uris: [callbackUrl],
    token_endpoint_auth_method: 'client_secret_basic',
  });
  if (error || !data?.client_secret) throw error ?? new Error('No client secret');
  client = { id: data.client_id, secret: data.client_secret };

  // Restricted: the owner may open it, the member may not.
  const { error: appError } = await admin.from('apps').insert({
    slug: `test-app-${run}`,
    name: appName,
    kind: 'oauth',
    url: 'https://example.com',
    visibility: 'restricted',
    oauth_client_id: client.id,
    oauth_redirect_uris: [callbackUrl],
  });
  if (appError) throw appError;
});

test.afterAll(() => { callbackServer?.close(); });

const signIn = async (page: Page, email: string) => {
  await page.getByLabel('Email').fill(email);
  await page.getByLabel('Password').fill(password);
  await page.getByRole('button', { name: 'Sign in' }).click();
};

// What an app does when someone clicks "Sign in with Trenton".
const startAppSignIn = async (page: Page) => {
  const verifier = randomBytes(32).toString('base64url');
  const url = new URL('/auth/v1/oauth/authorize', supabaseUrl);
  url.search = new URLSearchParams({
    client_id: client.id,
    redirect_uri: callbackUrl,
    response_type: 'code',
    scope: 'openid email profile',
    state: run,
    code_challenge: createHash('sha256').update(verifier).digest('base64url'),
    code_challenge_method: 'S256',
  }).toString();
  await page.goto(url.toString());
  return verifier;
};

test('a wrong password is refused', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Email').fill(owner);
  await page.getByLabel('Password').fill('not-the-password');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page.getByText('Invalid email or password.')).toBeVisible();
});

test('an edit saved in the dashboard shows on the public site', async ({ page, browser }) => {
  await page.goto('/dashboard/content/positions');
  await signIn(page, owner);
  await expect(page).toHaveURL(/\/dashboard\/content\/positions$/);

  await page.goto('/dashboard');
  await expect(page.getByText(`Welcome back, ${owner}`)).toBeVisible();

  const title = `Test position ${run}`;
  await page.goto('/dashboard/content/positions');
  await page.getByLabel('Position').first().fill(title);
  await page.getByRole('button', { name: 'Save changes' }).click();
  await expect(page.getByText('Saved. The site is updated.')).toBeVisible();

  // A separate, signed-out visitor sees it.
  const visitor = await browser.newContext();
  const visitorPage = await visitor.newPage();
  await visitorPage.goto('/resume');
  await expect(visitorPage.getByText(title).first()).toBeVisible();
  await visitor.close();
});

test('the homepage intro and cards can be edited in the dashboard', async ({ page, browser }) => {
  await page.goto('/dashboard/content/home');
  await signIn(page, owner);
  await expect(page).toHaveURL(/\/dashboard\/content\/home$/);

  const intro = `Test intro ${run}`;
  const card = `Card ${run}`.slice(0, 24);
  await page.getByLabel('Intro').fill(intro);
  await page.getByLabel('Card 2 title').fill(card);
  await page.getByLabel('Card 2 link').fill('/stats');
  await page.getByRole('button', { name: 'Save changes' }).click();
  await expect(page.getByText('Saved. The site is updated.')).toBeVisible();

  const visitor = await browser.newContext();
  const visitorPage = await visitor.newPage();
  await visitorPage.goto('/');
  await expect(visitorPage.getByText(intro)).toBeVisible();
  await expect(visitorPage.getByRole('link', { name: card })).toHaveAttribute('href', '/stats');
  await visitor.close();
});

test('an account without the admin role cannot edit content', async ({ page }) => {
  await page.goto('/login');
  await signIn(page, member);
  await expect(page.getByText(`Welcome back, ${member}`)).toBeVisible();
  await page.goto('/dashboard/content/positions');
  await expect(page).toHaveURL(/\/dashboard$/);
});

test('an app can sign someone in through the approval page', async ({ page, request }) => {
  const verifier = await startAppSignIn(page);
  await signIn(page, owner);
  await expect(page.getByRole('heading', { name: `Sign in to ${appName}` })).toBeVisible();
  await page.getByRole('button', { name: 'Allow' }).click();

  await expect(page.getByText('Signed in to the app')).toBeVisible();
  const landed = new URL(page.url());
  expect(landed.searchParams.get('state')).toBe(run);

  const res = await request.post(`${supabaseUrl}/auth/v1/oauth/token`, {
    headers: { Authorization: `Basic ${Buffer.from(`${client.id}:${client.secret}`).toString('base64')}` },
    form: {
      grant_type: 'authorization_code',
      code: landed.searchParams.get('code') ?? '',
      redirect_uri: callbackUrl,
      code_verifier: verifier,
    },
  });
  expect(res.status()).toBe(200);
  const { id_token: idToken } = await res.json();
  expect(JSON.parse(Buffer.from(idToken.split('.')[1], 'base64url').toString()).email).toBe(owner);

  // Approved once, so the next sign-in goes straight through.
  await startAppSignIn(page);
  await expect(page.getByText('Signed in to the app')).toBeVisible();
});

test('an app turns away someone without access', async ({ page }) => {
  await startAppSignIn(page);
  await signIn(page, member);
  await expect(page.getByRole('heading', { name: 'No access' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Allow' })).toHaveCount(0);
  await page.getByRole('button', { name: 'Return to the app' }).click();
  await expect(page.getByText('Signed in to the app')).toBeVisible();
  expect(new URL(page.url()).searchParams.get('error')).toBe('access_denied');
});

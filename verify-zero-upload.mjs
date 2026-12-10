#!/usr/bin/env node
/**
 * Reproducible Zero-Upload Proof for https://morph.cool
 *
 * Launches headless Chromium via Playwright, visits a Morph tool page,
 * generates a local binary PNG in memory, drops/uploads it into the page,
 * and asserts that ZERO outgoing requests carry the file's bytes or upload payloads.
 *
 * Usage:
 *   npm install playwright
 *   node verify-zero-upload.mjs [url]
 */
import { chromium } from 'playwright';

const TARGET_URL = process.argv[2] || 'https://morph.cool/png-to-jpg';

// Valid minimal 1x1 red PNG in memory (no disk file needed)
const PNG_BASE64 =
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8DwHwAFBQIAX8jx0gAAAABJRU5ErkJggg==';
const pngBuffer = Buffer.from(PNG_BASE64, 'base64');

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();

console.log(`Opening ${TARGET_URL}...`);
await page.goto(TARGET_URL, { waitUntil: 'networkidle', timeout: 45000 });

const fileInput = page.locator('input[type="file"]').first();
await fileInput.waitFor({ state: 'attached', timeout: 15000 });

const suspiciousUploads = [];
page.on('request', (req) => {
  const method = req.method();
  const url = req.url();
  if (method === 'POST' || method === 'PUT' || method === 'PATCH') {
    const body = req.postData() || '';
    const postBuf = req.postDataBuffer();
    const hasFileBytes =
      body.includes('iVBOR') ||
      body.includes('proof-zero-upload') ||
      (postBuf && postBuf.includes(pngBuffer));

    // Cloudflare edge bot telemetry and first-party privacy analytics may beacon asynchronously;
    // verify neither carries any file bytes, filenames, or unexpected endpoints.
    const isAllowedTelemetry =
      url.includes('/stats/api/event') ||
      url.includes('/analytics') ||
      url.includes('/cdn-cgi/challenge-platform/');

    if (hasFileBytes || !isAllowedTelemetry) {
      suspiciousUploads.push({ method, url, bytes: body.length, hasFileBytes });
    }
  }
});

await fileInput.setInputFiles({
  name: 'proof-zero-upload.png',
  mimeType: 'image/png',
  buffer: pngBuffer,
});

// Wait to observe any network activity triggered by placing & processing the file
await page.waitForTimeout(4000);

await browser.close();

if (suspiciousUploads.length > 0) {
  console.error('FAIL: Unexpected upload requests detected:', suspiciousUploads);
  process.exit(1);
}

console.log('PASS: 0 file bytes uploaded and 0 filenames leaked over the network.');

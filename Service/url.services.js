import {
  saveUrl,
  findByShortCode,
  findByOriginalUrl,
  findAllUrls,
  updateUrl,
  deleteUrl,
} from "../repositories/url.repository.js";

import generateShortCode from "../utils/generateShortCode.js";

// 1. Create short URL
export function createUrl(longUrl) {
  const existingCode = findByOriginalUrl(longUrl);

  if (existingCode) {
    return {
      shortCode: existingCode,
      originalUrl: longUrl,
    };
  }

  let shortCode;

  do {
    shortCode = generateShortCode();
  } while (findByShortCode(shortCode));

  saveUrl(shortCode, longUrl);

  return {
    shortCode,
    originalUrl: longUrl,
  };
}

// 2. Get all URLs
export function getAllUrls() {
  return findAllUrls();
}

// 3. Get URL details
export function getUrlDetails(shortCode) {
  const originalUrl = findByShortCode(shortCode);

  if (!originalUrl) return null;

  return {
    shortCode,
    originalUrl,
  };
}

// 4. Edit URL
export function editUrl(shortCode, newLongUrl) {
  const existingUrl = findByShortCode(shortCode);

  if (!existingUrl) return null;

  const existingCode = findByOriginalUrl(newLongUrl);

  if (existingCode && existingCode !== shortCode) {
    return null;
  }

  const updated = updateUrl(shortCode, newLongUrl);

  if (!updated) return null;

  return {
    shortCode,
    originalUrl: newLongUrl,
  };
}

// 5. Delete URL
export function deleteUrlByCode(shortCode) {
  return deleteUrl(shortCode);
}

// 6. Redirect URL
export function redirectUrl(shortCode) {
  const originalUrl = findByShortCode(shortCode);

  if (!originalUrl) return null;

  return originalUrl;
}

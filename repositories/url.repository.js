const urls = new Map();

// Save a URL mapping
export function saveUrl(shortCode, longUrl) {
  urls.set(shortCode, longUrl);
}

// Find URL using shortcode
export function findByShortCode(shortCode) {
  return urls.get(shortCode) || null;
}

// Find shortcode using original URL
export function findByOriginalUrl(longUrl) {
  for (const [shortCode, originalUrl] of urls.entries()) {
    if (originalUrl === longUrl) {
      return shortCode;
    }
  }

  return null;
}

// Get all stored URLs
export function findAllUrls() {
  return Array.from(urls.entries()).map(([shortCode, originalUrl]) => ({
    shortCode,
    originalUrl,
  }));
}

// Update an existing URL
export function updateUrl(shortCode, newLongUrl) {
  if (!urls.has(shortCode)) {
    return false;
  }

  urls.set(shortCode, newLongUrl);
  return true;
}

// Delete a URL
export function deleteUrl(shortCode) {
  return urls.delete(shortCode);
}

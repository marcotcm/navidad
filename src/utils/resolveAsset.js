const assetModules = import.meta.glob('../assets/*', {
  eager: true,
  import: 'default',
});

const normalizedAssetModules = Object.fromEntries(
  Object.entries(assetModules).map(([key, value]) => [key.toLowerCase(), value]),
);

/**
 * Resolves an asset path such as "assets/foto1.png" or "foto1.png"
 * against files inside src/assets/. Returns null if not added yet.
 */
export function resolveAsset(assetPath) {
  if (!assetPath || typeof assetPath !== 'string') {
    return null;
  }

  const fileName = assetPath.split('/').pop();
  const exactKey = `../assets/${fileName}`;
  if (assetModules[exactKey]) {
    return assetModules[exactKey];
  }

  return normalizedAssetModules[exactKey.toLowerCase()] || null;
}

/**
 * Returns the clean filename from a configured asset path.
 */
export function getAssetFileName(assetPath) {
  if (!assetPath || typeof assetPath !== 'string') {
    return '';
  }
  return assetPath.split('/').pop();
}

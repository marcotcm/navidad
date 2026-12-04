const assetModules = import.meta.glob('../assets/*', {
  eager: true,
  import: 'default',
});

/**
 * Resolves an asset path such as "assets/foto-1.jpg" or "foto-1.jpg"
 * against files inside src/assets/. Returns null if not added yet.
 */
export function resolveAsset(assetPath) {
  if (!assetPath || typeof assetPath !== 'string') {
    return null;
  }

  const fileName = assetPath.split('/').pop();
  const targetKey = `../assets/${fileName}`;
  return assetModules[targetKey] || null;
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

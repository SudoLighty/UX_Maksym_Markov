const ALLOWED_MIME_TYPES = new Set([
  'image/png',
  'image/jpeg',
  'image/jpg',
  'image/webp',
]);

const ALLOWED_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg', '.webp']);

export interface FileValidationResult {
  valid: boolean;
  errorMessage?: string;
}

export function validateImageFile(name: string, mimeType: string): FileValidationResult {
  const normalizedName = name.trim().toLowerCase();
  const dotIndex = normalizedName.lastIndexOf('.');
  const extension = dotIndex >= 0 ? normalizedName.slice(dotIndex) : '';

  const hasValidMime = mimeType ? ALLOWED_MIME_TYPES.has(mimeType.toLowerCase()) : false;
  const hasValidExt = ALLOWED_EXTENSIONS.has(extension);

  if (hasValidMime || hasValidExt) {
    return { valid: true };
  }

  return {
    valid: false,
    errorMessage: 'Invalid type of file!!!',
  };
}
